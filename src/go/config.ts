// SNS 短尺動画（TikTok/Reels/Shorts 等）のプロフィールリンクから流入するユーザーを
// チャネル別に計測するための /go/<channel> リダイレクト設定。
// ストア URL の組み立てをここに一元化し、ページ側・リダイレクト用クライアント側の
// 両方から同じロジックを参照する（SSoT）。

export const goChannels = ["tiktok", "reels", "shorts", "x", "other"] as const;
export type GoChannel = (typeof goChannels)[number];

const APP_STORE_ID = "6785937405";
const ANDROID_PACKAGE_ID = "com.sashiiidev.focus_quest";

// App Store Connect → App Analytics → キャンペーンリンク生成で取得（2026-08-22 取得済み）。
// 空文字の場合は pt/ct を付けない素の URL にフォールバックする
// （実際には計測できていないのに計測できているように見せる嘘のパラメータを付けない）。
export const APPLE_PT = "122217828";

export function buildAppStoreUrl(channel: GoChannel): string {
  const base = `https://apps.apple.com/app/apple-store/id${APP_STORE_ID}`;
  if (!APPLE_PT) return base;
  const params = new URLSearchParams({ pt: APPLE_PT, ct: channel, mt: "8" });
  return `${base}?${params.toString()}`;
}

export function buildPlayStoreUrl(channel: GoChannel): string {
  // install referrer は GA4 の first_open の獲得元に出る。値全体を URL エンコードする。
  const referrer = `utm_source=${channel}&utm_medium=social&utm_campaign=fc_shorts_2026`;
  const params = new URLSearchParams({ id: ANDROID_PACKAGE_ID, referrer });
  return `https://play.google.com/store/apps/details?${params.toString()}`;
}

export function buildFallbackUrl(channel: GoChannel): string {
  return `/?utm_source=${channel}`;
}
