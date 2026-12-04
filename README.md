# Portfolio · Antonino Lo Bianco

> Digital Specialist Solutions. Développement web et logiciel, automatisation par l'IA, identité visuelle. Bruxelles.

Site en ligne : [www.lbantonino.com](https://www.lbantonino.com)

![Aperçu du portfolio](src/app/opengraph-image.png)

## Sommaire

- [Présentation](#présentation)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Architecture et choix techniques](#architecture-et-choix-techniques)
- [Structure du projet](#structure-du-projet)
- [Installation](#installation)
- [Déploiement](#déploiement)

## Présentation

Ce dépôt contient le code du portfolio personnel d'Antonino Lo Bianco, spécialiste des solutions numériques (développement web et logiciel, IA et automatisation, design) basé à Bruxelles. Design et développement : Antonino Lo Bianco.

Le site tient sur une seule page, en anglais et en français. Il se compose de quatre sections qui défilent l'une après l'autre : accueil, projets, à propos et contact.

Il héberge aussi une démonstration d'automatisation, **Inbox Triage**, que le visiteur utilise lui-même : il écrit un message, le site le classe avec l'API Gemini, décide de l'action à mener et propose une réponse.

Le projet n'a aucune dépendance en dehors de Next.js et React. Les appels à Gemini et à Web3Forms passent par `fetch`, sans bibliothèque cliente.

## Fonctionnalités

### Navigation par sections

- Sur ordinateur (plus de 900 px de large), un geste de molette ou de pavé tactile amène sur la section suivante ou précédente, jamais entre deux. Le code cumule le défilement, ignore la traîne d'inertie des pavés tactiles et impose un court temps mort entre deux sauts.
- Une section plus haute que l'écran garde la molette pour elle jusqu'à ce que l'on atteigne son bord.
- Les flèches du clavier (gauche, droite, haut, bas) font passer d'une section à l'autre, sauf pendant la saisie dans un champ.
- Une navigation latérale à icônes signale la section active et donne accès à GitHub et LinkedIn.
- Un en-tête fixe affiche le portrait et le nom de la section courante.
- Sous 900 px, les sections s'empilent et défilent normalement, sans aimantation.

### Accueil

- Titres tapés à la machine à écrire, qui se succèdent en boucle. Le titre complet reste lisible par les lecteurs d'écran.
- Deux boutons : l'un mène aux projets, l'autre au formulaire de contact.
- Trois cartes présentent les métiers : développement logiciel, IA et automatisation, marque et communication visuelle.

### Projets

- Bande horizontale de cartes. Un projet phare occupe seul une colonne : son image prend 60 % de la carte, à peu près un carré, et la même taille pour tous les projets phares ; le texte se range dessous. Les autres s'empilent par deux, avec un visuel en paysage. Un projet resté seul prend la colonne entière.
- Flèches précédent et suivant, désactivées au bout de la bande et masquées quand rien ne dépasse. La molette verticale garde son rôle : changer de section.
- Sous 1200 px, les cartes s'empilent au format 16:9. Un projet peut alors afficher un visuel dédié au téléphone et à la tablette.
- Une carte peut afficher un code d'accès ou un compte de démonstration, pour les projets protégés.
- Les projets hébergés ailleurs s'ouvrent dans un nouvel onglet. La démonstration interne reste dans l'onglet courant.
- Si un visuel manque, la carte affiche un cadre vide plutôt qu'une image cassée.

### À propos

- Texte de présentation dont les termes métier s'allument l'un après l'autre.
- Constellation des outils utilisés : seize logos reliés entre eux et regroupés en trois familles (Développer, Automatiser, Design).
- Quand le texte déborde de sa colonne, plus souvent en français, le bas s'estompe pour indiquer qu'il défile.

### Contact

- Formulaire en trois champs (nom, e-mail, message), envoyé depuis le navigateur à Web3Forms, qui transmet le message par e-mail. L'adresse du visiteur est indiquée comme adresse de réponse.
- Champ piège invisible contre les robots : s'il est rempli, le formulaire affiche un succès sans rien envoyer.
- Messages d'état pendant l'envoi, après le succès et en cas d'échec. En cas d'échec, le message invite à écrire directement à l'adresse affichée.
- Liens directs vers l'e-mail et le téléphone. La ligne du téléphone n'apparaît que si un numéro est renseigné.
- Sous les coordonnées : le crédit « Developed by Synode Agency », avec un lien vers [synode-agency.com](https://synode-agency.com/), et le lien vers la page `/legal`.

### Bilingue anglais et français

- Bascule EN / FR toujours visible.
- À la première visite, la langue suit celle du navigateur : français si elle commence par `fr`, anglais sinon. Le choix du visiteur est ensuite mémorisé dans le `localStorage`.
- L'attribut `lang` de la page suit la langue affichée, pour les lecteurs d'écran, la césure et les moteurs de recherche.

### Démonstration Inbox Triage (`/triage`)

Une page autonome montre une automatisation concrète : le tri des demandes qui arrivent par un formulaire de contact.

1. Le visiteur écrit un message (10 à 2 000 caractères) ou choisit l'un des trois exemples proposés : un prospect, une question technique, un indésirable.
2. La page l'envoie à la route `POST /api/triage`.
3. Le serveur interroge un modèle Gemini, qui renvoie un objet JSON.
4. La page affiche la catégorie (prospect, question, collaboration, indésirable, autre), l'urgence, un indice de confiance, un résumé en une ligne, l'action à mener et une réponse prête à envoyer, rédigée dans la langue du message. Un bouton copie la réponse.
5. Une mention indique qui a produit le résultat : le modèle, ou le classement de secours.

Si Gemini n'est pas joignable (pas de clé, quota épuisé, panne, délai dépassé, réponse illisible), un classement par règles prend le relais. La démonstration répond donc toujours. Le site n'enregistre ni le message ni le résultat.

### Mentions légales et confidentialité (`/legal`)

Une page autonome et bilingue réunit les mentions légales (éditeur, développement par Synode Agency, hébergeur, propriété intellectuelle) et la politique de confidentialité : formulaire de contact, démonstration `/triage`, absence de cookie et de mesure d'audience, droits des visiteurs. Ce qu'elle décrit vient du code : si un service tiers s'ajoute, la page doit suivre.

### Partage et référencement

- Titre, description, adresse canonique et métadonnées Open Graph, construits sur le domaine `https://www.lbantonino.com`.
- Vignette de partage (`opengraph-image.png`), icône du site et icône Apple, déclarées par les conventions de fichiers de Next.js dans `src/app`.

## Stack technique

| Domaine | Outils |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Interface | React 19, TypeScript en mode strict |
| Styles | CSS Modules, variables CSS globales |
| Polices | Archivo et Space Grotesk, chargées par `next/font` |
| Images | `next/image` et `getImageProps` |
| IA | API Gemini (`generateContent`), modèle Flash |
| Formulaire | Web3Forms |
| Qualité | ESLint 9, règles `core-web-vitals` et `typescript` de Next.js |
| Hébergement | Vercel |

## Architecture et choix techniques

### Vue d'ensemble

- `src/app/page.tsx` rend un seul composant client, `Portfolio`, qui gère le défilement et contient les quatre sections (`src/components/panels/`).
- `src/app/triage/page.tsx` rend la démonstration. `src/app/api/triage/route.ts` est la seule route serveur du projet.
- `src/app/legal/page.tsx` rend les mentions légales et la confidentialité (`LegalPage.tsx`).
- Le contenu est séparé du code : les textes vivent dans `src/lib/i18n.ts`, les données qui ne se traduisent pas (projets, liens, visuels) dans `src/lib/content.ts`.

### Contenu et traduction

- `i18n.ts` définit un type `Copy` et deux objets, `EN` et `FR`, qui le respectent. TypeScript signale donc toute clé oubliée dans l'une des deux langues.
- `content.ts` contient la liste des projets (`PROJECT_META`) : titre, lien, visuels, technologies, catégorie et format. Les textes des projets, dans `i18n.ts` (`work.projects`), suivent le même ordre.
- La langue courante vit dans un petit store hors de React, lu par `useSyncExternalStore` (`src/hooks/useLanguage.ts`). Aucun fournisseur de contexte n'est nécessaire. Le serveur rend la page en anglais, puis le navigateur applique la langue mémorisée ou détectée.
- Les textes de `/triage` restent dans `TriageDemo.tsx`, ceux de `/legal` dans `LegalPage.tsx` : ces pages sont autonomes, leur vocabulaire n'alourdit pas le dictionnaire du site.

### Démonstration de tri

- `src/lib/triage.ts` ne contient que de la logique pure, sans appel réseau ni dépendance au navigateur : types, validation du message, détection de la langue, règles de secours, consigne envoyée au modèle et lecture de sa réponse.
- La route appelle l'API Gemini avec une réponse attendue en JSON (`responseMimeType: "application/json"`), une température basse (0,3) et un délai maximum de 12 secondes. Le budget de sortie est large (3 000 jetons), car le modèle raisonne avant de répondre et une réponse tronquée ne serait plus du JSON lisible.
- La réponse du modèle n'est jamais affichée telle quelle. `lireReponseModele` retire d'éventuelles balises de code, vérifie que la catégorie fait partie de la liste prévue et que la réponse n'est pas vide, borne l'indice de confiance entre 0 et 1 et coupe les textes trop longs.
- Le classement de secours compte des mots-clés par catégorie, détecte la langue grâce aux mots courants du français et choisit une réponse type dans la bonne langue. Son indice de confiance est volontairement plafonné à 0,55 : des règles par mots-clés ne valent pas une vraie lecture.
- Codes de retour de la route : `400` pour un corps ou un message invalide, `429` quand la limite d'essais est atteinte. Sinon, l'objet de tri en JSON.

### Formulaire de contact

- Web3Forms refuse les envois venant d'un serveur : le formulaire part donc directement du navigateur, sans route intermédiaire.
- Les champs sont envoyés en `FormData`, sans en-tête ajouté. Un autre format déclencherait une requête préalable CORS, que Web3Forms rejette.

### Sécurité

- **En-têtes HTTP** (`next.config.ts`), appliqués à toutes les adresses :
  - partout : `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, et une `Permissions-Policy` qui coupe caméra, micro, géolocalisation, paiement, USB et `browsing-topics` ;
  - en production seulement : `Content-Security-Policy`, `X-Frame-Options: SAMEORIGIN` et `Strict-Transport-Security` sur deux ans.
- **Politique de contenu (CSP)** : la page ne charge que les fichiers du site. Seule exception, l'envoi du formulaire vers `https://api.web3forms.com`. Aucun script, aucune police ni aucune image tierce. Elle impose aussi `frame-ancestors 'self'`, `object-src 'none'`, `base-uri 'self'` et `form-action 'self'`.
- `'unsafe-inline'` reste autorisé pour les scripts et les styles : Next insère ses scripts de démarrage dans la page et React pose des styles en ligne. S'en passer demanderait un nonce par requête, donc des pages rendues à chaque visite, un coût disproportionné pour un site sans compte ni donnée sensible.
- La CSP et `X-Frame-Options` ne sont pas envoyés en développement : les outils de React ont besoin d'`eval`, et les aperçus mobiles affichent souvent le site dans un cadre.
- Toute nouvelle ressource externe (script, police, image, service appelé depuis le navigateur) doit être ajoutée à la CSP dans `next.config.ts`. Sinon, le navigateur la bloque en production.
- `poweredByHeader: false` : le serveur n'annonce pas la technologie utilisée.
- **Clés** : la clé Gemini reste côté serveur, sans préfixe `NEXT_PUBLIC`, et part dans un en-tête de la requête plutôt que dans l'adresse. La clé Web3Forms est publique par conception : elle ne permet que d'écrire dans la boîte du compte.
- **Route `/api/triage`** : le corps doit être un objet JSON et le message doit faire entre 10 et 2 000 caractères. Une limite de 8 essais par tranche de 10 minutes et par adresse IP protège le quota de l'API, partagé par tous les visiteurs. Ce compteur vit en mémoire : il se remet à zéro au redémarrage et n'est pas partagé entre instances. C'est un garde-fou contre l'emballement, pas une protection contre une attaque ciblée.
- **Liens externes** ouverts avec `rel="noreferrer"`.

### Performance

- Les images passent par `next/image` avec `fill` et `sizes` : Next ne livre que la largeur réellement affichée, en WebP, au lieu du PNG d'origine.
- Visuel mobile dédié : quand un projet en a un, `getImageProps` produit deux jeux d'images optimisées, placés dans un `<picture>` avec une `<source media="(max-width: 1200px)">`. Le navigateur ne télécharge que l'image qu'il affiche (la méthode « art direction » de la documentation de Next.js).
- Les polices sont chargées par `next/font`, avec `display: swap`, et servies par le site lui-même, ce que la CSP exige.
- Les logos des outils sont servis depuis `public/icons` plutôt que depuis un CDN : pas de dépendance à un service tiers, pas de version qui change sans prévenir.
- Les écouteurs de défilement sont passifs et leurs mises à jour regroupées par `requestAnimationFrame`.
- Les effets liés au curseur (halo lumineux, boutons magnétiques) ne s'activent qu'avec un pointeur précis (souris, pavé tactile) et quand le système n'a pas demandé moins d'animations.
- Le fond animé et les entrées des sections sont écrits en CSS. Le réglage système « réduire les animations » (`prefers-reduced-motion`) raccourcit animations et transitions.

### Accessibilité

- Libellés `aria-label` sur la navigation, les boutons à icône et les flèches de la bande de projets.
- Bascule de langue en `aria-pressed`, section active signalée par `aria-current`.
- Résultats du tri annoncés par une zone `aria-live`, messages d'état en `role="status"`.
- Éléments décoratifs masqués aux lecteurs d'écran (`aria-hidden`).
- Quand le focus du clavier entre dans une section, l'affichage se recale sur cette section au lieu de rester entre deux.

### Styles

- Un CSS Module par composant.
- `src/app/globals.css` définit les variables de design (palette, effets de verre, rayons, ombres, marges des sections), les animations d'entrée et la règle `prefers-reduced-motion`. Le site a un thème sombre unique.
- Les entrées sont pilotées par attributs : tout élément marqué `data-fx` s'anime quand sa section devient active, décalé de 55 ms par rang (`--fx-i`).

## Structure du projet

```text
.
├── public/
│   ├── avatar/                  Portraits affichés dans l'en-tête de chaque section
│   ├── icons/                   Logos SVG des outils (section À propos)
│   └── projects/                Visuels des cartes de projets
├── src/
│   ├── app/
│   │   ├── layout.tsx           Polices, métadonnées, domaine de référence
│   │   ├── page.tsx             Page d'accueil : le portfolio
│   │   ├── globals.css          Variables de design et animations d'entrée
│   │   ├── triage/page.tsx      Page de la démonstration Inbox Triage
│   │   ├── api/triage/route.ts  Route POST : appel à Gemini, limite d'essais, repli
│   │   ├── opengraph-image.png  Vignette de partage
│   │   └── icon.png, apple-icon.png
│   ├── components/
│   │   ├── Portfolio.tsx        Coquille : défilement, molette, clavier, fond animé
│   │   ├── SideNav.tsx          Navigation latérale et liens sociaux
│   │   ├── SectionHeader.tsx    Portrait et nom de la section courante
│   │   ├── LangSwitch.tsx       Bascule EN / FR
│   │   ├── TriageDemo.tsx       Interface de la démonstration
│   │   └── panels/              Les quatre sections : Hero, Work, About, Contact
│   ├── hooks/
│   │   ├── useLanguage.ts       Langue courante, mémorisée dans le navigateur
│   │   ├── useMediaQuery.ts     Suivi d'une media query côté client
│   │   ├── useShellFx.ts        Halo qui suit le curseur, boutons magnétiques
│   │   └── useTypewriter.ts     Titres tapés à la machine à écrire
│   └── lib/
│       ├── i18n.ts              Tous les textes, en anglais et en français
│       ├── content.ts           Projets, liens, visuels : tout ce qui ne se traduit pas
│       └── triage.ts            Moteur de tri : validation, règles, consigne, lecture
├── next.config.ts               En-têtes de sécurité et politique de contenu
├── eslint.config.mjs
├── .env.example                 Variables d'environnement à renseigner
└── package.json
```

## Installation

### Prérequis

- Node.js 20.9 ou plus récent (version minimale de Next.js 16)
- npm

### Démarrer en local

```bash
git clone https://github.com/lbantonino/lbantonino-portfolio.git
cd lbantonino-portfolio
npm install
cp .env.example .env.local
npm run dev
```

Le site est alors disponible sur [http://localhost:3000](http://localhost:3000), la démonstration sur `/triage`.

### Variables d'environnement

`.env.example` décrit les deux variables. Une fois copiées dans `.env.local`, ignoré par Git, elles sont lues par Next.js au démarrage.

- `NEXT_PUBLIC_WEB3FORMS_KEY` : clé d'accès Web3Forms, obtenue sur [web3forms.com](https://web3forms.com). Elle est publique par conception, d'où le préfixe `NEXT_PUBLIC`. Sans elle, le formulaire affiche un message d'échec et invite à écrire par e-mail.
- `GEMINI_API_KEY` : clé de l'API Gemini, obtenue gratuitement sur [Google AI Studio](https://aistudio.google.com/apikey). C'est un vrai secret : pas de préfixe `NEXT_PUBLIC`, elle ne doit jamais atteindre le navigateur. Sans elle, la démonstration `/triage` fonctionne quand même, avec le classement par règles.

Aucune des deux n'est indispensable pour lancer le site en local.

### Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Construit la version de production |
| `npm run start` | Sert la version construite |
| `npm run lint` | Vérifie le code avec ESLint |

### Modifier le contenu

- **Un texte** : `src/lib/i18n.ts`. Les deux langues y sont côte à côte, rien ne peut être oublié.
- **Un lien ou un réseau social** : `src/lib/content.ts`.
- **Un projet** : ajouter une entrée dans `PROJECT_META` (`content.ts`) et son texte dans `work.projects`, dans les deux langues (`i18n.ts`), à la même position. Les projets phares (`portrait: true`) viennent en premier.
- **Les visuels**, dans `public/projects/` : un carré (ou un 3:4, recadré en haut et en bas) d'au moins 1100 px de large pour un projet phare, 1672 × 941 px pour une carte en paysage et pour le visuel mobile (`imgMobile`).

## Déploiement

Le site est déployé sur Vercel et servi sur [www.lbantonino.com](https://www.lbantonino.com).

1. Importer le dépôt dans Vercel. Next.js est reconnu automatiquement, aucun fichier de configuration propre à Vercel n'est nécessaire.
2. Déclarer `NEXT_PUBLIC_WEB3FORMS_KEY` et `GEMINI_API_KEY` dans les variables d'environnement du projet.
3. Relier le domaine.

Points d'attention :

- La valeur de `NEXT_PUBLIC_WEB3FORMS_KEY` est inscrite dans le code envoyé au navigateur au moment de la construction. Après l'avoir changée, il faut redéployer.
- Le domaine de référence des métadonnées est la constante `SITE` de `src/app/layout.tsx`. Sans elle, les aperçus de partage pointeraient vers le domaine technique de l'hébergeur. Elle doit suivre tout changement de domaine.
- Le modèle Gemini est défini par la constante `MODELE` de `src/app/api/triage/route.ts`. Google retire régulièrement des versions. Quand l'API renvoie une erreur 404, son message, visible dans les journaux du serveur, nomme le remplaçant. En attendant, la démonstration bascule sur les règles.
- Les échecs de l'appel au modèle sont écrits dans les journaux du serveur : un basculement sur les règles ne passe donc pas inaperçu.
- La limite d'essais de `/api/triage` est tenue en mémoire par chaque instance du serveur. Elle n'est pas partagée entre instances.

---

Antonino Lo Bianco · 2026
