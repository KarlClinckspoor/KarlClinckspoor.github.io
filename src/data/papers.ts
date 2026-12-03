export type Paper = {
  year: number;
  title: string;
  venue: string;
  kind: 'article' | 'chapter';
  url: string;
  data?: string;
  topic: 'Electrochemical sensors' | 'Enhanced oil recovery & reservoirs' | 'Wormlike micelles & surfactants' | 'Biomedical' | 'Surfaces';
  summary: string;
};

// Newest first. Add new papers to the top of the list.
export const papers: Paper[] = [
  {
    year: 2026,
    title: 'Switchable Electrode-Enabled High-Density Two-Dimensional Chips: A Simple, Generalizable Approach to Yield High-Throughput Electrochemical Analyses',
    venue: 'ACS Sensors',
    kind: 'article',
    url: 'https://doi.org/10.1021/acssensors.5c03049',
    topic: 'Electrochemical sensors',
    summary:
      'Dense two-dimensional chips with switchable electrodes, which let many electrochemical measurements run on a single chip. A simple design that generalises to other high-throughput analyses.',
  },
  {
    year: 2023,
    title: 'Influence of isopropanol on the rheological behavior of wormlike micelles',
    venue: 'Tenside Surfactants Detergents',
    kind: 'article',
    url: 'https://doi.org/10.1515/tsd-2023-2501',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'How adding isopropanol changes the rheology of wormlike micelles, continuing the solvent-effects theme of my PhD. Written with Rami Abdel-Rahem and Heinz Hoffmann.',
  },
  {
    year: 2022,
    title: 'Mechanical Degradation of Biopolymers for Enhanced Oil Recovery Applications',
    venue: 'SPE Journal',
    kind: 'article',
    url: 'https://doi.org/10.2118/209579-PA',
    topic: 'Enhanced oil recovery & reservoirs',
    summary:
      'How biopolymers for polymer flooding degrade mechanically, in bulk and while flowing through porous rock, where the chains are confined in how they can stretch.',
  },
  {
    year: 2021,
    title: 'Optimization of an in-situ polymerized and crosslinked hydrogel formulation for lost circulation control',
    venue: 'Journal of Petroleum Science and Engineering',
    kind: 'article',
    url: 'https://doi.org/10.1016/j.petrol.2021.109687',
    data: 'https://data.mendeley.com/datasets/mrrr7rk5pr/1',
    topic: 'Enhanced oil recovery & reservoirs',
    summary:
      'A design-of-experiments study of a hydrogel that gels inside the well to seal fractures (lost circulation). Gelation was followed by low-field NMR, with automated acquisition and analysis of about 4,000 data files. I designed the study, wrote the analysis and the paper, and published the data and notebook.',
  },
  {
    year: 2021,
    title: 'Urea induces (unexpected) formation of lamellar gel-phase in low concentration of cationic surfactants',
    venue: 'Journal of Colloid and Interface Science',
    kind: 'article',
    url: 'https://doi.org/10.1016/j.jcis.2021.09.018',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'Adding urea to dilute cationic surfactant solutions unexpectedly gives a lamellar gel phase instead of a simple micellar solution. This is the last part of my PhD work, completed with a later master’s student.',
  },
  {
    year: 2021,
    title: 'Bulk rheology characterization of biopolymer solutions and discussions of their potential for enhanced oil recovery applications',
    venue: 'CT&F – Ciencia, Tecnología y Futuro',
    kind: 'article',
    url: 'https://doi.org/10.29047/01225383.367',
    topic: 'Enhanced oil recovery & reservoirs',
    summary:
      'Bulk rheology (viscosity and viscoelasticity) of biopolymer solutions, and a discussion of how well suited they are to enhanced oil recovery. My first journal paper from LABORE.',
  },
  {
    year: 2020,
    title: 'Safety, Tolerability and Effects of Sodium Bicarbonate Inhalation in Cystic Fibrosis',
    venue: 'Clinical Drug Investigation',
    kind: 'article',
    url: 'https://doi.org/10.1007/s40261-019-00861-x',
    topic: 'Biomedical',
    summary:
      'A clinical study of inhaled sodium bicarbonate in cystic fibrosis patients, who tolerated it well and reported a better quality of life. I ran the sputum rheology (500+ experiments) and wrote the Python pipeline that fitted all of them.',
  },
  {
    year: 2019,
    title: 'A new interpretation of the mechanism of wormlike micelle formation involving a cationic surfactant and salicylate',
    venue: 'Journal of Colloid and Interface Science',
    kind: 'article',
    url: 'https://doi.org/10.1016/j.jcis.2019.05.025',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'Revisits how CTAB/salicylate wormlike micelles form, combining isothermal titration calorimetry with spectroscopy. My part was the initial data and preliminary experiments.',
  },
  {
    year: 2018,
    title: 'Rheological and calorimetric study of alkyltrimethylammonium bromide–sodium salicylate wormlike micelles in aqueous binary systems',
    venue: 'Journal of Colloid and Interface Science',
    kind: 'article',
    url: 'https://doi.org/10.1016/j.jcis.2018.01.024',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'The core of my PhD: keeping the micelles fixed and changing the solvent (glycerol, sucrose, DMSO, 1,3-butanediol, urea). Solvent cohesivity (the Gordon parameter), refractive index and dielectric constant together explain the changes in micelle behaviour.',
  },
  {
    year: 2016,
    title: 'The thermal signature of wormlike micelles',
    venue: 'Journal of Chemical Thermodynamics',
    kind: 'article',
    url: 'https://doi.org/10.1016/j.jct.2015.10.021',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'Brings together years of isothermal titration calorimetry on wormlike micelles from our group and proposes a consistent reading of their calorimetric profiles.',
  },
  {
    year: 2015,
    title: 'A Rehage–Hoffmann rheological approach to worm-like micelles of C16TAB and ortho-hydroxycinnamate',
    venue: 'Colloid and Polymer Science',
    kind: 'article',
    url: 'https://doi.org/10.1007/s00396-015-3672-y',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'The main paper from my master’s: pH-responsive wormlike micelles made from CTAB and ortho-hydroxycinnamate, characterised by rheology.',
  },
  {
    year: 2012,
    title: 'Triboelectricity: Macroscopic Charge Patterns Formed by Self-Arraying Ions on Polymer Surfaces',
    venue: 'Langmuir',
    kind: 'article',
    url: 'https://doi.org/10.1021/la301228j',
    topic: 'Surfaces',
    summary:
      'Charge patterns formed on polymer surfaces by contact electrification. Undergraduate work: I ran many of the experiments and made most of the figures.',
  },
  {
    year: 2017,
    title: 'New Insights into the Formation of Wormlike Micelles: Kinetics and Thermodynamics',
    venue: 'Book chapter in “Wormlike Micelles: Advances in Systems, Characterisation and Applications” (RSC)',
    kind: 'chapter',
    url: 'https://books.google.com/books?id=L3UoDwAAQBAJ',
    topic: 'Wormlike micelles & surfactants',
    summary:
      'An invited review chapter with my advisor. I did the literature review, figures and revision.',
  },
];
