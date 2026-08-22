"use client";

import { useEffect } from "react";
import {
  buildAppStoreUrl,
  buildFallbackUrl,
  buildPlayStoreUrl,
  type GoChannel,
} from "@/go/config";

// iPadOS 13+ は UA が Mac の Safari に偽装されるため、タッチポイント数を併用して実機を判別する。
function isIosDevice(): boolean {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua)) return true;
  return /Mac/.test(ua) && navigator.maxTouchPoints > 1;
}

function resolveStoreUrl(channel: GoChannel): string {
  if (isIosDevice()) return buildAppStoreUrl(channel);
  if (/Android/.test(navigator.userAgent)) return buildPlayStoreUrl(channel);
  return buildFallbackUrl(channel);
}

/**
 * SNS 短尺動画のプロフィールリンク着地点。マウント時に UA からストアを判定し即座に遷移する。
 * リダイレクトが走るまでの一瞬・JS 無効環境向けに、同じ遷移先へのリンクを画面にも表示する。
 */
export default function GoRedirect({ channel }: { channel: GoChannel }) {
  const appStoreUrl = buildAppStoreUrl(channel);
  const playStoreUrl = buildPlayStoreUrl(channel);

  useEffect(() => {
    location.replace(resolveStoreUrl(channel));
  }, [channel]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center"
      style={{ color: "white" }}
    >
      <p className="text-sm" style={{ color: "#8B8BA7" }}>
        Focus Craft を開いています…
      </p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <a
          href={appStoreUrl}
          className="rounded-full px-6 py-3 text-sm font-bold transition-opacity hover:opacity-80"
          style={{ backgroundColor: "#9B8FFF", color: "#1a1a2e" }}
        >
          App Store で開く
        </a>
        <a
          href={playStoreUrl}
          className="rounded-full px-6 py-3 text-sm font-bold border transition-opacity hover:opacity-80"
          style={{ borderColor: "#9B8FFF", color: "#9B8FFF" }}
        >
          Google Play で開く
        </a>
      </div>
    </div>
  );
}
