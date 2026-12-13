'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import type { ProjectItem, TrackKey } from '@/types/portfolio';
import { PROJECTS, SITE, UI } from '@/data';
import { clearHash, readHash, readTrackFromUrl, setHash, writeTrackToUrl } from '@/lib/track';
import FilterTabs from '@/components/projects/FilterTabs';
import FeaturedProjectCard from '@/components/projects/FeaturedProjectCard';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectModal from '@/components/projects/ProjectModal';

const layoutTransition = { duration: 0.2, ease: 'easeOut' } as const;

export default function ProjectSection() {
  const [track, setTrack] = useState<TrackKey>('all');
  const [openId, setOpenId] = useState<string | null>(null);

  // Deep links: ?track=… and #<project-id>
  useEffect(() => {
    setTrack(readTrackFromUrl());
    const syncHash = () => {
      const h = readHash();
      setOpenId(PROJECTS.some((p) => p.id === h) ? h : null);
    };
    syncHash();
    if (readHash() && PROJECTS.some((p) => p.id === readHash())) {
      document.getElementById('projects')?.scrollIntoView();
    }
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const changeTrack = (t: TrackKey) => {
    setTrack(t);
    writeTrackToUrl(t);
  };

  const open = (p: ProjectItem) => {
    setOpenId(p.id);
    setHash(p.id);
  };

  const close = useCallback(() => {
    setOpenId(null);
    clearHash();
  }, []);

  const category = SITE.tracks.find((t) => t.key === track)?.category ?? null;
  const list = useMemo(() => {
    const filtered = category ? PROJECTS.filter((p) => p.category === category) : PROJECTS;
    return {
      featured: filtered.filter((p) => p.featured),
      rest: filtered.filter((p) => !p.featured)
    };
  }, [category]);

  const active = openId ? PROJECTS.find((p) => p.id === openId) ?? null : null;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="page-container pb-16 pt-4 md:pb-20 md:pt-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="projects-heading" className="text-3xl font-bold tracking-tight text-fg">{UI.projects.heading}</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">{UI.projects.aiLine}</p>
        </div>
        <FilterTabs value={track} onChange={changeTrack} />
      </div>

      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <div id="project-list" role="tabpanel" aria-labelledby="projects-heading" className="mt-10">
            <div className="flex flex-col gap-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {list.featured.map((p) => (
                  <m.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={layoutTransition}
                  >
                    <FeaturedProjectCard project={p} onOpen={open} />
                  </m.div>
                ))}
              </AnimatePresence>
            </div>

            <div className={`grid gap-6 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2 ${list.featured.length ? 'mt-6' : ''}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {list.rest.map((p) => (
                  <m.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={layoutTransition}
                  >
                    <ProjectCard project={p} onOpen={open} />
                  </m.div>
                ))}
              </AnimatePresence>
            </div>

            {list.featured.length + list.rest.length === 0 && (
              <p className="text-muted">{UI.projects.empty}</p>
            )}
          </div>

          <AnimatePresence>
            {active && <ProjectModal key={active.id} project={active} onClose={close} />}
          </AnimatePresence>
        </MotionConfig>
      </LazyMotion>
    </section>
  );
}
