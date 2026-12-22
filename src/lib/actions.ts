"use server";

import crypto from "crypto";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mail";
import { getActiveAdmin } from "@/lib/admin-guard";
import { ActionResult, ActionError, fail } from "@/lib/action-result";
import { generateUniqueSlug, isValidSlugFormat } from "@/lib/slug";
import { assertValidThemeImageUrl } from "@/lib/validate-theme-image";
import { assertValidPlaceMasterPhotoUrl, assertValidPlaceMasterPhotoLicense } from "@/lib/validate-place-master-image";
import { PLACE_MASTER_CATEGORIES } from "@/lib/place-master-categories";

const INVITE_EXPIRES_HOURS = 72;
const USER_SITE_URL = process.env.USER_SITE_URL ?? "https://shiorietrip.com";
const PLANNER_SITE_URL = process.env.PLANNER_SITE_URL ?? "https://planner.shiorietrip.com";

// exportされた各関数の本体をこれで包み、ActionErrorはActionResultに変換する。
// それ以外の例外(予期しないエラー)はそのままthrowし直す
async function run<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    const data = await fn();
    return { ok: true, data };
  } catch (err) {
    if (err instanceof ActionError) return { ok: false, error: err.message };
    throw err;
  }
}

// 管理者の操作の記録。本体の処理と同じトランザクションで記録する(tx.adminAuditLog.createを
// 直接呼ぶ。共通のヘルパー関数にすると、$extends()で拡張したprismaクライアントの
// トランザクションコールバックの型とPrismaのExact<>制約が衝突しコンパイルエラーになるため)。
// detailには、変更前後の状態・却下理由・しおりのタイトルなど「運営者が書いた文章」のみ入れる。
// 利用者・プランナーのメールアドレス・名前・IPアドレス、通報・お問い合わせの本文は入れない

async function requireAdmin() {
  const admin = await getActiveAdmin();
  if (!admin) fail("ログインが必要です");
  return admin;
}

async function requireSuperAdmin() {
  const user = await requireAdmin();
  if (user.role !== "super") fail("スーパー管理者のみ実行できます");
  return user;
}

// ============================================================
// 管理者アカウント管理
// ============================================================

export async function inviteAdmin(email: string, role: "super" | "staff"): Promise<ActionResult<{ inviteToken: string }>> {
  return run(async () => {
    const currentAdmin = await requireSuperAdmin();
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) fail("メールアドレスを入力してください");

    const existing = await prisma.admin.findUnique({ where: { email: trimmedEmail } });
    if (existing) fail("このメールアドレスは既に登録されています");

    const inviteToken = crypto.randomBytes(32).toString("hex");
    const inviteExpiresAt = new Date(Date.now() + INVITE_EXPIRES_HOURS * 60 * 60 * 1000);

    await prisma.$transaction(async (tx) => {
      const created = await tx.admin.create({
        data: {
          name: trimmedEmail,
          email: trimmedEmail,
          role,
          status: "invited",
          inviteToken,
          inviteExpiresAt,
        },
      });
      // 招待先のメールアドレスはdetailに入れない(対象はtargetIdで分かる)
      await tx.adminAuditLog.create({
        data: {
          adminId: currentAdmin.id,
          action: "invite",
          targetType: "admin",
          targetId: created.id,
          detail: { role },
        },
      });
    });

    revalidatePath("/accounts");
    return { inviteToken };
  });
}

export async function resendInvite(adminId: string): Promise<ActionResult<{ inviteToken: string }>> {
  return run(async () => {
    await requireSuperAdmin();
    const admin = await prisma.admin.findUnique({ where: { id: adminId } });
    if (!admin || admin.status !== "invited") fail("招待中のアカウントのみ再送信できます");

    const inviteToken = crypto.randomBytes(32).toString("hex");
    const inviteExpiresAt = new Date(Date.now() + INVITE_EXPIRES_HOURS * 60 * 60 * 1000);
    await prisma.admin.update({ where: { id: adminId }, data: { inviteToken, inviteExpiresAt } });

    revalidatePath("/accounts");
    return { inviteToken };
  });
}

export async function updateAdminAccount({
  adminId,
  name,
  role,
}: {
  adminId: string;
  name: string;
  role: "super" | "staff";
}): Promise<ActionResult> {
  return run(async () => {
    const currentAdmin = await requireSuperAdmin();
    await prisma.$transaction(async (tx) => {
      const before = await tx.admin.findUniqueOrThrow({ where: { id: adminId }, select: { role: true } });
      await tx.admin.update({
        where: { id: adminId },
        data: { name: name.trim() || undefined, role },
      });
      if (before.role !== role) {
        await tx.adminAuditLog.create({
          data: {
            adminId: currentAdmin.id,
            action: "change_role",
            targetType: "admin",
            targetId: adminId,
            detail: { fromRole: before.role, toRole: role },
          },
        });
      }
    });
    revalidatePath("/accounts");
    revalidatePath(`/accounts/${adminId}/edit`);
  });
}

export async function disableAdmin(adminId: string): Promise<ActionResult> {
  return run(async () => {
    const currentUser = await requireSuperAdmin();
    if (currentUser.id === adminId) fail("自分自身は無効化できません");
    await prisma.$transaction(async (tx) => {
      await tx.admin.update({ where: { id: adminId }, data: { status: "disabled" } });
      await tx.adminAuditLog.create({
        data: {
          adminId: currentUser.id,
          action: "disable",
          targetType: "admin",
          targetId: adminId,
          detail: {},
        },
      });
    });
    revalidatePath("/accounts");
    revalidatePath(`/accounts/${adminId}/edit`);
  });
}

export async function acceptInvite({
  token,
  name,
  password,
}: {
  token: string;
  name: string;
  password: string;
}): Promise<ActionResult> {
  return run(async () => {
    const admin = await prisma.admin.findFirst({ where: { inviteToken: token } });
    if (!admin || admin.status !== "invited") {
      fail("招待リンクが無効です");
    }
    if (!admin!.inviteExpiresAt || admin!.inviteExpiresAt < new Date()) {
      fail("招待リンクの有効期限が切れています。再招待を依頼してください");
    }
    if (password.length < 8) fail("パスワードは8文字以上で入力してください");

    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.admin.update({
      where: { id: admin!.id },
      data: {
        name: name.trim() || admin!.email,
        passwordHash,
        status: "active",
        inviteToken: null,
        inviteExpiresAt: null,
        passwordChangedAt: new Date(),
      },
    });
  });
}

// ============================================================
// しおり承認・モデレーション
// ============================================================

export async function approveItinerary(itineraryId: string, searchIndexable: boolean): Promise<ActionResult> {
  return run(async () => {
    const user = await requireAdmin();
    // 検索に載せるかどうかの値は、true/falseだけを受け取る(値がないときや壊れた値は
    // 失敗にする。「載せる」として扱わない。docs/specs/20261222-review-index-decision.md
    // セキュリティ追記1)
    if (typeof searchIndexable !== "boolean") fail("検索に載せるかどうかの値が正しくありません");
    // コピーしたしおりは承認できない(そもそもpendingにならない想定だが、念のため
    // 二重に防ぐ。DBのCHECK制約が最後の砦。セキュリティ確認A-5)
    const target = await prisma.itinerary.findUnique({ where: { id: itineraryId }, select: { isCopy: true } });
    if (target?.isCopy) fail("コピーしたしおりは承認できません");
    const itinerary = await prisma.$transaction(async (tx) => {
      const updated = await tx.itinerary.update({
        where: { id: itineraryId },
        data: {
          status: "published",
          reviewedAt: new Date(),
          reviewedByAdminId: user.id,
          rejectionReason: null,
          searchIndexable,
          // statusがdraftでなくなるため、限定公開リンクも一緒に止める(2重の守り。
          // 通常はsetVisibility("public")の時点で既に止まっている想定。セキュリティ指摘2026-10-25)
          sharedLinkTokenHash: null,
          sharedLinkCreatedAt: null,
          sharedLinkConsentAt: null,
        },
        include: { plannerAccount: { select: { email: true, isOfficial: true } } },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: user.id,
          action: "approve",
          targetType: "itinerary",
          targetId: itineraryId,
          detail: { title: updated.title, searchIndexable },
        },
      });
      return updated;
    });
    revalidatePath("/itineraries");
    revalidatePath(`/itineraries/${itineraryId}`);

    // メール送信に失敗しても、承認処理自体は成功させる
    try {
      if (!itinerary.plannerAccount.isOfficial) {
        const url = `${USER_SITE_URL}/itinerary/${itinerary.id}`;
        await sendMail({
          to: itinerary.plannerAccount.email,
          subject: "【しおりえ】しおりが公開されました",
          text: [
            `「${itinerary.title}」が公開されました。`,
            "",
            "以下のURLからご確認いただけます。",
            url,
            "",
            "ぜひSNSでシェアして、多くの方に見てもらいましょう。",
            "（しおり詳細ページの共有ボタンから、X・Facebook・LINEなどにシェアできます）",
            "",
            "引き続き、しおりえをよろしくお願いいたします。",
            "",
            "---",
            "しおりえ",
            USER_SITE_URL,
            "※このメールは送信専用です。",
          ].join("\n"),
        });
      }
    } catch (err) {
      console.error("[approveItinerary] 通知メールの送信に失敗しました:", err);
    }
  });
}

export async function rejectItinerary(itineraryId: string, reason: string): Promise<ActionResult> {
  return run(async () => {
    const user = await requireAdmin();
    const trimmed = reason.trim();
    if (!trimmed) fail("却下理由を入力してください");

    const itinerary = await prisma.$transaction(async (tx) => {
      const updated = await tx.itinerary.update({
        where: { id: itineraryId },
        data: {
          status: "rejected",
          reviewedAt: new Date(),
          reviewedByAdminId: user.id,
          rejectionReason: trimmed,
          // statusがdraftでなくなるため、限定公開リンクも一緒に止める(2重の守り。
          // 通常はsetVisibility("public")の時点で既に止まっている想定。セキュリティ指摘2026-10-25)
          sharedLinkTokenHash: null,
          sharedLinkCreatedAt: null,
          sharedLinkConsentAt: null,
        },
        include: { plannerAccount: { select: { email: true, isOfficial: true } } },
      });
      // 却下の理由は運営者が書いた文章(プランナーに送るものと同じ)なので記録してよい
      await tx.adminAuditLog.create({
        data: {
          adminId: user.id,
          action: "reject",
          targetType: "itinerary",
          targetId: itineraryId,
          detail: { title: updated.title, reason: trimmed },
        },
      });
      return updated;
    });
    revalidatePath("/itineraries");
    revalidatePath(`/itineraries/${itineraryId}`);

    // メール送信に失敗しても、却下処理自体は成功させる
    try {
      if (!itinerary.plannerAccount.isOfficial) {
        const editUrl = `${PLANNER_SITE_URL}/itineraries/${itinerary.id}/edit`;
        await sendMail({
          to: itinerary.plannerAccount.email,
          subject: "【しおりえ】しおりの公開申請について",
          text: [
            `「${itinerary.title}」の公開申請について、今回は掲載を見送らせていただきました。`,
            "",
            "理由:",
            trimmed,
            "",
            "内容を修正のうえ、再度公開申請していただくことができます。",
            "以下のURLから編集画面を開けます。",
            editUrl,
            "",
            "このしおりで限定公開リンクを作成していた場合、そのリンクは止まっています。必要であれば、作り直してください。",
            "",
            "ご不明な点があれば、お問い合わせページからご連絡ください。",
            "",
            "---",
            "しおりえ",
            PLANNER_SITE_URL,
            "※このメールは送信専用です。",
          ].join("\n"),
        });
      }
    } catch (err) {
      console.error("[rejectItinerary] 通知メールの送信に失敗しました:", err);
    }
  });
}

// 切り替えの理由メモ(任意入力)の文字数の上限(docs/specs/20261222-review-index-decision.md
// 法務追記: 任意の入力、短い文字数の上限つき)
const SEARCH_INDEXABLE_REASON_MAX_LENGTH = 200;

// 承認したあとに、検索に載せるかどうかを管理者が切り替える
// (docs/specs/20261222-review-index-decision.md セキュリティ追記1・2、法務追記)。
// 変えられるのは管理者の画面だけ。受け取るのはしおりのid(UUID)とtrue/falseだけ
export async function setSearchIndexable(
  itineraryId: string,
  value: boolean,
  reason?: string
): Promise<ActionResult> {
  return run(async () => {
    const user = await requireAdmin();
    if (typeof value !== "boolean") fail("検索に載せるかどうかの値が正しくありません");
    const trimmedReason = reason?.trim().slice(0, SEARCH_INDEXABLE_REASON_MAX_LENGTH) || undefined;

    await prisma.$transaction(async (tx) => {
      const current = await tx.itinerary.findUnique({ where: { id: itineraryId }, select: { title: true, searchIndexable: true } });
      if (!current) fail("しおりが見つかりません");
      const updated = await tx.itinerary.update({
        where: { id: itineraryId },
        data: { searchIndexable: value },
        select: { title: true },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: user.id,
          action: "set_search_indexable",
          targetType: "itinerary",
          targetId: itineraryId,
          detail: {
            title: updated.title,
            before: current.searchIndexable,
            after: value,
            ...(trimmedReason ? { reason: trimmedReason } : {}),
          },
        },
      });
    });
    revalidatePath("/itineraries");
    revalidatePath(`/itineraries/${itineraryId}`);
  });
}

export async function hideItinerary(itineraryId: string): Promise<ActionResult> {
  return run(async () => {
    const user = await requireAdmin();
    await prisma.$transaction(async (tx) => {
      const updated = await tx.itinerary.update({
        where: { id: itineraryId },
        // statusがdraftでなくなるため、限定公開リンクも一緒に止める(2重の守り。
        // セキュリティ指摘2026-10-25)
        data: { status: "private", sharedLinkTokenHash: null, sharedLinkCreatedAt: null, sharedLinkConsentAt: null },
        select: { title: true },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: user.id,
          action: "hide",
          targetType: "itinerary",
          targetId: itineraryId,
          detail: { title: updated.title },
        },
      });
    });
    revalidatePath("/itineraries");
    revalidatePath(`/itineraries/${itineraryId}`);
    revalidatePath("/reports");
  });
}

export async function deleteItineraryAsAdmin(itineraryId: string): Promise<ActionResult> {
  return run(async () => {
    const user = await requireAdmin();
    await prisma.$transaction(async (tx) => {
      const updated = await tx.itinerary.update({
        where: { id: itineraryId },
        // statusがdraftでなくなるため、限定公開リンクも一緒に止める(2重の守り。
        // セキュリティ指摘2026-10-25)
        data: { status: "deleted", sharedLinkTokenHash: null, sharedLinkCreatedAt: null, sharedLinkConsentAt: null },
        select: { title: true },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: user.id,
          action: "delete",
          targetType: "itinerary",
          targetId: itineraryId,
          detail: { title: updated.title },
        },
      });
    });
    revalidatePath("/itineraries");
    revalidatePath(`/itineraries/${itineraryId}`);
  });
}

// 限定公開リンクを管理者が止める(権利侵害などの申告への対応。docs/specs/20260925-copy-and-share.md)。
// 今の「非公開にする」はもともと非公開のコピーには効かないため、別の操作として用意する
export async function revokeSharedLinkAsAdmin(itineraryId: string): Promise<ActionResult> {
  return run(async () => {
    const user = await requireAdmin();
    await prisma.$transaction(async (tx) => {
      const updated = await tx.itinerary.update({
        where: { id: itineraryId },
        data: { sharedLinkTokenHash: null, sharedLinkCreatedAt: null, sharedLinkConsentAt: null },
        select: { title: true },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: user.id,
          action: "revoke_shared_link",
          targetType: "itinerary",
          targetId: itineraryId,
          detail: { title: updated.title },
        },
      });
    });
    revalidatePath(`/itineraries/${itineraryId}`);
  });
}

// ============================================================
// ユーザー・プランナーアカウント管理
// ============================================================

export async function setUserAccountStatus(
  userAccountId: string,
  status: "active" | "suspended"
): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    await prisma.$transaction(async (tx) => {
      const before = await tx.userAccount.findUniqueOrThrow({ where: { id: userAccountId }, select: { status: true } });
      await tx.userAccount.update({ where: { id: userAccountId }, data: { status } });
      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: status === "suspended" ? "suspend" : "unsuspend",
          targetType: "user_account",
          targetId: userAccountId,
          detail: { fromStatus: before.status, toStatus: status },
        },
      });
    });
    revalidatePath("/users");
    revalidatePath(`/users/${userAccountId}`);
  });
}

// 手続き中(権利侵害の申告・開示請求の対応中など)の保全の印。スーパー管理者のみ付け外しできる
export async function setUserAccountLegalHold(userAccountId: string, legalHold: boolean): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireSuperAdmin();
    await prisma.$transaction(async (tx) => {
      await tx.userAccount.update({ where: { id: userAccountId }, data: { legalHold } });
      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: legalHold ? "legal_hold_on" : "legal_hold_off",
          targetType: "user_account",
          targetId: userAccountId,
          detail: { legalHold },
        },
      });
    });
    revalidatePath(`/users/${userAccountId}`);
  });
}

// プランナーのブログ・サイトのURLを削除する(消すだけ。書き換えはできない。
// docs/specs/20261209-planner-profile-url-card.md 6-3節)。前の値の履歴
// (plannerWebsiteUrlPreviousUrl/plannerWebsiteUrlUpdatedAt)は、本人が自分で変えたときの
// 見回り用の記録なので、admin削除では変えない。本人には編集画面で案内を出す
// (plannerWebsiteUrlDeletedByAdminAt)
export async function deletePlannerWebsiteUrl(plannerAccountId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    await prisma.$transaction(async (tx) => {
      const before = await tx.userAccount.findUniqueOrThrow({
        where: { id: plannerAccountId },
        select: { plannerWebsiteUrl: true },
      });
      await tx.userAccount.update({
        where: { id: plannerAccountId },
        data: { plannerWebsiteUrl: null, plannerWebsiteUrlDeletedByAdminAt: new Date() },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "delete_planner_website_url",
          targetType: "user_account",
          targetId: plannerAccountId,
          // 消す前のURLを残す(企画運営・法務指示2026-12-09)
          detail: { url: before.plannerWebsiteUrl },
        },
      });
    });
    revalidatePath(`/planners/${plannerAccountId}`);
  });
}

// 削除前6か月以内の投稿を、退会後の保存記録(DeletedAccountRecord)に移してから削除する
// (利用者本人が画面から退会する場合と同じ扱い。user-site/planner-site の
// deleteMyAccount と対応。アカウント統合(段階3、2026-10-25、3-2-2節 操作B)により、
// isPlannerの行は、しおり等をON DELETE RESTRICTのため先に削除してから会員の行を
// 削除する「アカウントを削除する」操作になる。公式プランナーは、操作ミス1回で
// 公式しおりが全て消えることを防ぐため対象外(3-2-2節)
export async function deleteUserAccount(userAccountId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const account = await prisma.userAccount.findUniqueOrThrow({ where: { id: userAccountId } });

    if (account.isOfficial) fail("公式プランナーアカウントは削除できません");

    const sixMonthsAgo = new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000);
    const [comments, submissions] = await Promise.all([
      prisma.comment.findMany({
        where: { userAccountId, createdAt: { gte: sixMonthsAgo } },
        select: { body: true, ipAddress: true, createdAt: true },
      }),
      account.isPlanner
        ? prisma.itinerary.findMany({
            where: { plannerAccountId: userAccountId, submittedAt: { gte: sixMonthsAgo }, submittedIp: { not: null } },
            select: { title: true, submittedIp: true, submittedAt: true },
          })
        : Promise.resolve([]),
    ]);
    const itineraryCount = account.isPlanner
      ? await prisma.itinerary.count({ where: { plannerAccountId: userAccountId } })
      : 0;

    await prisma.$transaction([
      prisma.deletedAccountRecord.create({
        data: {
          accountType: account.isPlanner ? "user+planner" : "user",
          originalAccountId: account.id,
          email: account.email,
          name: account.name,
          legalHold: account.legalHold,
          items: {
            create: [
              ...comments.map((c) => ({
                kind: "comment",
                body: c.body,
                ipAddress: c.ipAddress,
                occurredAt: c.createdAt,
              })),
              ...submissions.map((s) => ({
                kind: "itinerary_submission",
                body: s.title,
                ipAddress: s.submittedIp,
                occurredAt: s.submittedAt as Date,
              })),
            ],
          },
        },
      }),
      // RESTRICT制約があるため、会員の行を消す前にプランナー側の持ち物を先に消す
      prisma.plannerServiceArea.deleteMany({ where: { plannerAccountId: userAccountId } }),
      prisma.plannerSpecialtyTag.deleteMany({ where: { plannerAccountId: userAccountId } }),
      prisma.itinerary.deleteMany({ where: { plannerAccountId: userAccountId } }),
      prisma.userAccount.delete({ where: { id: userAccountId } }),
      prisma.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "delete",
          targetType: "user_account",
          targetId: userAccountId,
          // 件数のみ記録する(しおりの内容・会員の個人情報は記録しない。セキュリティ指摘2026-10-25)
          detail: { deletedItineraryCount: itineraryCount },
        },
      }),
    ]);
    revalidatePath("/users");
    revalidatePath("/planners");
  });
}

// プランナー機能だけの利用停止(2-3節)。会員としてのstatus・ログイン自体には影響しない。
// 公式プランナーは操作ミスによる利用停止を防ぐため対象外
export async function setPlannerCapabilitySuspended(userAccountId: string, suspended: boolean): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const account = await prisma.userAccount.findUniqueOrThrow({ where: { id: userAccountId } });
    if (account.isOfficial) fail("公式プランナーアカウントは操作できません");
    await prisma.$transaction([
      prisma.userAccount.update({
        where: { id: userAccountId },
        data: { plannerSuspendedAt: suspended ? new Date() : null },
      }),
      prisma.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: suspended ? "planner_suspend" : "planner_unsuspend",
          targetType: "user_account",
          targetId: userAccountId,
          detail: {},
        },
      }),
    ]);
    revalidatePath("/planners");
    revalidatePath(`/planners/${userAccountId}`);
  });
}

// 「プランナーの役割を外す」(3-2-2節 操作A)。しおり等を削除したうえで、会員としては
// 残す(isPlanner=falseに戻し、プランナー公開用の列もクリアする)。公式プランナーは
// 操作ミス1回で公式しおりが全て消えることを防ぐため対象外
export async function removePlannerRole(userAccountId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const account = await prisma.userAccount.findUniqueOrThrow({ where: { id: userAccountId } });
    if (!account.isPlanner) fail("プランナーの情報を持っていません");
    if (account.isOfficial) fail("公式プランナーアカウントは操作できません");

    const sixMonthsAgo = new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000);
    const submissions = await prisma.itinerary.findMany({
      where: { plannerAccountId: userAccountId, submittedAt: { gte: sixMonthsAgo }, submittedIp: { not: null } },
      select: { title: true, submittedIp: true, submittedAt: true },
    });
    const itineraryCount = await prisma.itinerary.count({ where: { plannerAccountId: userAccountId } });

    await prisma.$transaction([
      prisma.deletedAccountRecord.create({
        data: {
          accountType: "planner_role_removed",
          originalAccountId: account.id,
          email: account.email,
          name: account.name,
          legalHold: account.legalHold,
          items: {
            create: submissions.map((s) => ({
              kind: "itinerary_submission",
              body: s.title,
              ipAddress: s.submittedIp,
              occurredAt: s.submittedAt as Date,
            })),
          },
        },
      }),
      prisma.plannerServiceArea.deleteMany({ where: { plannerAccountId: userAccountId } }),
      prisma.plannerSpecialtyTag.deleteMany({ where: { plannerAccountId: userAccountId } }),
      prisma.itinerary.deleteMany({ where: { plannerAccountId: userAccountId } }),
      prisma.userAccount.update({
        where: { id: userAccountId },
        data: {
          isPlanner: false,
          isOfficial: false,
          plannerSuspendedAt: null,
          plannerGender: null,
          plannerAge: null,
          plannerHomeAreaId: null,
        },
      }),
      prisma.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "remove_planner_role",
          targetType: "user_account",
          targetId: userAccountId,
          detail: { deletedItineraryCount: itineraryCount },
        },
      }),
    ]);
    revalidatePath("/planners");
    revalidatePath("/users");
  });
}

// ============================================================
// 通報管理
// ============================================================

export async function resolveReportHideItinerary(reportId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    await prisma.$transaction(async (tx) => {
      const report = await tx.report.findUniqueOrThrow({ where: { id: reportId } });
      if (report.targetType === "itinerary") {
        await tx.itinerary.update({ where: { id: report.targetId }, data: { status: "private" } });
      }
      await tx.report.update({ where: { id: reportId }, data: { status: "resolved" } });
      // 通報の理由(Report.reason)は入れない(通報者が書いた文章で第三者の情報が含まれうるため)
      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: "resolve_hide",
          targetType: "report",
          targetId: reportId,
          detail: { reportTargetType: report.targetType, reportTargetId: report.targetId },
        },
      });
    });
    revalidatePath("/reports");
    revalidatePath("/itineraries");
  });
}

export async function dismissReport(reportId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    await prisma.$transaction([
      prisma.report.update({ where: { id: reportId }, data: { status: "dismissed" } }),
      prisma.adminAuditLog.create({
        data: { adminId: admin.id, action: "dismiss", targetType: "report", targetId: reportId, detail: {} },
      }),
    ]);
    revalidatePath("/reports");
  });
}

// ============================================================
// お問い合わせ管理
// ============================================================

export async function markInquiryRead(inquiryId: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    const inquiry = await prisma.inquiry.findUnique({ where: { id: inquiryId } });
    if (inquiry?.status === "unread") {
      await prisma.inquiry.update({ where: { id: inquiryId }, data: { status: "read" } });
      revalidatePath("/inquiries");
    }
  });
}

export async function markInquiryResponded(inquiryId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    await prisma.$transaction([
      prisma.inquiry.update({ where: { id: inquiryId }, data: { status: "responded" } }),
      prisma.adminAuditLog.create({
        data: { adminId: admin.id, action: "mark_responded", targetType: "inquiry", targetId: inquiryId, detail: {} },
      }),
    ]);
    revalidatePath("/inquiries");
  });
}

export async function markInquiryUnresponded(inquiryId: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    await prisma.$transaction([
      prisma.inquiry.update({ where: { id: inquiryId }, data: { status: "read" } }),
      prisma.adminAuditLog.create({
        data: { adminId: admin.id, action: "mark_unresponded", targetType: "inquiry", targetId: inquiryId, detail: {} },
      }),
    ]);
    revalidatePath("/inquiries");
  });
}

// ============================================================
// マスタ管理（エリア・タグ）
// ============================================================

export async function createPrefecture(name: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    const trimmed = name.trim();
    if (!trimmed) fail("都道府県名を入力してください");
    const maxOrder = await prisma.area.aggregate({
      where: { level: "prefecture" },
      _max: { displayOrder: true },
    });
    await prisma.area.create({
      data: { name: trimmed, level: "prefecture", displayOrder: (maxOrder._max.displayOrder ?? 0) + 1 },
    });
    revalidatePath("/master");
  });
}

export async function createArea(parentId: string, name: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    const trimmed = name.trim();
    if (!trimmed) fail("エリア名を入力してください");
    const maxOrder = await prisma.area.aggregate({
      where: { parentId },
      _max: { displayOrder: true },
    });
    await prisma.area.create({
      data: {
        name: trimmed,
        level: "area",
        parentId,
        displayOrder: (maxOrder._max.displayOrder ?? 0) + 1,
      },
    });
    revalidatePath("/master");
  });
}

export async function createTag(name: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    const trimmed = name.trim();
    if (!trimmed) fail("旅のテーマ名を入力してください");
    const existing = await prisma.tag.findUnique({ where: { name: trimmed } });
    if (existing) fail("同名の旅のテーマが既に存在します");
    await prisma.tag.create({ data: { name: trimmed } });
    revalidatePath("/master");
  });
}

// ============================================================
// テーマ・特集管理 (docs/specs/20260927-admin-managed-themes-features.md)
// ============================================================

const VALID_SEASONS = ["spring", "summer", "autumn", "winter"];
const THEME_FEATURE_PATH = "/themes-features";

export type ThemeInput = {
  name: string;
  intro: string;
  seasons: string[];
  tagIds: string[];
  purposeTagIds: string[];
  // 新規作成時、URL用の名前欄に管理者が何か入力していれば、自動生成のヒントに使う
  slugHint?: string;
};

function validateThemeInput(input: ThemeInput): { name: string; intro: string; seasons: string[] } {
  const name = input.name.trim();
  const intro = input.intro.trim();
  if (!name) fail("名前を入力してください");
  if (!intro) fail("紹介文を入力してください");
  if (input.tagIds.length === 0 && input.purposeTagIds.length === 0) {
    fail("対象の旅のテーマ・目的を1つ以上選んでください");
  }
  const seasons = input.seasons.filter((s) => VALID_SEASONS.includes(s));
  return { name, intro, seasons };
}

export async function createTheme(input: ThemeInput): Promise<ActionResult<{ id: string }>> {
  return run(async () => {
    const admin = await requireAdmin();
    const { name, intro, seasons } = validateThemeInput(input);

    const slug = await generateUniqueSlug(
      name,
      "theme",
      async (candidate) => {
        const existing = await prisma.theme.findUnique({ where: { slug: candidate } });
        return existing !== null;
      },
      input.slugHint
    );
    const maxOrder = await prisma.theme.aggregate({ _max: { displayOrder: true } });

    const theme = await prisma.$transaction(async (tx) => {
      const created = await tx.theme.create({
        data: {
          name,
          slug,
          intro,
          seasons,
          displayOrder: (maxOrder._max.displayOrder ?? 0) + 1,
          tags: { create: input.tagIds.map((tagId) => ({ tagId })) },
          purposeTags: { create: input.purposeTagIds.map((purposeTagId) => ({ purposeTagId })) },
        },
      });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "create", targetType: "theme", targetId: created.id, detail: { name, slug } },
      });
      return created;
    });

    revalidatePath(THEME_FEATURE_PATH);
    return { id: theme.id };
  });
}

export async function updateTheme(
  id: string,
  input: ThemeInput & { slug: string; imageUrl: string | null }
): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const existing = await prisma.theme.findUnique({ where: { id } });
    if (!existing) fail("テーマが見つかりません");
    const { name, intro, seasons } = validateThemeInput(input);

    let slug = existing.slug;
    const nextSlugRaw = input.slug.trim().toLowerCase();
    if (nextSlugRaw !== existing.slug) {
      if (existing.status === "published") fail("公開したあとはURL用の名前を変えられません");
      if (!isValidSlugFormat(nextSlugRaw)) fail("URL用の名前は半角英小文字・数字・ハイフンで入力してください");
      const dup = await prisma.theme.findUnique({ where: { slug: nextSlugRaw } });
      if (dup && dup.id !== id) fail("そのURL用の名前は既に使われています");
      slug = nextSlugRaw;
    }

    if (input.imageUrl && input.imageUrl !== existing.imageUrl) {
      await assertValidThemeImageUrl(input.imageUrl);
    }

    await prisma.$transaction(async (tx) => {
      await tx.themeTag.deleteMany({ where: { themeId: id } });
      await tx.themePurposeTag.deleteMany({ where: { themeId: id } });
      await tx.theme.update({
        where: { id },
        data: {
          name,
          slug,
          intro,
          seasons,
          imageUrl: input.imageUrl,
          tags: { create: input.tagIds.map((tagId) => ({ tagId })) },
          purposeTags: { create: input.purposeTagIds.map((purposeTagId) => ({ purposeTagId })) },
        },
      });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "update", targetType: "theme", targetId: id, detail: { name, slug } },
      });
    });

    revalidatePath(THEME_FEATURE_PATH);
  });
}

export async function setThemeStatus(id: string, status: "draft" | "published"): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const existing = await prisma.theme.findUnique({ where: { id } });
    if (!existing) fail("テーマが見つかりません");
    await prisma.$transaction(async (tx) => {
      await tx.theme.update({ where: { id }, data: { status } });
      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: status === "published" ? "publish" : "unpublish",
          targetType: "theme",
          targetId: id,
          detail: { name: existing.name },
        },
      });
    });
    revalidatePath(THEME_FEATURE_PATH);
  });
}

export async function reorderThemes(orderedIds: string[]): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    await prisma.$transaction(
      orderedIds.map((id, index) => prisma.theme.update({ where: { id }, data: { displayOrder: index } }))
    );
    revalidatePath(THEME_FEATURE_PATH);
  });
}

export type FeatureInput = {
  title: string;
  lead: string;
  description: string;
  closing: string;
  displayFromMonth: number | null;
  displayToMonth: number | null;
  // 新規作成時、URL用の名前欄に管理者が何か入力していれば、自動生成のヒントに使う
  slugHint?: string;
};

function validateFeatureInput(input: FeatureInput): {
  title: string;
  lead: string;
  description: string;
  closing: string | null;
} {
  const title = input.title.trim();
  const lead = input.lead.trim();
  const description = input.description.trim();
  if (!title) fail("タイトルを入力してください");
  if (!lead) fail("はじめの文を入力してください");
  if (!description) fail("説明を入力してください");
  for (const m of [input.displayFromMonth, input.displayToMonth]) {
    if (m !== null && (m < 1 || m > 12)) fail("出す時期は1〜12の月で指定してください");
  }
  return { title, lead, description, closing: input.closing.trim() || null };
}

export async function createFeature(input: FeatureInput): Promise<ActionResult<{ id: string }>> {
  return run(async () => {
    const admin = await requireAdmin();
    const { title, lead, description, closing } = validateFeatureInput(input);

    const slug = await generateUniqueSlug(
      title,
      "feature",
      async (candidate) => {
        const existing = await prisma.feature.findUnique({ where: { slug: candidate } });
        return existing !== null;
      },
      input.slugHint
    );

    const feature = await prisma.$transaction(async (tx) => {
      const created = await tx.feature.create({
        data: {
          title,
          slug,
          lead,
          description,
          closing,
          displayFromMonth: input.displayFromMonth,
          displayToMonth: input.displayToMonth,
        },
      });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "create", targetType: "feature", targetId: created.id, detail: { title, slug } },
      });
      return created;
    });

    revalidatePath(THEME_FEATURE_PATH);
    return { id: feature.id };
  });
}

export async function updateFeature(id: string, input: FeatureInput & { slug: string }): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const existing = await prisma.feature.findUnique({ where: { id } });
    if (!existing) fail("特集が見つかりません");
    const { title, lead, description, closing } = validateFeatureInput(input);

    let slug = existing.slug;
    const nextSlugRaw = input.slug.trim().toLowerCase();
    if (nextSlugRaw !== existing.slug) {
      if (existing.status === "published") fail("公開したあとはURL用の名前を変えられません");
      if (!isValidSlugFormat(nextSlugRaw)) fail("URL用の名前は半角英小文字・数字・ハイフンで入力してください");
      const dup = await prisma.feature.findUnique({ where: { slug: nextSlugRaw } });
      if (dup && dup.id !== id) fail("そのURL用の名前は既に使われています");
      slug = nextSlugRaw;
    }

    await prisma.$transaction(async (tx) => {
      await tx.feature.update({
        where: { id },
        data: {
          title,
          slug,
          lead,
          description,
          closing,
          displayFromMonth: input.displayFromMonth,
          displayToMonth: input.displayToMonth,
        },
      });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "update", targetType: "feature", targetId: id, detail: { title, slug } },
      });
    });

    revalidatePath(THEME_FEATURE_PATH);
  });
}

export async function setFeatureStatus(id: string, status: "draft" | "published"): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const existing = await prisma.feature.findUnique({ where: { id } });
    if (!existing) fail("特集が見つかりません");
    await prisma.$transaction(async (tx) => {
      await tx.feature.update({
        where: { id },
        data: {
          status,
          publishedAt: status === "published" && !existing.publishedAt ? new Date() : existing.publishedAt,
        },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: admin.id,
          action: status === "published" ? "publish" : "unpublish",
          targetType: "feature",
          targetId: id,
          detail: { title: existing.title },
        },
      });
    });
    revalidatePath(THEME_FEATURE_PATH);
  });
}

export type FeatureItinerarySearchResult = {
  id: string;
  title: string;
  areaName: string | null;
  nights: number;
  status: string;
  alreadyAdded: boolean;
};

export async function searchItinerariesForFeature(
  featureId: string,
  query: string
): Promise<ActionResult<FeatureItinerarySearchResult[]>> {
  return run(async () => {
    await requireAdmin();
    const q = query.trim();
    if (q.length < 2) return [];

    const [itineraries, existingItems] = await Promise.all([
      prisma.itinerary.findMany({
        where: {
          status: "published",
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { primaryArea: { name: { contains: q, mode: "insensitive" } } },
            { days: { some: { spots: { some: { name: { contains: q, mode: "insensitive" } } } } } },
          ],
        },
        orderBy: [{ favorites: { _count: "desc" } }, { likeCount: "desc" }],
        take: 10,
        select: { id: true, title: true, nights: true, status: true, primaryArea: { select: { name: true } } },
      }),
      prisma.featureItem.findMany({ where: { featureId }, select: { itineraryId: true } }),
    ]);

    const addedIds = new Set(existingItems.map((i) => i.itineraryId));
    return itineraries.map((it) => ({
      id: it.id,
      title: it.title,
      areaName: it.primaryArea?.name ?? null,
      nights: it.nights,
      status: it.status,
      alreadyAdded: addedIds.has(it.id),
    }));
  });
}

export async function addFeatureItem(featureId: string, itineraryId: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    const [feature, itinerary, existing] = await Promise.all([
      prisma.feature.findUnique({ where: { id: featureId } }),
      prisma.itinerary.findUnique({ where: { id: itineraryId }, select: { id: true } }),
      prisma.featureItem.findUnique({ where: { featureId_itineraryId: { featureId, itineraryId } } }),
    ]);
    if (!feature) fail("特集が見つかりません");
    if (!itinerary) fail("しおりが見つかりません");
    if (existing) fail("そのしおりは既に追加されています");

    const maxOrder = await prisma.featureItem.aggregate({ where: { featureId }, _max: { displayOrder: true } });
    await prisma.featureItem.create({
      data: { featureId, itineraryId, displayOrder: (maxOrder._max.displayOrder ?? 0) + 1 },
    });
    revalidatePath(THEME_FEATURE_PATH);
  });
}

export async function removeFeatureItem(itemId: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    await prisma.featureItem.delete({ where: { id: itemId } });
    revalidatePath(THEME_FEATURE_PATH);
  });
}

export async function updateFeatureItemCaption(itemId: string, caption: string): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    await prisma.featureItem.update({ where: { id: itemId }, data: { caption: caption.trim() || null } });
    revalidatePath(THEME_FEATURE_PATH);
  });
}

export async function reorderFeatureItems(orderedItemIds: string[]): Promise<ActionResult> {
  return run(async () => {
    await requireAdmin();
    await prisma.$transaction(
      orderedItemIds.map((id, index) => prisma.featureItem.update({ where: { id }, data: { displayOrder: index } }))
    );
    revalidatePath(THEME_FEATURE_PATH);
  });
}

// ============================================================
// スポットの台帳 (docs/specs/20260928-spot-master.md)
// ============================================================

const PLACE_MASTER_PATH = "/place-master";

export type PlaceMasterInput = {
  name: string;
  reading: string;
  address: string;
  lat: string;
  lng: string;
  prefectureAreaId: string;
  category: string;
  isWideArea: boolean;
  isMemorial: boolean;
  stayDurationMin: string;
  websiteUrl: string;
  photoUrl: string;
  photoAuthor: string;
  photoLicense: string;
  photoLicenseUrl: string;
  photoSourceUrl: string;
  positionSource: string;
  aliases: string[];
};

const MAX_PLACE_MASTER_URL_LENGTH = 2048;

// 公式サイトURL・写真のライセンスURL・出典元URLの共通の確かめ(http/httpsのみ・長さの上限。
// セキュリティ指摘2026-09-28)
function validatePlaceMasterUrl(value: string, label: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (!/^https?:\/\//.test(trimmed)) fail(`${label}はhttp/httpsのみです`);
  if (trimmed.length > MAX_PLACE_MASTER_URL_LENGTH) fail(`${label}が長すぎます`);
  return trimmed;
}

function validatePlaceMasterInput(input: PlaceMasterInput) {
  const name = input.name.trim().slice(0, 100);
  if (!name) fail("名前を入力してください");

  const lat = input.lat.trim() ? Number(input.lat) : null;
  const lng = input.lng.trim() ? Number(input.lng) : null;
  if (lat != null && (Number.isNaN(lat) || lat < -90 || lat > 90)) fail("緯度が不正です");
  if (lng != null && (Number.isNaN(lng) || lng < -180 || lng > 180)) fail("経度が不正です");

  const category = input.category.trim();
  if (category && !PLACE_MASTER_CATEGORIES.includes(category)) fail("種類が不正です");

  const stayDurationMin = input.stayDurationMin.trim() ? Number(input.stayDurationMin) : null;
  if (stayDurationMin != null && (!Number.isInteger(stayDurationMin) || stayDurationMin < 0 || stayDurationMin > 1440)) {
    fail("滞在時間の目安は0〜1440の整数で入力してください");
  }

  const websiteUrl = validatePlaceMasterUrl(input.websiteUrl, "公式サイトのURL");
  const photoLicenseUrl = validatePlaceMasterUrl(input.photoLicenseUrl, "写真のライセンスURL");
  const photoSourceUrl = validatePlaceMasterUrl(input.photoSourceUrl, "写真の出典元URL");

  const photoUrl = input.photoUrl.trim() || null;
  const photoLicense = input.photoLicense.trim() || null;
  assertValidPlaceMasterPhotoUrl(photoUrl);
  assertValidPlaceMasterPhotoLicense(photoLicense);
  // 出典のない写真は入れない(仕様書1節)
  if (photoUrl && (!input.photoAuthor.trim() || !photoLicense)) {
    fail("写真を入れる場合は、撮影者・ライセンスも入力してください");
  }

  const aliases = Array.from(new Set(input.aliases.map((a) => a.trim()).filter(Boolean))).slice(0, 20);

  return {
    name,
    reading: input.reading.trim().slice(0, 100) || null,
    address: input.address.trim().slice(0, 200) || null,
    lat,
    lng,
    prefectureAreaId: input.prefectureAreaId || null,
    category: category || null,
    isWideArea: Boolean(input.isWideArea),
    isMemorial: Boolean(input.isMemorial),
    stayDurationMin,
    websiteUrl,
    photoUrl,
    photoAuthor: input.photoAuthor.trim().slice(0, 100) || null,
    photoLicense,
    photoLicenseUrl,
    photoSourceUrl,
    positionSource: input.positionSource.trim().slice(0, 50) || null,
    aliases,
  };
}

export async function createPlaceMaster(input: PlaceMasterInput): Promise<ActionResult<{ id: string }>> {
  return run(async () => {
    const admin = await requireAdmin();
    const data = validatePlaceMasterInput(input);

    const place = await prisma.$transaction(async (tx) => {
      const created = await tx.placeMaster.create({
        data: {
          name: data.name,
          reading: data.reading,
          address: data.address,
          lat: data.lat,
          lng: data.lng,
          prefectureAreaId: data.prefectureAreaId,
          category: data.category,
          isWideArea: data.isWideArea,
          isMemorial: data.isMemorial,
          stayDurationMin: data.stayDurationMin,
          websiteUrl: data.websiteUrl,
          photoUrl: data.photoUrl,
          photoAuthor: data.photoAuthor,
          photoLicense: data.photoLicense,
          photoLicenseUrl: data.photoLicenseUrl,
          photoSourceUrl: data.photoSourceUrl,
          positionSource: data.positionSource,
          source: "user_submitted",
          aliases: { create: data.aliases.map((alias) => ({ alias })) },
        },
      });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "create", targetType: "place_master", targetId: created.id, detail: { name: data.name } },
      });
      return created;
    });

    revalidatePath(PLACE_MASTER_PATH);
    return { id: place.id };
  });
}

export async function updatePlaceMaster(id: string, input: PlaceMasterInput): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const existing = await prisma.placeMaster.findUnique({ where: { id } });
    if (!existing) fail("台帳が見つかりません");
    const data = validatePlaceMasterInput(input);

    await prisma.$transaction(async (tx) => {
      await tx.placeMasterAlias.deleteMany({ where: { placeMasterId: id } });
      await tx.placeMaster.update({
        where: { id },
        data: {
          name: data.name,
          reading: data.reading,
          address: data.address,
          lat: data.lat,
          lng: data.lng,
          prefectureAreaId: data.prefectureAreaId,
          category: data.category,
          isWideArea: data.isWideArea,
          isMemorial: data.isMemorial,
          stayDurationMin: data.stayDurationMin,
          websiteUrl: data.websiteUrl,
          photoUrl: data.photoUrl,
          photoAuthor: data.photoAuthor,
          photoLicense: data.photoLicense,
          photoLicenseUrl: data.photoLicenseUrl,
          photoSourceUrl: data.photoSourceUrl,
          positionSource: data.positionSource,
          verifiedAt: new Date(),
          aliases: { create: data.aliases.map((alias) => ({ alias })) },
        },
      });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "update", targetType: "place_master", targetId: id, detail: { name: data.name } },
      });
    });

    revalidatePath(PLACE_MASTER_PATH);
  });
}

export async function deletePlaceMaster(id: string): Promise<ActionResult> {
  return run(async () => {
    const admin = await requireAdmin();
    const existing = await prisma.placeMaster.findUnique({ where: { id }, select: { name: true } });
    if (!existing) fail("台帳が見つかりません");

    await prisma.$transaction(async (tx) => {
      // つながっているSpotは、台帳の参照だけを外す(スポット自体・しおりは消さない)
      await tx.spot.updateMany({ where: { placeMasterId: id }, data: { placeMasterId: null } });
      await tx.placeMaster.delete({ where: { id } });
      await tx.adminAuditLog.create({
        data: { adminId: admin.id, action: "delete", targetType: "place_master", targetId: id, detail: { name: existing.name } },
      });
    });

    revalidatePath(PLACE_MASTER_PATH);
  });
}
