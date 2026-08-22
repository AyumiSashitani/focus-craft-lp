import type { Metadata } from "next";
import GoRedirect from "@/components/GoRedirect";
import { goChannels, type GoChannel } from "@/go/config";

// 計測用の着地点なので検索には載せない。
export const metadata: Metadata = {
  title: "Focus Craft",
  robots: { index: false },
};

export function generateStaticParams() {
  return goChannels.map((channel) => ({ channel }));
}

function resolveChannel(channel: string): GoChannel {
  return (goChannels as readonly string[]).includes(channel)
    ? (channel as GoChannel)
    : "other";
}

export default async function GoPage({
  params,
}: {
  params: Promise<{ channel: string }>;
}) {
  const { channel } = await params;
  return <GoRedirect channel={resolveChannel(channel)} />;
}
