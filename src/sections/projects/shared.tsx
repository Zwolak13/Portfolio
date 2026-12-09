import { FaGithub, FaItchIo } from 'react-icons/fa';
import { SiRoblox } from 'react-icons/si';
import { ExternalLink } from 'lucide-react';
import type { ProjectsProps } from '../../data/Projects';
import { ERAS, ERA_LABELS, projectsByEra, pad, type Era } from './era';

function ProjectLinks({ project, isLabelled = false }: { project: ProjectsProps; isLabelled?: boolean }) {
  const links = [
    { href: project.live_link, label: 'Live', icon: ExternalLink, hover: 'hover:text-blue-400' },
    { href: project.github_link, label: 'GitHub', icon: FaGithub, hover: 'hover:text-[#e8e5df]' },
    { href: project.roblox_link, label: 'Roblox', icon: SiRoblox, hover: 'hover:text-[#e8e5df]' },
    { href: project.itchio_link, label: 'itch.io', icon: FaItchIo, hover: 'hover:text-pink-400' },
  ].filter(link => link.href);

  return (
    <div className={`flex items-center ${isLabelled ? 'gap-5' : 'gap-3'}`}>
      {links.map(({ href, label, icon: Icon, hover }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name}: ${label}`}
          onClick={e => e.stopPropagation()}
          className={`flex items-center gap-2 text-[#e8e5df]/40 ${hover} transition-colors duration-200`}
        >
          <Icon className="w-4 h-4" />
          {isLabelled && <span className="font-label text-[10px] tracking-[0.3em] uppercase">{label}</span>}
        </a>
      ))}
    </div>
  );
}

function EraToggle({ era, onChange }: { era: Era; onChange: (era: Era) => void }) {
  return (
    <div className="flex gap-6">
      {ERAS.map(value => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          className={`font-label text-[10px] tracking-[0.35em] uppercase pb-1 border-b transition-colors duration-300 ${
            era === value
              ? 'text-[#e8e5df]/85 border-blue-400'
              : 'text-[#e8e5df]/25 border-transparent hover:text-[#e8e5df]/55'
          }`}
        >
          {ERA_LABELS[value]}
          <span className="ml-2 text-[#e8e5df]/25">{pad(projectsByEra[value].length)}</span>
        </button>
      ))}
    </div>
  );
}

function ProjectImage({ project, className = '' }: { project: ProjectsProps; className?: string }) {
  if (project.image) {
    return <img src={project.image} alt={project.name} className={`w-full h-full object-cover ${className}`} />;
  }
  return (
    <div
      className={`w-full h-full flex items-end p-6 bg-[#0f0f0f] ${className}`}
      style={{ background: 'radial-gradient(circle at 80% 20%, rgba(96,165,250,0.14), #0f0f0f 65%)' }}
    >
      <span className="font-display font-black text-[#e8e5df]/15 leading-none" style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}>
        {project.name}
      </span>
    </div>
  );
}

function StackTags({ stack }: { stack: string[] }) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {stack.map(tech => (
        <span
          key={tech}
          className="font-label text-[9px] tracking-wider px-2 py-0.5 rounded-sm text-[#e8e5df]/35"
          style={{ border: '1px solid rgba(232,229,223,0.09)' }}
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function SectionLabel() {
  return (
    <div className="flex items-center gap-4">
      <div className="w-8 h-px bg-blue-400/40" />
      <span className="font-label text-[10px] text-blue-400/50 tracking-[0.45em] uppercase">Work</span>
      <span className="font-label text-[9px] text-[#e8e5df]/15 tracking-widest ml-auto">04 / 05</span>
    </div>
  );
}

function Manifesto({ className = '' }: { className?: string }) {
  return (
    <p className={`font-display text-[#e8e5df]/40 text-sm leading-[1.8] max-w-md ${className}`}>
      In the AI era, writing code is the easy part. <span className="text-[#e8e5df]/75">Creativity comes first</span>.
    </p>
  );
}

export { ProjectLinks, EraToggle, ProjectImage, StackTags, SectionLabel, Manifesto };
