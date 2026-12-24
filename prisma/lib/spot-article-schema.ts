/**
 * スポットの記事(PlaceMasterArticle.sections)の決まった形の確かめ(試作。
 * docs/specs/20261221-spot-list-b.md、セキュリティ2026-12-21指摘1・2・6)。
 * 登録のスクリプト(create-spot-article.ts)がこれで確かめてから書き込む。
 * user-site側にも読むときの確かめ(src/lib/spot-article.ts)を別途持つ(同じ形・同じ決まり)。
 */

export type ArticleSource = { url: string; seenAt: string; siteName: string };
export type ArticleSection = { heading: string; paragraphs: string[]; sources: ArticleSource[] };

function fail(path: string, msg: string): never {
  throw new Error(`記事の形が違います: ${path} ${msg}`);
}

// 制御文字・文字の向きを変える記号(draft-schema.tsのhasUnsafeTextと同じ考え方)
const BIDI_CONTROL_CODEPOINTS = new Set([0x200e, 0x200f, 0x202a, 0x202b, 0x202c, 0x202d, 0x202e, 0x2066, 0x2067, 0x2068, 0x2069]);
function hasUnsafeText(s: string): boolean {
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if ((code >= 0x00 && code <= 0x1f) || code === 0x7f || (code >= 0x80 && code <= 0x9f) || BIDI_CONTROL_CODEPOINTS.has(code)) return true;
  }
  return false;
}

function checkPlainString(v: unknown, path: string, min: number, max: number): string {
  if (typeof v !== "string" || v.length < min || v.length > max || hasUnsafeText(v)) {
    fail(path, `は${min}〜${max}文字の、制御文字・文字の向きを変える記号を含まない文字列にしてください`);
  }
  return v;
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
function checkDate(v: unknown, path: string): string {
  if (typeof v !== "string") fail(path, "は文字列が要ります");
  const m = DATE_RE.exec(v);
  if (!m) fail(path, `は"YYYY-MM-DD"の形にしてください(${v})`);
  const [, y, mo, d] = m;
  const dt = new Date(Date.UTC(Number(y), Number(mo) - 1, Number(d)));
  if (dt.getUTCFullYear() !== Number(y) || dt.getUTCMonth() !== Number(mo) - 1 || dt.getUTCDate() !== Number(d)) {
    fail(path, `は実在する日付にしてください(${v})`);
  }
  return v;
}

function checkSource(v: unknown, path: string): ArticleSource {
  if (typeof v !== "object" || v === null) fail(path, "はオブジェクトが要ります");
  const o = v as Record<string, unknown>;
  const allowedKeys = new Set(["url", "seenAt", "siteName"]);
  for (const k of Object.keys(o)) if (!allowedKeys.has(k)) fail(path, `に知らない項目があります(${k})`);
  const url = checkPlainString(o.url, `${path}.url`, 1, 500);
  if (/\s/.test(url)) fail(`${path}.url`, "に空白を含めないでください");
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    fail(`${path}.url`, "がURLとして解析できません");
  }
  // new URLで解析したあとのprotocolで判定する(文字の前方一致にはしない。javascript:・data:・
  // mailto:などは今までどおりはじく。企画運営2026-12-24指摘、セキュリティ確認済み)
  if (parsed!.protocol !== "https:" && parsed!.protocol !== "http:") fail(`${path}.url`, "はhttp:かhttps:のURLにしてください");
  if (parsed!.username || parsed!.password) fail(`${path}.url`, "に利用者名・パスワードを含めないでください");
  const seenAt = checkDate(o.seenAt, `${path}.seenAt`);
  const siteName = checkPlainString(o.siteName, `${path}.siteName`, 1, 60);
  return { url, seenAt, siteName };
}

function checkSection(v: unknown, path: string): ArticleSection {
  if (typeof v !== "object" || v === null) fail(path, "はオブジェクトが要ります");
  const o = v as Record<string, unknown>;
  const allowedKeys = new Set(["heading", "paragraphs", "sources"]);
  for (const k of Object.keys(o)) if (!allowedKeys.has(k)) fail(path, `に知らない項目があります(${k})`);
  const heading = checkPlainString(o.heading, `${path}.heading`, 1, 60);
  if (!Array.isArray(o.paragraphs) || o.paragraphs.length === 0 || o.paragraphs.length > 10) {
    fail(`${path}.paragraphs`, "は1〜10件の配列にしてください");
  }
  const paragraphs = o.paragraphs.map((p, i) => checkPlainString(p, `${path}.paragraphs[${i}]`, 1, 500));
  // 駐車場・開館時間・祈りなど、場所ごとの出典が要らない決まった一文だけの見出しは
  // 出典0件を認める(法務2026-12-24指摘。登録の道具で関係のない出典を補うと、その団体が
  // その文を書いたように見えてしまうため、無理に補わせない。user-site側の読み込み時の
  // 確かめ(src/lib/spot-article.ts)も同じく0件を許すようにそろえてある)。上限は10件
  // (いちばん多い記事は瑞巌寺の10件。企画運営2026-12-24指摘)
  if (!Array.isArray(o.sources) || o.sources.length > 10) {
    fail(`${path}.sources`, "は0〜10件の配列にしてください");
  }
  const sources = o.sources.map((s, i) => checkSource(s, `${path}.sources[${i}]`));
  return { heading, paragraphs, sources };
}

// sections全体の確かめ。登録前(書くとき)・表示前(読むとき)の両方で必ず通す
export function validateArticleSections(v: unknown): ArticleSection[] {
  if (!Array.isArray(v) || v.length === 0 || v.length > 20) fail("$.sections", "は1〜20件の配列にしてください");
  return v.map((s, i) => checkSection(s, `$.sections[${i}]`));
}

const OPENED_AT_RE = /^(\d{4})-(\d{2})$/;
export function validateOpenedAt(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  if (typeof v !== "string") fail("$.openedAt", "は文字列またはnullが要ります");
  const m = OPENED_AT_RE.exec(v);
  if (!m) fail("$.openedAt", `は"YYYY-MM"の形にしてください(${v})`);
  const mo = Number(m[2]);
  if (mo < 1 || mo > 12) fail("$.openedAt", `の月が1〜12の範囲外です(${v})`);
  return v;
}

export function validateTitle(v: unknown): string {
  return checkPlainString(v, "$.title", 1, 80);
}

export function validateLeadText(v: unknown): string {
  return checkPlainString(v, "$.leadText", 1, 200);
}
