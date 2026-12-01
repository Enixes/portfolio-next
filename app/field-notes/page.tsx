import type { Metadata } from "next";
import { FieldNotesBoard } from "@/components/FieldNotesBoard";

const title = "Field Notes on Java Cache Performance";
const description = "Six field notes trace TailCache from a shared-cache prototype to a Java tail-latency preprint on Zenodo. Journal submission is planned.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/field-notes" },
  openGraph: { type: "website", title, description, url: "/field-notes" },
  twitter: { card: "summary", title, description },
};

export default function FieldNotes() {
  return <main className="tc-archive"><FieldNotesBoard standalone /></main>;
}
