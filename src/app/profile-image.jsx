"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProfileImage() {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <div className="profile-photo-frame">
      {imageMissing ? (
        <div
          className="profile-photo-fallback"
          role="img"
          aria-label="Portrait placeholder for Milourence Galendez"
        >
          <span className="profile-photo-initials" aria-hidden="true">
            MG
          </span>
          <span className="profile-photo-note" aria-hidden="true">
            YOUR PHOTO
          </span>
        </div>
      ) : (
        <Image
          src="/myprofile.jpg"
          alt="Portrait of Milourence Galendez"
          fill
          loading="eager"
          sizes="58px"
          onError={() => setImageMissing(true)}
        />
      )}
    </div>
  );
}
