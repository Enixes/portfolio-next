import type { Metadata } from "next";
import { FloatingNavigation } from "@/components/FloatingNavigation";
import { AcademicProfile } from "@/components/AcademicProfile";

const title = "Asu Singh — Academic profile";
const description = "Research in Java cache performance and machine learning, publications, education, engineering experience, awards, skills and activities.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/profile" },
  openGraph: { title, description, url: "/profile", type: "profile" },
  twitter: { title, description, card: "summary" },
};

export default function ProfilePage() {
  return <main className="profile-standalone"><FloatingNavigation standalone="profile-board" /><AcademicProfile /></main>;
}
