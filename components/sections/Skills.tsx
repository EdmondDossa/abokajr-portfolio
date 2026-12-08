import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SpotlightCard from '../motion/SpotlightCard';
import StaggerText from '../motion/StaggerText';
import { DUR, EASE, STAGGER } from '../motion/tokens';
import SectionLabel from './SectionLabel';
import { SKILL_GROUPS, UI } from '../../content';
import type { Lang } from '../../types';

const Skills: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = UI[lang].skills;
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionLabel index="04">{t.label}</SectionLabel>
      <h2 className="text-[clamp(2.25rem,5.5vw,4.25rem)] font-semibold leading-none tracking-[-0.04em]">
        <StaggerText key={`${lang}-s1`} text={t.title} inView className="block" />
        <StaggerText
          key={`${lang}-s2`}
          text={t.titleAccent}
          inView
          delay={0.2}
          className="block font-serif font-normal italic tracking-[-0.02em] text-accent"
        />
      </h2>

      <ul className="mt-14 gap-4 sm:columns-2 lg:columns-3">
        {SKILL_GROUPS.map((group, i) => (
          <motion.li
            key={group.name.en}
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: DUR.enter, delay: i * STAGGER, ease: EASE }}
            className="mb-4 break-inside-avoid"
          >
            <SpotlightCard className="p-6">
              <h3 className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {group.name[lang]}
                <span className="text-faint">{String(group.skills.length).padStart(2, '0')}</span>
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-raised px-3 py-1.5 text-sm transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
