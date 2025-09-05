"use client";
import dynamic from "next/dynamic";

const ResumeEditorBlock = dynamic(() => import("@/blocks/ResumeEditorBlock"), {
  ssr: false,
});
export function ResumePage() {
  return <ResumeEditorBlock />;
}
