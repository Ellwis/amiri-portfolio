'use client';

import { useEffect, useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X, Network, Building2, WalletCards, Workflow, ShieldCheck } from 'lucide-react';
import './projects-showcase.css';

type Project = string[];
type Props = {
  projects: Project[];
  locale?: 'en' | 'fa';
};

const visualIcons = [Network, Building2, WalletCards, Workflow, ShieldCheck];
const visualKinds = ['network', 'building', 'benefits', 'workflow', 'hierarchy'];
const detailCopy = {
  en: { open: 'EXPLORE CASE', close: 'Close', overview: 'OVERVIEW', stack: 'TECH STACK', index: 'PROJECT' },
  fa: { open: 'مشاهده پروژه', close: 'بستن', overview: 'معرفی پروژه', stack: 'تکنولوژی‌ها', index: 'پروژه' },
};

export default function ProjectsShowcase({ projects, locale = 'en' }: Props) {
  const [active, setActive] = useState<Project | null>(null);
  const isFa = locale === 'fa';
  const copy = detailCopy[locale];

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--pointer-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${y * 100}%`);
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
  };

  const resetMove = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <>
      <div className="project-showcase-grid" dir={isFa ? 'rtl' : 'ltr'}>
        {projects.map((project, index) => {
          const [number, title, client, description, ...tags] = project;
          const Icon = visualIcons[index % visualIcons.length];
          const kind = visualKinds[index % visualKinds.length];
          return (
            <motion.article
              className={`project-showcase-card project-${kind}`}
              key={number}
              onMouseMove={handleMove}
              onMouseLeave={resetMove}
              onClick={() => setActive(project)}
              onKeyDown={(event) => event.key === 'Enter' && setActive(project)}
              role="button"
              tabIndex={0}
              aria-label={`${copy.open}: ${title}`}
              initial={{ opacity: 0, y: 42, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.72, delay: (index % 2) * 0.1, ease: [0.2, 0.75, 0.2, 1] }}
            >
              <div className="project-card-glow" />
              <div className="project-card-topline">
                <span>{copy.index} / {number}</span>
                <span className="project-card-icon"><Icon size={17} strokeWidth={1.5} /></span>
              </div>
              <div className={`project-art project-art-${kind}`} aria-hidden="true">
                <div className="project-art-grid" />
                {kind === 'network' && <>
                  <span className="network-ring ring-one" /><span className="network-ring ring-two" />
                  <span className="network-node node-a" /><span className="network-node node-b" /><span className="network-node node-c" /><span className="network-node node-d" />
                  <span className="network-core"><Icon size={29} /></span><span className="network-line line-a" /><span className="network-line line-b" /><span className="network-line line-c" />
                </>}
                {kind === 'building' && <div className="building-stack"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>}
                {kind === 'benefits' && <><div className="benefit-orbit orbit-one" /><div className="benefit-orbit orbit-two" /><div className="benefit-core"><Icon size={28}/></div><span className="benefit-point point-one"/><span className="benefit-point point-two"/><span className="benefit-point point-three"/></>}
                {kind === 'workflow' && <div className="workflow-flow"><i/><b/><i/><b/><i/></div>}
                {kind === 'hierarchy' && <div className="hierarchy-tree"><i/><span/><span/><span/><span/><span/><span/></div>}
                <span className="art-caption">{['DISTRIBUTED SYSTEM','PROPERTY OPERATIONS','BENEFIT MANAGEMENT','APPROVAL WORKFLOW','ROLE HIERARCHY'][index % 5]}</span>
              </div>
              <div className="project-card-content">
                <span className="project-card-client">{client}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="project-card-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-card-footer">
                <span>{copy.open}</span><ArrowUpRight size={19} />
              </div>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="project-detail-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setActive(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.section className="project-detail-panel" role="dialog" aria-modal="true" aria-labelledby="project-detail-title" dir={isFa ? 'rtl' : 'ltr'} initial={{ opacity: 0, y: 28, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.98 }} transition={{ duration: 0.28 }}>
              <button className="project-detail-close" onClick={() => setActive(null)} aria-label={copy.close}><X size={19}/></button>
              <span className="project-detail-kicker">{copy.overview} / {active[0]}</span>
              <h3 id="project-detail-title">{active[1]}</h3>
              <p className="project-detail-client">{active[2]}</p>
              <p className="project-detail-description">{active[3]}</p>
              <div className="project-detail-stack-title">{copy.stack}</div>
              <div className="project-card-tags">{active.slice(4).map((tag) => <span key={tag}>{tag}</span>)}</div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
