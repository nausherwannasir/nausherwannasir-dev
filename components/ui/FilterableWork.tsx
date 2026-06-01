"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type ProjectMeta } from "@/lib/mdx";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Tag } from "@/components/ui/Tag";

export function FilterableWork({
  projects,
  tags,
}: {
  projects: ProjectMeta[];
  tags: string[];
}) {
  const [active, setActive] = useState<string>("All");
  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(active));

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2">
        <Tag as="button" active={active === "All"} onClick={() => setActive("All")}>
          All
        </Tag>
        {tags.map((tag) => (
          <Tag
            key={tag}
            as="button"
            active={active === tag}
            onClick={() => setActive(tag)}
          >
            {tag}
          </Tag>
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-20 text-center font-mono text-muted">
          Nothing here yet under {active}.
        </p>
      )}
    </div>
  );
}
