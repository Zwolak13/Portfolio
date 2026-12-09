import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsByEra, pad, type Era } from './era';
import { ProjectLinks, EraToggle, ProjectImage, StackTags, SectionLabel, Manifesto } from './shared';

export default function ProjectsShowcase() {
  const [era, setEra] = useState<Era>('today');
  const [activeIndex, setActiveIndex] = useState(0);
  const projects = projectsByEra[era];
  const active = projects[activeIndex] ?? projects[0];

  const handleEraChange = (next: Era) => {
    setEra(next);
    setActiveIndex(0);
  };

  return (
    <div className="flex flex-col md:flex-row h-full w-full">
      <div className="md:w-[40%] shrink-0 flex flex-col justify-center pl-6 pr-6 md:pl-14 lg:pl-28 md:pr-10 pt-20 pb-8 md:py-0">
        <SectionLabel />
        <h2
          className="font-display font-black text-[#e8e5df] leading-[0.88] tracking-tight mt-6"
          style={{ fontSize: 'clamp(2rem, 4vw, 4.2rem)' }}
        >
          Projects.
        </h2>
        <Manifesto className="mt-4 mb-8" />
        <EraToggle era={era} onChange={handleEraChange} />

        <ul className="mt-6 flex flex-col">
          {projects.map((project, i) => {
            const isActive = project.name === active.name;
            return (
              <li key={project.name}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className="w-full flex items-baseline gap-4 py-2 text-left group"
                >
                  <span className={`font-label text-[9px] tracking-widest w-5 transition-colors ${isActive ? 'text-blue-400' : 'text-[#e8e5df]/15'}`}>
                    {pad(i + 1)}
                  </span>
                  <span
                    className={`font-display font-bold tracking-tight transition-all duration-300 ${
                      isActive ? 'text-[#e8e5df] translate-x-1' : 'text-[#e8e5df]/25 group-hover:text-[#e8e5df]/50'
                    }`}
                    style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.7rem)' }}
                  >
                    {project.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex-1 flex items-center pl-6 pr-6 md:pl-6 md:pr-40 lg:pr-48 pb-16 md:py-0 min-w-0">
        <AnimatePresence mode="wait">
          <motion.article
            key={`${era}-${active.name}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="w-full"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm group" style={{ border: '1px solid rgba(232,229,223,0.08)' }}>
              <ProjectImage project={active} className="opacity-85" />
              {active.hover_image && (
                <img src={active.hover_image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              )}
            </div>
            <div className="mt-6 flex items-start justify-between gap-6">
              <h3 className="font-display font-black text-[#e8e5df] text-2xl md:text-3xl tracking-tight">{active.name}</h3>
              <ProjectLinks project={active} isLabelled />
            </div>
            <p className="font-display text-[14px] leading-[1.8] text-[#e8e5df]/45 mt-3 max-w-2xl">
              {active.long_description ?? active.descritpion}
            </p>
            {active.quote && (
              <p className="font-display italic text-[13px] text-yellow-300/65 border-l border-yellow-300/30 pl-3 mt-4 max-w-2xl">
                {active.quote}
              </p>
            )}
            <div className="mt-5">
              <StackTags stack={active.stack} />
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
