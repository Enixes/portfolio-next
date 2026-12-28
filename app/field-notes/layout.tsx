import type { ReactNode } from "react";
import { FloatingNavigation } from "@/components/FloatingNavigation";

export default function FieldNotesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <FloatingNavigation standalone="blog-board" />
      {children}
    </>
  );
}
