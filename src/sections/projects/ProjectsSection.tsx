import { useState, type ReactNode } from 'react';
import { FaGithub, FaItchIo } from 'react-icons/fa';
import { SiRoblox } from 'react-icons/si';
import { ExternalLink, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { currentProjects, oldProjects, type ProjectsProps } from '../../data/Projects';

function ProjectLinks({ project }: { project: ProjectsProps }) {
  return (
    <div className="flex gap-3 shrink-0 items-center">
      {project.github_link && (
        <a href={project.github_link} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`}
          className="text-[#e8e5df]/25 hover:text-[#e8e5df]/75 transition-colors duration-200">
          <FaGithub className="w-4 h-4" />
        </a>
      )}
      {project.live_link && (
        <a href={project.live_link} target="_blank" rel="noreferrer" aria-label={`${project.name} live`}
          className="text-[#e8e5df]/25 hover:text-blue-400/80 transition-colors duration-200">
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
      {project.roblox_link && (
        <a href={project.roblox_link} target="_blank" rel="noreferrer" aria-label={`${project.name} on Roblox`}
          className="text-[#e8e5df]/25 hover:text-[#e8e5df]/75 transition-colors duration-200">
          <SiRoblox className="w-4 h-4" />
        </a>
      )}
      {project.itchio_link && (
        <a href={project.itchio_link} target="_blank" rel="noreferrer" aria-label={`${project.name} on itch.io`}
          className="text-[#e8e5df]/25 hover:text-pink-400/70 transition-colors duration-200">
          <FaItchIo className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}

function Group({ label, count, defaultOpen, children }: {
  label: string;
  count: number;
  defaultOpen: boolean;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-t" style={{ borderColor: 'rgba(232,229,223,0.08)' }}>
      <button
        type="button"
        onClick={() => setIsOpen(o => !o)}
        aria-expanded={isOpen}
        className="w-full flex items-center gap-4 py-4 group text-left"
      >
        <span className="font-liber text-[10px] tracking-[0.4em] uppercase text-[#e8e5df]/55 group-hover:text-blue-400 transition-colors">
          {label}
        </span>
        <span className="font-liber text-[9px] tracking-widest text-[#e8e5df]/20">
          {String(count).padStart(2, '0')}
        </span>
        <ChevronDown
          className={`w-4 h-4 ml-auto text-[#e8e5df]/30 group-hover:text-blue-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CurrentProjectCard({ project, index }: { project: ProjectsProps; index: number }) {
  return (
    <article
      className="group flex flex-col rounded-sm overflow-hidden transition-colors duration-300 hover:border-blue-400/25"
      style={{ border: '1px solid rgba(232,229,223,0.07)', background: 'rgba(232,229,223,0.015)' }}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-[#0f0f0f]">
        {project.hover_image && (
          <img
            src={project.hover_image}
            alt=""
            loading="lazy"
            className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-end p-5"
            style={{ background: 'radial-gradient(circle at 80% 20%, rgba(96,165,250,0.12), transparent 60%)' }}>
            <span className="font-geist font-black text-[#e8e5df]/10 group-hover:text-[#e8e5df]/20 transition-colors leading-none"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              {project.name}
            </span>
          </div>
        )}
        <span className="absolute z-20 top-3 left-3 font-liber text-[9px] tracking-widest text-[#e8e5df]/50 bg-[#090909]/70 px-2 py-0.5 rounded-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-geist font-bold text-[17px] text-[#e8e5df]/85 group-hover:text-blue-400 transition-colors duration-300">
            {project.name}
          </h3>
          <ProjectLinks project={project} />
        </div>
        <p className="font-geist text-[13px] leading-relaxed text-[#e8e5df]/45">
          {project.long_description ?? project.descritpion}
        </p>
        {project.quote && (
          <p className="font-geist italic text-[12px] leading-relaxed text-yellow-300/60 border-l border-yellow-300/30 pl-3">
            {project.quote}
          </p>
        )}
        <div className="flex gap-1.5 flex-wrap mt-auto pt-2">
          {project.stack.map(tech => (
            <span key={tech}
              className="font-liber text-[8px] tracking-wider px-2 py-0.5 rounded-sm text-[#e8e5df]/30"
              style={{ border: '1px solid rgba(232,229,223,0.08)' }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function OldProjectRow({ project, index }: { project: ProjectsProps; index: number }) {
  return (
    <div className="flex items-center gap-4 py-3 border-t group cursor-default"
      style={{ borderColor: 'rgba(232,229,223,0.05)' }}>
      <span className="font-liber text-[9px] tracking-widest w-5 shrink-0 text-[#e8e5df]/12 group-hover:text-blue-400/40 transition-colors duration-300">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="font-geist font-bold text-[15px] w-28 md:w-36 shrink-0 text-[#e8e5df]/55 group-hover:text-blue-400 transition-colors duration-300">
        {project.name}
      </h3>
      <p className="font-geist text-[13px] flex-1 leading-relaxed hidden md:block text-[#e8e5df]/25">
        {project.descritpion}
      </p>
      <div className="gap-1.5 flex-wrap justify-end w-48 shrink-0 hidden lg:flex">
        {project.stack.slice(0, 3).map(tech => (
          <span key={tech}
            className="font-liber text-[8px] tracking-wider px-2 py-0.5 rounded-sm text-[#e8e5df]/18 group-hover:text-[#e8e5df]/32 transition-colors"
            style={{ border: '1px solid rgba(232,229,223,0.07)' }}>
            {tech}
          </span>
        ))}
      </div>
      <ProjectLinks project={project} />
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      style={{ scrollSnapAlign: 'start' }}
      className="relative flex-shrink-0 w-screen min-h-screen md:h-screen bg-[#090909] flex flex-col overflow-hidden"
    >
      <div className="pl-6 pr-6 md:pl-14 md:pr-40 lg:pl-28 lg:pr-48 mb-6 shrink-0 pt-16 md:pt-14">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-px bg-blue-400/40" />
          <span className="font-liber text-[10px] text-blue-400/50 tracking-[0.45em] uppercase">Work</span>
          <span className="font-liber text-[9px] text-[#e8e5df]/15 tracking-widest ml-auto">04 / 05</span>
        </div>
        <h2
          className="font-geist font-black text-[#e8e5df] leading-[0.88] tracking-tight"
          style={{ fontSize: 'clamp(2rem, 4vw, 4.5rem)' }}
        >
          Projects.
        </h2>
        <p className="font-geist text-[#e8e5df]/40 text-sm md:text-[15px] leading-[1.8] mt-5 max-w-xl">
          In the AI era, writing code is the easy part. <span className="text-[#e8e5df]/75">Creativity comes first</span>:
          the idea, the feeling, the experience someone remembers.
        </p>
      </div>

      <div className="pl-6 pr-6 md:pl-14 md:pr-40 lg:pl-28 lg:pr-48 inner-scroll flex-1 min-h-0 pb-10">
        <Group label="Today's work" count={currentProjects.length} defaultOpen>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {currentProjects.map((project, i) => (
              <CurrentProjectCard key={project.name} project={project} index={i} />
            ))}
          </div>
        </Group>

        <Group label="Old projects" count={oldProjects.length} defaultOpen={false}>
          {oldProjects.map((project, i) => (
            <OldProjectRow key={project.name} project={project} index={i} />
          ))}
        </Group>
        <div className="border-t" style={{ borderColor: 'rgba(232,229,223,0.08)' }} />
      </div>

      <div
        className="absolute right-0 bottom-0 font-geist font-black select-none pointer-events-none text-white hidden md:block"
        style={{ fontSize: '20vw', opacity: 0.015, lineHeight: 0.85 }}
      >
        WORK
      </div>
    </section>
  );
}
