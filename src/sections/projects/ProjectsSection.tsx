import ProjectsShowcase from './ProjectsShowcase';

export default function ProjectsSection() {
  return (
    <section
      style={{ scrollSnapAlign: 'start' }}
      className="relative flex-shrink-0 w-screen min-h-screen md:h-screen bg-[#090909] overflow-hidden"
    >
      <ProjectsShowcase />

      <div
        className="absolute right-0 bottom-0 font-display font-black select-none pointer-events-none text-white hidden md:block"
        style={{ fontSize: '20vw', opacity: 0.015, lineHeight: 0.85 }}
      >
        WORK
      </div>
    </section>
  );
}
