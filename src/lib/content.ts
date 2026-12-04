/**
 * Données non traduisibles : liens, visuels, et tout ce qui ne change pas
 * d'une langue à l'autre. Les textes vivent dans `i18n.ts`.
 */

export const SECTION_COUNT = 4;

export const CONTACT_EMAIL = 'antonino.lobianco@outlook.com';

/**
 * À COMPLÉTER : numéro affiché sur la page Contact, au format
 * international, par exemple "+32 470 00 00 00". Tant qu'il est vide,
 * la ligne n'apparaît pas.
 */
export const CONTACT_PHONE: string = '+32 487 30 18 90';

export const SOCIALS = {
  github: 'https://github.com/lbantonino',
  linkedin: 'https://www.linkedin.com/in/antoninolobianco/',
} as const;

/**
 * Portrait affiché sous le nom de la section, un par section, dans
 * l'ordre du défilement : accueil, projets, à propos, contact.
 *
 * Ce sont des versions normalisées des `3D-*.png` d'origine, qui sont
 * restés dans `public/`. Les originaux n'ont pas le même cadrage entre
 * eux : trois ont 20 % de vide à gauche, le quatrième aucun. Les têtes
 * auraient donc changé de taille et de position d'une page à l'autre.
 * Ces copies sont recadrées sur la silhouette et remises au même format.
 */
export const SECTION_AVATARS = [
  '/avatar/home.png',
  '/avatar/projects.png',
  '/avatar/aboutme.png',
  '/avatar/contact.png',
] as const;

/** Familles de projets : sert aux libellés de catégorie. */
export type Category = 'web' | 'app' | 'automation';

export type ProjectMeta = {
  title: string;
  /** Lien du projet. Vide : la carte n'est pas cliquable. */
  href: string;
  /** Visuel de la carte. Vide : la carte affiche un cadre nu. */
  img: string;
  /**
   * Visuel propre au téléphone et à la tablette (sous 1200px de large, là
   * où les cartes passent en 16:9) : 1672 × 941 px. Absent, `img` sert
   * partout.
   */
  imgMobile?: string;
  /**
   * Code de la page du projet quand elle est protégée : affiché sous la
   * description, pour que les visiteurs puissent y entrer.
   */
  accessCode?: string;
  /**
   * Compte de démonstration partagé, affiché sous la description : les
   * visiteurs entrent dans l'app sans s'inscrire. Le compte est protégé
   * côté app (mot de passe figé, données remises à zéro chaque nuit).
   */
  demo?: { email: string; password: string };
  /**
   * Projet développé par Synode Agency : affiche la ligne de crédit
   * (`work.synodeCredit`, « Developed by Synode Agency ») sous la description.
   */
  synode?: boolean;
  stack: string[];
  category: Category;
  /** Année de livraison. Laissée vide, elle n'est pas affichée. */
  /**
   * Projet phare : sa carte occupe seule une colonne, sur toute la hauteur,
   * avec un visuel en portrait (1200 × 1600 px, format 3:4). Sans ce
   * drapeau, les projets s'empilent par deux dans une colonne, avec un
   * visuel en paysage (1672 × 941 px).
   */
  portrait?: boolean;
};

/**
 * Ordre de référence des projets : les textes traduits suivent le même.
 * Les projets phares (`portrait`) viennent en premier ; les suivants
 * s'empilent par deux, le premier de chaque paire au-dessus.
 *
 * À COMPLÉTER :
 *  - les `stack` des deux sites clients ne contiennent que ce qui est
 *    observable depuis le site publié.
 */
export const PROJECT_META: ProjectMeta[] = [
  {
    title: 'Coory',
    href: 'https://coory-beta.vercel.app/',
    // Le même accès est affiché sur la page Coory du site de Synode : s'il
    // change, le changer aux deux endroits.
    demo: { email: 'demo@synode-agency.com', password: 'demo-synode' },
    img: '/projects/coory.png',
    imgMobile: '/projects/coory-mobile.png',
    synode: true,
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Claude'],
    portrait: true,
    category: 'app',
  },
  {
    title: 'Synode Agency',
    href: 'https://synode-agency.com/',
    // Montage du site du 04/12/2026 (accueil, services, Nexus, Coory) :
    // carré (la zone d'image des cartes portrait est presque carrée) et
    // 16:9 recadré sur l'accueil. Nouveau nom de fichier à chaque
    // changement d'image, sinon l'ancienne reste en cache.
    img: '/projects/synode-agency-v2.png',
    imgMobile: '/projects/synode-agency-v2-mobile.png',
    synode: true,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    portrait: true,
    category: 'web',
  },
  {
    title: 'BEHYBRID Run Club',
    href: 'https://behybridrunclub.com/',
    img: '/projects/behybrid.png',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    category: 'web',
  },
  {
    title: 'Escale IA',
    // Adresse provisoire : elle changera en mars 2027.
    href: 'https://lisbonia.vercel.app/',
    // Visuel en portrait : la carte en montre la bande du milieu (ordinateur
    // et téléphone), comme elle le faisait déjà sur téléphone.
    img: '/projects/escale-ia.png',
    accessCode: 'Antonino12345',
    stack: ['TypeScript', 'Node.js', 'GitHub Actions', 'Telegram'],
    category: 'automation',
  },
  {
    title: 'Group Cleaning & Services',
    href: 'https://www.groupservices.be/',
    img: '/projects/groupservices.png',
    stack: ['WordPress'],
    category: 'web',
  },
  {
    title: 'Baert Antiquités',
    href: 'https://www.baert-antiquites.be/',
    img: '/projects/baert-antiquites.png',
    stack: ['WordPress'],
    category: 'web',
  },
  {
    title: 'Inbox Triage',
    // Démonstration interactive hébergée par le portfolio lui-même.
    href: '/triage',
    img: '/projects/automate.png',
    stack: ['Next.js', 'TypeScript', 'Gemini'],
    category: 'automation',
  },
  {
    title: 'BeMovies',
    href: 'https://lbantonino.github.io/BeMovies/',
    img: '/projects/bemovies.png',
    stack: ['TMDB', 'JS', 'SwiperJS'],
    category: 'app',
  },
];
