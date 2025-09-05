"use client";
import dynamic from "next/dynamic";

const ResumeEditor = dynamic(
  () => import("@/blocks/ResumeEditor").then((mod) => mod.ResumeEditor),
  {
    ssr: false,
  }
);

export default function EditorPage({ params }: { params: { id: string } }) {
  return <ResumeEditor resumeId={params.id} />;
}
