// CV content. Entries with `todo: true` are placeholders and show up highlighted on the page
// until they are replaced with real details.

export type Entry = {
  when: string;
  title: string;
  org: string;
  bullets?: string[];
  links?: { label: string; href: string }[];
  todo?: boolean;
};

export const headline =
  'Physical chemist (PhD) working on colloids, polymers and interfaces, and on the software that turns lab data into answers.';

export const experience: Entry[] = [
  {
    when: '20XX – present',
    title: 'Current position (to be filled in)',
    org: 'Organisation',
    todo: true,
    bullets: ['Placeholder: send me your current role and it goes here.'],
  },
  {
    when: 'Jun 2019 – 20XX',
    title: 'Researcher',
    org: 'LABORE, oil reservoir research group',
    bullets: [
      'Lead researcher on a Shell-funded project on biopolymers for enhanced oil recovery.',
      'Earlier, on a Petrobras-funded project: designed two triggerable fluids for lost-circulation remediation.',
      'Wrote two in-house Python packages that analyse core flooding, tomography and rheology data. The larger one has several thousand lines and hundreds of unit tests.',
      'Automated repetitive analyses, raising throughput for one of them from 1 dataset in 2 days to 10+ per day.',
      'Literature review, papers, grant proposals and reviewing, presentations, internal tutorials, training and mentoring.',
    ],
  },
];

export const education: Entry[] = [
  {
    when: '2015 – 2019',
    title: 'PhD in Sciences (Physical Chemistry)',
    org: 'Institute of Chemistry, University of Campinas (Unicamp)',
    bullets: [
      'Advisor: Prof. Edvaldo Sabadini. Funded by CNPq.',
      'How the solvent controls wormlike micelles: CTAB/NaSal in water mixed with glycerol, sucrose, DMSO, 1,3-butanediol and urea, studied by rheology, calorimetry, SAXS and fluorescence.',
      'Side projects: sputum rheology for a cystic fibrosis clinical study, and porting a SAXS wormlike-micelle model from Fortran to Python.',
    ],
    links: [
      { label: 'Thesis (PT, PDF)', href: '/assets/pdfs/Clinckspoor_KJ_doutorado.pdf' },
      { label: 'Main paper', href: 'https://doi.org/10.1016/j.jcis.2018.01.024' },
    ],
  },
  {
    when: '– 2015',
    title: 'MSc in Chemistry (Physical Chemistry)',
    org: 'Institute of Chemistry, University of Campinas (Unicamp)',
    bullets: [
      'Advisor: Prof. Edvaldo Sabadini.',
      'pH-responsive wormlike micelles of CTAB with cinnamate-derived cosolutes, studied by rheology and isothermal titration calorimetry.',
    ],
    links: [
      { label: 'Dissertation (PT, PDF)', href: '/assets/pdfs/Clinckspoor_KJ_mestrado.pdf' },
      { label: 'Main paper', href: 'https://doi.org/10.1007/s00396-015-3672-y' },
    ],
  },
  {
    when: '20XX – 20XX',
    title: 'Undergraduate degree (to be confirmed)',
    org: 'Institution',
    todo: true,
  },
];

export const techniques: { group: string; items: string[] }[] = [
  { group: 'Reservoir & porous media', items: ['Two-phase core flooding', 'Medical X-ray tomography (density, Zeff, porosity, pore statistics)', 'Low-field NMR (pore size distributions, wettability)'] },
  { group: 'Soft matter', items: ['Rheology (steady and oscillatory)', 'SAXS', 'Light scattering (DLS, SLS)', 'Isothermal titration calorimetry', 'DSC', 'Densimetry'] },
  { group: 'Spectroscopy & other', items: ['High-field NMR', 'UV-Vis, NIR', 'Time-resolved fluorescence', 'X-ray diffraction'] },
  { group: 'Data & chemometrics', items: ['Design of experiments', 'PCA, HCA', 'Multivariate regression'] },
];

export const programming: { name: string; level: string; note?: string }[] = [
  { name: 'Python', level: 'Advanced', note: 'numpy, pandas, scipy, matplotlib, Jupyter; packaging and testing' },
  { name: 'C# / .NET', level: 'Intermediate', note: 'Avalonia desktop apps (Underworld and Ultima IX editors)' },
  { name: 'C & x86 assembly', level: 'Intermediate', note: 'byte-exact DOS game decompilation' },
  { name: 'TypeScript / JavaScript', level: 'Intermediate', note: 'static client-side web apps' },
  { name: 'MATLAB', level: 'Intermediate' },
  { name: 'LaTeX', level: 'Advanced' },
  { name: 'git / GitHub', level: 'Daily use' },
];

export const languages: { name: string; level: string }[] = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Spanish', level: 'Intermediate' },
  { name: 'German', level: 'Beginner' },
  { name: 'Mandarin Chinese', level: 'Learning' },
];

export const profiles = [
  { label: 'ORCID', href: 'https://orcid.org/0000-0002-0916-2773' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=fjQ_aXUAAAAJ' },
  { label: 'Scopus', href: 'https://www.scopus.com/authid/detail.uri?authorId=55220196200' },
  { label: 'Lattes', href: 'http://lattes.cnpq.br/6890909681073402' },
  { label: 'GitHub', href: 'https://github.com/KarlClinckspoor' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/8310295/k-cl' },
];
