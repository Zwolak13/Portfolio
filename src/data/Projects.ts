import FIBI_IMG from '../assets/IMG/fibi1.png';
import FIBI_HOVER_IMG from '../assets/IMG/fibi2.png';
import DRIVE_IMG from '../assets/IMG/letsdrive1.webp';
import DRIVE_HOVER_IMG from '../assets/IMG/letsdrive2.webp';
import OOL_IMG from '../assets/IMG/ool2.webp';
import OOL_HOVER_IMG from '../assets/IMG/ool1.png';
import YAMA_IMG from '../assets/IMG/yama1.webp';
import YAMA_HOVER_IMG from '../assets/IMG/yama2.webp';
import MARRAM_IMG from '../assets/IMG/marram1.webp';
import CARLEX_IMG from '../assets/IMG/carlex.png';
import SHOPLIFTER_IMG from '../assets/IMG/Shoplifter.png';
import YAMSP_IMG from '../assets/IMG/yamsp.png';
import VEGGIE_IMG from '../assets/IMG/veggieheist.webp';

interface ProjectsProps {
  name: string;
  descritpion: string;
  long_description?: string;
  quote?: string;
  image?: string;
  hover_image?: string;
  github_link?: string;
  itchio_link?: string;
  roblox_link?: string;
  live_link?: string;
  stack: string[];
}

const currentProjects: ProjectsProps[] = [
  {
    name: 'Fibi',
    descritpion: 'A 3D cel-shaded desktop pet overlay featuring three cats with their own personalities',
    long_description:
      'A click-through, always-on-top desktop companion for Windows and macOS built with custom WebGL2/GLSL 3D sculpted meshes. Switch between Fibi, Ozzy and Uliana — each with distinct anatomy, animations and system reactions: headphones for music, hot CPU props, window interactions, multi-monitor hops and signed Ed25519 auto-updates.',
    image: FIBI_IMG,
    hover_image: FIBI_HOVER_IMG,
    github_link: 'https://github.com/Zwolak13/Fibi-desktop-pet',
    stack: ['Electron', 'WebGL2', 'GLSL', 'JavaScript', 'Desktop'],
  },
  {
    name: "Let's Drive",
    descritpion: 'A driving simulator set in a city and its outskirts, with the radio on',
    long_description:
      'A first-person driving simulator through the city and the roads around it. Put some music on in the background, or switch the radio off and just listen to the engine, the rain and the street outside. Time of day and weather are taken from the real world.',
    image: DRIVE_IMG,
    hover_image: DRIVE_HOVER_IMG,
    stack: ['Next.js', 'Three.js', 'React Three Fiber', 'Zustand', 'Audio'],
  },
  {
    name: 'Out of Line',
    descritpion: 'An interactive, Escher-inspired piece about being different',
    long_description:
      'You wake up in an endless hall of impossible staircases. Grey figures walk the same paths, every day, every year. You are the only yellow one, and at some point you have to decide whether to keep walking in line, or jump. A personal project about being bullied for not fitting in, and learning that being different was never the flaw.',
    quote: "Being different isn't a flaw. It's the part of you nobody else can copy.",
    image: OOL_IMG,
    hover_image: OOL_HOVER_IMG,
    live_link: 'https://outofline.pages.dev',
    stack: ['Next.js', 'Three.js', 'React Three Fiber', 'Audio', 'Storytelling'],
  },
  {
    name: 'Veggie Heist',
    descritpion: 'My first Roblox game: steal eggs, hatch them, upgrade, roll stats and breed',
    long_description:
      'A first attempt at building a full Roblox game loop: stealing eggs from other players, hatching and upgrading creatures, rolling stats and breeding them into stronger ones.',
    image: VEGGIE_IMG,
    roblox_link: 'https://www.roblox.com/pl/games/79034509601820/Veggie-Heist',
    stack: ['Roblox', 'Luau', 'Game Design'],
  },
  {
    name: 'Yama Sushi',
    descritpion: 'Sushi restaurant site as a scroll-driven walk through a low-poly mountain shrine',
    long_description:
      'Scrolling moves the camera up a path in a Japanese mountain setting; the menu, delivery and visit details appear along the way, between torii gates and the shrine.',
    image: YAMA_IMG,
    hover_image: YAMA_HOVER_IMG,
    live_link: 'https://yama-sushit-template.pages.dev',
    stack: ['Next.js', 'React Three Fiber', 'Three.js', 'Scroll Animation'],
  },
  {
    name: 'Marram Records',
    descritpion: 'One-page site for a fictional vinyl label on the Polish Baltic coast',
    long_description:
      'Torn paper, collage and hand-cut edges: a template whose visual language is literal for a record label. Sections tear open as you scroll and the shelf of covers becomes a catalogue of square record sleeves.',
    image: MARRAM_IMG,
    live_link: 'https://marram-template.pages.dev',
    stack: ['Next.js', 'React', 'Scroll Animation', 'Tailwind'],
  },
  {
    name: 'Backlog.gg',
    descritpion: 'Filmweb-style service for games: track, rate and review your library',
    long_description:
      'Game tracker and library manager with user profiles, ratings and live online status over WebSockets.',
    github_link: 'https://github.com/Zwolak13/Backlog.gg',
    stack: ['Next.js', 'TypeScript', 'Django', 'Django Channels', 'shadcn/ui'],
  },
];

const oldProjects: ProjectsProps[] = [
  {
    name: 'CarBrowser',
    descritpion: 'Desktop app + REST API for browsing CEPiK vehicle registry data',
    github_link: 'https://github.com/mik0lajek/CarBrowser',
    stack: ['C#', '.NET 8', 'ASP.NET Core', 'WPF', 'REST API'],
  },
  {
    name: 'cosmic-flow',
    descritpion: 'Interactive Mars colonization landing page with animated Solar System navigation',
    github_link: 'https://github.com/Zwolak13/cosmic-flow',
    live_link: 'https://cosmic-flow.pages.dev',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'CSS'],
  },
  {
    name: 'ShopLifter',
    descritpion: 'Web application for managing shopping lists',
    image: SHOPLIFTER_IMG,
    github_link: 'https://github.com/Zwolak13/ShopLifter',
    stack: ['React', 'Tailwind', 'Java', 'Spring Boot', 'Gradle'],
  },
  {
    name: 'YAMSP',
    descritpion: 'Movie search app powered by TMDB API',
    image: YAMSP_IMG,
    github_link: 'https://github.com/Zwolak13/MovieSearch',
    stack: ['React', 'TypeScript', 'React Query', 'React Router', 'Vite'],
  },
  {
    name: 'Carlex',
    descritpion: 'Flexbox Froggy-inspired app for learning CSS flexbox interactively',
    image: CARLEX_IMG,
    github_link: 'https://github.com/Zwolak13/Carlex',
    stack: ['React', 'Tailwind', 'JavaScript', 'Vite'],
  },
  {
    name: 'MedievalHiccup',
    descritpion: 'Unity game inspired by Vampire Survivors',
    itchio_link: 'https://zwolak13.itch.io/medievalhiccup',
    stack: ['Unity', 'C#', 'Pixel Art', '2D'],
  },
];

export { currentProjects, oldProjects };
export type { ProjectsProps };
