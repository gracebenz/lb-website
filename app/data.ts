// Backup copy of the site's content.
//
// The Written Works and Visual Projects pages normally load from the database.
// If the database can't be reached, they show this list instead, so visitors never see an empty page.
// Copied from the live site on 26 December 2026 (project dates, Imposed Borders and the Euler title updated 27 December 2026), in the same order as the admin page.
// It does not update by itself: anything added through the admin page after that date isn't here.

export const canvaProjects = [
  {
    title: "Euler Trails & Circuits",
    subtitle: "A Discrete Math Textbook Chapter",
    author: "Lian Benz",
    venue: "Avenues: The World School",
    date: "November 2025",
    description:
      "An illustrated textbook chapter on when a graph has an Euler trail or circuit, from the Seven Bridges of Königsberg to practice problems set around New York City.",
    href: "https://www.canva.com/design/DAG4Tk74Skw/tmP7nu6uSwCTuSMtCbB9_Q/view",
  },
  {
    title: "Structure of Logical Statements",
    subtitle: "A Discrete Math Textbook Chapter",
    author: "Lian Benz",
    venue: "Avenues: The World School",
    date: "December 2025",
    description:
      "A textbook chapter on quantifiers, predicates, negation, and the converse, inverse and contrapositive, introduced through the puzzle of reading a school grading policy.",
    href: "https://www.canva.com/design/DAG7iVbL9m8/vY6BdlL-jt4F0ww_mSNQ5A/view",
  },
  {
    title: "Cryptography & Number Theory",
    subtitle: "A Discrete Math Textbook Chapter",
    author: "Lian Benz",
    venue: "Avenues: The World School",
    date: "March 2026",
    description:
      "A textbook chapter on how secret messages are encoded and broken, from the Caesar and Vigenère ciphers to the modular arithmetic and prime numbers behind RSA encryption.",
    href: "https://www.canva.com/design/DAHDkAQUmhI/gfUUdSbleSYWXsp8d4DRxA/view",
  },
];

export const works = [
  {
    title: "Ghost Daughters and Bar Girls",
    subtitle: "Negotiating Marginal Womanhood in Taiwan",
    author: "Lian Benz",
    venue: "The Schola",
    date: "September 2025",
    description:
      "An exploration of how Buddhist nuns and sex workers in Taiwan challenge prevailing definitions of Taiwanese womanhood by existing outside the expected familial and gendered life trajectory rooted in Confucian ideals.",
    href: "/ghost-daughters.pdf",
  },
  {
    title: "Universal Basic Income",
    subtitle: "How America Could Finally Become the True Land of Opportunity",
    author: "Lian Benz",
    venue: "Avenues: The World School",
    date: "January 2025",
    description:
      "An argument for UBI as a structural remedy to entrenched inequality in the United States, examining its economic viability and social implications.",
    href: "/ubi-america.pdf",
  },
  {
    title: "Pathways to Opportunity",
    subtitle: "A Moving to Opportunity Program for Harlem, NY",
    author: "Lian Benz, Zoe Tziavragos & Sophie Raglan",
    venue: "Data Science for Social Impact",
    date: "December 2024",
    description:
      "A policy proposal adapting the Moving to Opportunity framework to address concentrated poverty and limited mobility in Harlem, with concrete implementation recommendations.",
    href: "/moving-to-opportunity.pdf",
  },
  {
    title: "The Demographics Behind SAT Performance",
    subtitle: "An Analysis of New York City Public Schools",
    author: "Lian Benz & Zoe Tziavragos",
    venue: "Data Science for Social Impact",
    date: "May 2025",
    description:
      "A data-driven investigation into the socioeconomic and demographic factors that drive SAT score disparities across New York City public schools.",
    href: "/sat-demographics.pdf",
  },
  {
    title: "Imposed Borders and Their Consequences",
    subtitle: "A Comparative Analysis of the Radcliffe Line and the 38th Parallel",
    author: "Lian Benz & Achilleas Kambouroglou",
    venue: "Avenues: The World School",
    date: "May 2026",
    description:
      "A comparison of two hastily drawn borders, the partition of India and Pakistan and the division of Korea, tracing their human and economic toll and the unexpected rise of the Korean DMZ as a wildlife refuge.",
    href: "/imposed-borders.pdf",
  },
];
