import type { Metadata } from "next";
import { DirectoryArchiveView } from "@/components/DirectoryArchiveView";

export const metadata: Metadata = {
  title: "Index — FindArt Platform",
  description:
    "Discover how artists, galleries and institutions present their work online.",
  alternates: { canonical: "https://www.findartplatform.com/index" },
};

export default function IndexPage() {
  return <DirectoryArchiveView />;
}
