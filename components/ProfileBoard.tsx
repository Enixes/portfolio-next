"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ProfileLiveBoardPortal } from "./ProfileLiveBoardPortal";

export function ProfileBoard({ children }: { children: ReactNode }) {
  const [journey, setJourney] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setJourney(root.dataset.profileView === "journey");
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-profile-view"] });
    sync();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="story-board-surface profile-live-mounted">
      <span id="profile-board-story-title" hidden>Asu Singh · {journey ? "Journey" : "Profile"}</span>
      {journey ? <ProfileLiveBoardPortal /> : children}
    </div>
  );
}
