import Link from "next/link";
import "./profile-switch.css";

export function ProfileSwitch({ current }: { current: "journey" | "academic" }) {
  return (
    <nav className="profile-switch" aria-label="Profile view">
      {current === "journey" ? (
        <span aria-current="page">Journey</span>
      ) : (
        <Link href="/#profile-board">Journey</Link>
      )}
      {current === "academic" ? (
        <span aria-current="page">Academic profile</span>
      ) : (
        <Link href="/profile">Academic profile</Link>
      )}
    </nav>
  );
}
