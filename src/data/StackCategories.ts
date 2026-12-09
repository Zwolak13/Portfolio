interface StackCategory {
  label: string;
  items: string[];
}

const stackCategories: StackCategory[] = [
  {
    label: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Java', 'Luau'],
  },
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'Tailwind', 'React', 'React Native', 'Next.js', 'Three.js', 'React Three Fiber'],
  },
  {
    label: 'Backend',
    items: ['.NET', 'ASP.NET Core', 'Django', 'REST API', 'WebSockets'],
  },
  {
    label: 'Database',
    items: ['MySQL', 'PostgreSQL', 'PL/SQL'],
  },
  {
    label: 'Tools',
    items: ['Git', 'GitHub', 'GitLab'],
  },
  {
    label: 'Environments',
    items: ['VS Code', 'IntelliJ IDEA', 'Unity', 'Roblox Studio'],
  },
];

export default stackCategories;
export type { StackCategory };
