"use client";

import { useEffect, useRef } from "react";

export default function SkillCloud({ skills, categories }) {
  const cloudRef = useRef(null);

  useEffect(() => {
    const cloud = cloudRef.current;
    if (!cloud) return undefined;

    if (!("IntersectionObserver" in window)) {
      cloud.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cloud.classList.add("is-visible");
        observer.unobserve(cloud);
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.12 },
    );

    observer.observe(cloud);
    return () => observer.disconnect();
  }, []);

  const totalCount = categories
    ? categories.reduce((acc, group) => acc + group.items.length, 0)
    : skills.length;

  let globalIndex = 0;

  return (
    <div className="skill-cloud-wrap">
      <div className="skill-cloud-heading">
        <span className="skill-cloud-label">TECHNICAL TOOLKIT</span>
        <span className="skill-cloud-count">
          {String(totalCount).padStart(2, "0")} TOOLS
        </span>
      </div>

      {categories ? (
        <div className="skill-cloud skill-categories" ref={cloudRef}>
          {categories.map((group) => (
            <div className="skill-category-group" key={group.category}>
              <span className="skill-category-title">{group.category}</span>
              <div className="skill-category-pills">
                {group.items.map((skill) => {
                  const currentIndex = globalIndex;
                  globalIndex += 1;
                  return (
                    <span
                      className="skill-pill"
                      key={skill}
                      style={{ "--skill-index": currentIndex }}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="skill-cloud" ref={cloudRef}>
          {skills.map((skill, index) => (
            <span
              className="skill-pill"
              key={skill}
              style={{ "--skill-index": index }}
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
