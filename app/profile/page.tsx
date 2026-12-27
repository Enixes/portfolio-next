import type { Metadata } from "next";
import { AcademicProfile } from "@/components/AcademicProfile";

const title = "Asu Singh — Systems research";
const description = "My work on Java cache performance and tail latency, publications, education and engineering experience.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/profile" },
  openGraph: { title, description, url: "/profile", type: "profile" },
  twitter: { title, description, card: "summary" },
};

export default function ProfilePage() {
  return <main><AcademicProfile /></main>;
}
