import { spawnSync } from "node:child_process";

const BOOTSTRAP_ENV = "SHIORIE_SYSTEM_CA_BOOTSTRAPPED";
const FLAG = "--use-system-ca";

// 気仙沼市東日本大震災遺構・伝承館(https://www.kesennuma-memorial.jp/about/)のように、
// 中間の証明書を送っていない(つながりが欠けている)公式サイトがあり、Node既定の証明書の束
// (Mozillaのもの)だけでは検証が通らずUNABLE_TO_VERIFY_LEAF_SIGNATUREになる
// (企画運営2026-11-26指摘)。
//
// OS(Windows)の証明書の仕組みを足で使うと、欠けている中間の証明書を自動で取り直して
// 検証できる(証明書の検証そのものは外さない。自己署名・期限切れの証明書は今までどおり
// 拒否されることを確認済み。-k・rejectUnauthorized=false・NODE_TLS_REJECT_UNAUTHORIZED=0
// のような検証を外すやり方ではない)。
//
// --use-system-caはNodeの起動時にしか効かないオプションのため、実行中のプロセスに後から
// 足すことはできない。そのため、まだ付いていなければ、同じ引数でこのスクリプト自身を
// もう一度起動し直し、親は子の終了コードでそのまま終わる。起動し直しに失敗したときは、
// フラグ無しで元のまま続ける(安全側。検証はそのまま厳しく働くので、この道具が気づかずに
// 検証を弱めることはない。最悪でも、直し前と同じ⚠が出るだけ)。
export function ensureSystemCaOrRespawn(): void {
  if (process.env[BOOTSTRAP_ENV] === "1") return; // 既に起動し直したあと
  if (process.env.NODE_OPTIONS?.includes(FLAG)) return; // 既に外からフラグが付いている
  if (!process.allowedNodeEnvironmentFlags.has(FLAG)) return; // このNodeのバージョンが対応していない

  const result = spawnSync(process.execPath, [...process.execArgv, FLAG, process.argv[1], ...process.argv.slice(2)], {
    stdio: "inherit",
    env: { ...process.env, [BOOTSTRAP_ENV]: "1" },
  });
  if (result.error) {
    console.error(`証明書のOSの仕組みを使った起動し直しに失敗しました。そのまま続けます: ${result.error.message}`);
    return;
  }
  process.exit(result.status ?? 1);
}
