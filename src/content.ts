// All text on the site lives here. Edit this file, push, and the site updates.
import type { ImageMetadata } from 'astro'
import calchead from './assets/calchead.webp'
import wizardblock from './assets/wizardblock.webp'
import wool from './assets/wool.webp'
import wendy from './assets/wendy.jpg'

export const contact = {
  email: 'mail@elias-steffen.de',
  linkedin: 'https://www.linkedin.com/in/eliassteffen',
  github: 'https://github.com/EliasSteffen',
  cv: 'CV_Elias-Steffen.pdf',
}

export const intro = 'Computer scientist (M.Sc.) in Münster. I test whether AI and software can be trusted.'

/** The short list on the first screen. Change the last line once a job is found. */
export const highlights = ['Security testing at Volkswagen Infotainment', 'Three apps in the App Store', 'Available now']

/** The four layers of the phone, top to bottom. `did` is the result on the start page, `line` the subtitle on the career page. `at` is where the label sits on the last frame, in percent. */
export const layers = [
  { name: 'Apps', path: 'apps/', line: 'What people see and touch.', did: 'Wrote all the code for three apps that are in the App Store.', at: [77.3, 36.9] },
  { name: 'AI testing', path: 'career/#ai-testing', line: 'Whether the answers can be trusted.', did: 'Replaced manual spot checks of an LLM product with automated scoring at Web Computing.', at: [75.7, 52.8] },
  { name: 'Security', path: 'career/#security', line: 'Weak spots, found before someone else finds them.', did: 'Built a tool that finds weak encryption in vehicle traffic at Volkswagen Infotainment.', at: [74.3, 67.4] },
  { name: 'Systems', path: 'career/#systems', line: 'Machines that run without anyone having to think about them.', did: 'Moved a firm’s laptops to one managed standard and automated a university Linux lab.', at: [72.9, 80.9] },
]

export interface Project {
  name: string
  kind: string
  what: string
  how: string
  tech: string
  image: ImageMetadata
  alt: string
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'Calchead',
    kind: 'Web and iPhone app',
    what: 'A daily trainer for mental maths, built for case interviews.',
    how: 'It adapts to your level and tells you which kind of mistake you keep making. Web and iPhone run on the same code, and it works offline.',
    tech: 'TypeScript, Capacitor, Supabase, passkeys',
    image: calchead,
    alt: 'iPhone with the Calchead home screen: today’s exercise, streak and categories',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/app/id6829427727' },
      { label: 'Code on GitHub', href: 'https://github.com/EliasSteffen/Mental-Math' },
    ],
  },
  {
    name: 'WizardBlock',
    kind: 'iPhone app',
    what: 'The scorepad for the card game Wizard, without the paper.',
    how: 'It does the scoring and keeps every round honest. Several iPhones can join the same game over the local network.',
    tech: 'Swift, SwiftUI',
    image: wizardblock,
    alt: 'iPhone with the WizardBlock scoreboard: four players and their points',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/app/id6761933762' },
      { label: 'Code on GitHub', href: 'https://github.com/EliasSteffen/Wizard-Block-Of-Truth' },
    ],
  },
  {
    name: 'Wool',
    kind: 'Game for iPhone and browser',
    what: 'A platform game in a world made of yarn, patches and pins.',
    how: 'You swing through it on a woollen grappling hook. I wrote all of the code; a design student made the art.',
    tech: 'Godot, GDScript',
    image: wool,
    alt: 'iPhone held sideways with a level of Wool on a corkboard',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/app/id6758386581' },
      { label: 'Play in browser', href: 'https://eliassteffen.github.io/Wool/' },
      { label: 'Code on GitHub', href: 'https://github.com/EliasSteffen/Wool' },
    ],
  },
  {
    name: 'Wendy Water Wonders',
    kind: 'Hackathon project',
    what: 'An early warning for wells that turn salty or unsafe.',
    how: 'Five of us built the prototype in two days at the BCG Platinion Hackathon 2026, for a Welthungerhilfe case. I worked on the sensors and the software.',
    tech: 'Raspberry Pi, Azure',
    image: wendy,
    alt: 'Interactive model of the station with live salt, turbidity and pH readings',
    links: [{ label: 'Code on GitHub', href: 'https://github.com/EliasSteffen/Wendy-Water-Wonders' }],
  },
]

export interface Job {
  layer: 'ai-testing' | 'security' | 'systems' | 'other'
  role: string
  place: string
  years: string
  text: string
  tools?: string
}

export const career: Job[] = [
  {
    layer: 'ai-testing',
    role: 'Working student AI engineer and master’s thesis',
    place: 'Web Computing',
    years: '2025 to 2026',
    text: 'The quality of an LLM product was checked by hand, one sample at a time. I built automated scoring that can be repeated, with a second model as the judge. That became my master’s thesis.',
    tools: 'Python, Ragas, DeepEval, Hugging Face Transformers',
  },
  {
    layer: 'security',
    role: 'Security testing internship and bachelor’s thesis',
    place: 'Volkswagen Infotainment',
    years: '2024',
    text: 'I built a tool that finds weak encryption in the network traffic of vehicles, a check the security team used to do by hand. The thesis was graded 1.0, the best mark.',
    tools: 'Python, TLS, CAN, Automotive Ethernet, TCP/IP',
  },
  {
    layer: 'systems',
    role: 'IT consultant, freelance',
    place: 'Dr. Steffen & Partner',
    years: 'Since 2025',
    text: 'I worked out the requirements with the partners, then moved the firm’s laptops from individual setups to one centrally managed standard.',
    tools: 'Microsoft Intune, Windows 11 Business',
  },
  {
    layer: 'systems',
    role: 'Research assistant, operating systems lab',
    place: 'FH Münster',
    years: '2023 to 2025',
    text: 'I ran the lab’s Linux machines, automated their setup with Ansible and Docker, and helped students when something broke.',
    tools: 'Linux, Ansible, Docker, PAM, shell scripting, C',
  },
  {
    layer: 'other',
    role: 'Event organiser, volunteer',
    place: 'TriFinish',
    years: 'Since 2026',
    text: 'Two of us organise an open-water ultra swim for about 250 people. I also run its websites.',
  },
  {
    layer: 'other',
    role: 'Sailing instructor',
    place: 'Yachtschule Overschmidt',
    years: '2019 to 2020',
    text: 'I taught children and adults to sail, and was responsible for their safety on the water.',
  },
]

export const facts: { term: string; items: string[] }[] = [
  {
    term: 'Degrees',
    items: ['M.Sc. Computer Science, FH Münster, 2026', 'B.Sc. Computer Science, FH Münster, 2024, grade 1.7'],
  },
  { term: 'Languages', items: ['German, native', 'English, fluent'] },
  { term: 'Licences', items: ['SBF See and Binnen', 'SRC and UBI marine radio'] },
  { term: 'Off work', items: ['Triathlon, tennis, sailing, travelling'] },
]
