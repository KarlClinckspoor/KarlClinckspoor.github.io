export type Repo = {
  name: string;
  description: string;
  language?: string;
  live?: string;
  archived?: boolean;
};

export type Theme = {
  id: string;
  title: string;
  blurb: string;
  repos: Repo[];
};

const gh = 'https://github.com/KarlClinckspoor/';
export const repoUrl = (name: string) => gh + name;

// Public repositories only, grouped by theme.
export const themes: Theme[] = [
  {
    id: 'science',
    title: 'Science & data analysis',
    blurb: 'Tools and material from my research: rheology, theses and teaching.',
    repos: [
      { name: 'Rheology', language: 'Jupyter', description: 'Batch treatment and fitting of rheological data. It processed the 500+ sputum measurements in the cystic fibrosis study.' },
      { name: 'CursoPython', language: 'Jupyter', description: 'Introductory Python course for scientists, focused on data treatment (in Portuguese).' },
      { name: 'Tese', language: 'Jupyter', description: 'LaTeX source and notebooks of my PhD thesis (in Portuguese). Ask before reusing text, figures or data.' },
      { name: 'EvolutionThesis', language: 'Python', live: '/thesis-film/', description: 'Turns the git history of my thesis into a film: page grids, statistics and word clouds for every commit.' },
    ],
  },
  {
    id: 'decomp',
    title: 'Ultima decompilations & native ports',
    blurb: 'Rebuilding classic Ultima games from source, byte for byte against the GOG releases, plus a shared runtime for native ports.',
    repos: [
      { name: 'u0-decompiled', language: 'Python', description: 'Work towards a byte-exact source for the DOS port of Akalabeth: World of Doom.' },
      { name: 'u1-decompiled', language: 'Assembly', description: 'Ultima I: The First Age of Darkness (PC, 1986/87), rebuilt with the original tools into identical executables.' },
      { name: 'u2-decompiled', language: 'Assembly', description: 'Ultima II: The Revenge of the Enchantress (PC), rebuilt byte for byte.' },
      { name: 'u3-decompiled', language: 'Assembly', description: 'Ultima III: Exodus (PC), rebuilt byte for byte.' },
      { name: 'u6se-decompiled', language: 'C', description: 'Worlds of Ultima: The Savage Empire. C and assembly that rebuild the original executables exactly.' },
      { name: 'u6md-decompiled', language: 'C', description: 'Worlds of Ultima: Martian Dreams, including GAME.EXE and its 17 VROOMM overlays, rebuilt byte for byte.' },
      { name: 'u6-runtime', language: 'C', description: 'Shared runtime for native ports of the Ultima VI engine games (Ultima VI, Savage Empire, Martian Dreams).' },
    ],
  },
  {
    id: 'underworld',
    title: 'Ultima Underworld tools',
    blurb: 'Editors, utilities and experiments for Ultima Underworld I & II.',
    repos: [
      { name: 'UltimaUnderworldEditorAvalonia', language: 'C#', description: 'Cross-platform level editor for Ultima Underworld I and II: 3D view of every level, plus tiles, objects, traps, conversations and strings.' },
      { name: 'UltimaUnderworldsModManager', language: 'C#', description: 'Desktop and command-line installer for mods exported from the Underworld editor.' },
      { name: 'UltimaUnderworldsSimulator', language: 'TypeScript', live: 'https://karlclinckspoor.github.io/UltimaUnderworldsSimulator/uw1/', description: 'Exact odds for character creation and skill checks, and a combat simulator against any of the game’s 657 monsters.' },
      { name: 'UltimaUnderworldSaveFixer', language: 'TypeScript', live: 'https://karlclinckspoor.github.io/UltimaUnderworldSaveFixer/', description: 'In-browser repair of UW1 saves that crash on the map or report “Problems in object list”.' },
      { name: 'UUWCheats', language: 'Python', description: 'Small patches that tweak or bypass mechanics in Ultima Underworld II (GOG).' },
      { name: 'UWAudioCompanion', language: 'C#', description: 'Prototype that plays a custom soundtrack driven by a modified UW engine.' },
      { name: 'UnderworldRandomizer', language: 'C#', archived: true, description: 'Randomises object positions in Ultima Underworld for a fresh playthrough.' },
    ],
  },
  {
    id: 'ultima-web',
    title: 'Ultima maps, history & lore',
    blurb: 'Reference sites and datasets about the series as a whole.',
    repos: [
      { name: 'UltimaCartographer', language: 'JavaScript', live: 'https://karlclinckspoor.github.io/UltimaCartographer/', description: 'Interactive maps of every Ultima from Akalabeth to Ultima IX, built from the games’ own data.' },
      { name: 'UltimaSeriesTimeline', language: 'JavaScript', live: 'https://karlclinckspoor.github.io/UltimaSeriesTimeline/', description: 'Every release of the single-player Ultima games: originals, ports, Japanese editions, fan projects and decompilations.' },
      { name: 'UltimaIXEditorAvalonia', language: 'C#', description: 'Map editor for Ultima IX: Ascension that reads and writes the game’s own files.' },
      { name: 'UltimaLoreMindMap', language: 'Python', description: 'Game texts processed into wikilinked notes, ready to browse in Obsidian.' },
    ],
  },
  {
    id: 'chinese',
    title: 'Learning Chinese',
    blurb: 'Material I build for my own Mandarin study and share freely.',
    repos: [
      { name: 'bilingual-zh-en-book', language: 'Python', description: 'Graded Chinese–English facing-page readers (HSK 3.0) and the tool that builds them.' },
      { name: 'copybook', language: 'Python', description: 'Printable calligraphy practice sheets and copybooks typeset with XeLaTeX, with a desktop app.' },
    ],
  },
];
