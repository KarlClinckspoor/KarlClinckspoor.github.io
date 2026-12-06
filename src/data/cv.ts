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
  'Physical chemist (PhD) working with microfluidics, injectivity and CO₂ injection. I create laboratory procedures, software and hardware that turn data into answers and insights.';

export const experience: Entry[] = [
  {
    when: 'Feb 2023 – present',
    title: 'Technical Development Specialist',
    org: 'Brazilian Center for Research in Energy and Materials (CNPEM), Campinas',
    bullets: [
      'Technical Development Specialist since Sep 2026; Technological Development Analyst from Feb 2023 to Sep 2026.',
      'Sole developer of a PETROBRAS partnership project and co-developer of another, cutting man-hours and waste and raising data quality in core-flooding experiments through microfluidics.',
      'Designed, built, tested and validated two micro/mesofluidic core-flooding setups, and wrote standardized protocols from extensive testing. Delivered setups and protocols; patent under review.',
      'In-line droplet size distributions using microfluidics and microscopy with differential image analysis.',
      'Reproducible injectivity loss and recovery experiments using microfluidic chips and stabilizer-free crude oil emulsions.',
      'Core flooding and µCT data analysis.',
      'Arduino-based data acquisition for pressure and temperature sensors, and DAQ software for control and monitoring.',
      'Hardware design with Autodesk Inventor and 3D printing; flow simulation with Ansys Fluent.',
      'Frequentist and Bayesian statistics: design of experiments, bootstrapping, curve fitting, and linear and Monte Carlo error propagation.',
    ],
  },
  {
    when: 'Jun 2019 – Dec 2022',
    title: 'Researcher',
    org: 'LABORE/CEPETRO, Unicamp (via Funcamp)',
    bullets: [
      'Worked with polymers, gels, surfactants, oils, brines and drilling muds.',
      'Lead researcher on a Shell-funded project on biopolymers for enhanced oil recovery.',
      'Earlier, on a Petrobras-funded project: designed two triggerable fluids for lost-circulation remediation. Delivered two loss-prevention fluid formulations and tested six biopolymers for EOR.',
      'Implemented low-field NMR techniques for pore-size distributions and gelation-time monitoring, and novel rheological tests; standardized protocols.',
      'Wrote two in-house Python packages that analyse core flooding, tomography and rheology data. The larger one has several thousand lines and hundreds of unit tests.',
      'Automated repetitive analyses, raising throughput for one of them from 1 dataset in 2 days to 10+ per day.',
      'Literature review, papers, grant proposals and reviewing, presentations, internal tutorials, training and mentoring.',
    ],
  },
  {
    when: 'Mar 2017 – Dec 2018',
    title: 'Consultant',
    org: 'School of Medical Sciences (FCM), Unicamp',
    bullets: [
      'Developed rheology methods for biological samples (cystic fibrosis sputum), with scripts that automated the fitting of hundreds of measurements.',
    ],
  },
  {
    when: 'Aug – Sep 2017',
    title: 'Visiting PhD student',
    org: 'Interdisciplinary Nanoscience Center (iNANO), Aarhus University, Denmark',
    bullets: ['Time-resolved SAXS on the formation kinetics of wormlike micelles, with Prof. Jan Skov Pedersen.'],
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
    when: '2013 – 2015',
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
    when: '2009 – 2012',
    title: 'BSc in Chemistry',
    org: 'University of Campinas (Unicamp)',
  },
];

export const techniques: { group: string; items: string[] }[] = [
  { group: 'Reservoir & porous media', items: ['Two-phase core flooding', 'CO₂ injection', 'Microfluidic chips (injectivity, emulsion injection)', 'Medical X-ray CT at LABORE (density, Zeff, porosity, pore statistics)', 'µCT at CNPEM', 'Low-field NMR (pore size distributions, wettability)'] },
  { group: 'Soft matter & characterization', items: ['Rheology (steady and oscillatory)', 'Droplet sizing by microscopy and image analysis', 'SAXS, light scattering (DLS, SLS)', 'Isothermal titration calorimetry, DSC', 'NMR (high field), UV-Vis, NIR', 'Time-resolved fluorescence, X-ray diffraction', 'Densimetry'] },
  { group: 'Instrumentation & engineering', items: ['Arduino data acquisition (pressure, temperature)', 'DAQ control and monitoring software', 'CAD with Autodesk Inventor', '3D printing', 'CFD with Ansys Fluent'] },
  { group: 'Statistics & chemometrics', items: ['Frequentist and Bayesian analysis', 'Design of experiments', 'Bootstrapping, curve fitting', 'Linear and Monte Carlo error propagation', 'PCA, HCA, multivariate regression'] },
];

export const programming: { name: string; level: string; note?: string }[] = [
  { name: 'Python', level: 'Advanced', note: 'numpy, pandas, scipy, matplotlib, Jupyter; packaging and testing' },
  { name: 'C#', level: 'Personal projects', note: 'desktop and command-line tools (see projects)' },
  { name: 'Agentic coding', level: 'Daily use', note: 'building and maintaining software with Claude (Claude Code)' },
];

export const languages: { name: string; level: string }[] = [
  { name: 'Portuguese', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Spanish', level: 'Beginner' },
  { name: 'German', level: 'Beginner' },
  { name: 'Chinese', level: 'Beginner' },
];

export const profiles = [
  { label: 'ORCID', href: 'https://orcid.org/0000-0002-0916-2773' },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=fjQ_aXUAAAAJ' },
  { label: 'Scopus', href: 'https://www.scopus.com/authid/detail.uri?authorId=55220196200' },
  { label: 'Lattes', href: 'http://lattes.cnpq.br/6890909681073402' },
  { label: 'GitHub', href: 'https://github.com/KarlClinckspoor' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/8310295/k-cl' },
];
