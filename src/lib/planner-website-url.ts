// プランナーのブログ・サイトのURL(任意、1個だけ)の受け付け方・表示の仕方。
// docs/specs/20261209-planner-profile-url-card.md 6-1・6-2節のとおり。
// 保存前(サーバー側)と、表示の前(user-site・admin-site)の両方で、この同じ関数を通す。
// 3リポジトリ(planner-site/user-site/admin-site)で同じ内容を複製して持つ(他のlibと同じ運用)。

const MAX_URL_LENGTH = 500;
const MAX_HOSTNAME_LENGTH = 100;

// 見えない文字・制御文字・bidi(右から左へ表示)の文字(なりすまし対策)。見えない文字を
// ソースに直接書くと、保存の経路でそのまま埋め込まれてしまう事故が起きるため
// (セキュリティ指摘2026-12-09)、数値のコードポイントから組み立てる
const UNSAFE_CHAR_RANGES: [number, number][] = [
  [0x0000, 0x001f], // 制御文字
  [0x007f, 0x009f], // 制御文字
  [0x200b, 0x200f], // 幅ゼロの空白・bidiの印(LRM/RLM等)
  [0x202a, 0x202e], // bidiの埋め込み・上書き
  [0x2060, 0x2064], // 幅ゼロの結合子など
  [0x2066, 0x2069], // bidiの分離
  [0xfeff, 0xfeff], // BOM
];
const UNSAFE_CHAR_PATTERN = new RegExp(
  "[" +
    UNSAFE_CHAR_RANGES.map(
      ([from, to]) => "\\u" + from.toString(16).padStart(4, "0") + "-\\u" + to.toString(16).padStart(4, "0")
    ).join("") +
    "]"
);

// リンク先がすぐには分からない短縮URL
const SHORT_URL_HOSTS = new Set([
  "bit.ly",
  "t.co",
  "tinyurl.com",
  "is.gd",
  "ow.ly",
  "buff.ly",
  "goo.gl",
  "amzn.to",
]);

const IPV4_PATTERN = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;

function isDisallowedHostname(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (h.endsWith(".")) return true; // 末尾の"."(DNSのルートラベル。例: "shiorietrip.com.")
  if (h.startsWith("[") || IPV4_PATTERN.test(h)) return true; // IPv6(ブラケット記法)・IPv4
  if (h === "localhost" || h.endsWith(".localhost")) return true;
  if (h === "local" || h.endsWith(".local")) return true;
  if (h === "internal" || h.endsWith(".internal")) return true;
  if (!h.includes(".")) return true; // 点を含まない名前
  if (h === "shiorietrip.com" || h.endsWith(".shiorietrip.com")) return true;
  return false;
}

// 受け付けてよいURLなら、保存用の正規化した文字列(url.href)を返す。だめなら null
export function validatePlannerWebsiteUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.length > MAX_URL_LENGTH) return null;
  if (UNSAFE_CHAR_PATTERN.test(trimmed)) return null;

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    return null;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (url.username || url.password) return null;
  if (url.port !== "") return null;
  if (url.hostname.length > MAX_HOSTNAME_LENGTH) return null;
  if (isDisallowedHostname(url.hostname)) return null;
  if (SHORT_URL_HOSTS.has(url.hostname.toLowerCase())) return null;
  if (url.href.length > MAX_URL_LENGTH) return null;
  if (UNSAFE_CHAR_PATTERN.test(url.href)) return null;

  return url.href;
}

// カード・プランナーのページ・管理者サイトに出す「ドメイン名」を取り出す。
// 表示の前に必ずこれを使い、validatePlannerWebsiteUrlを通らなければ呼び出し側でリンクを出さない
export function plannerWebsiteUrlDisplayDomain(href: string): string | null {
  try {
    const url = new URL(href);
    return url.hostname.replace(/^www\./i, "");
  } catch {
    return null;
  }
}
