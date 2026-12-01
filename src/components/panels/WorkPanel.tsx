"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image, { getImageProps } from "next/image";

import { PROJECT_META, type ProjectMeta } from "@/lib/content";
import { useLanguage } from "@/hooks/useLanguage";
import styles from "./WorkPanel.module.css";

type Props = {
  className: string;
  header: ReactNode;
  isActive: boolean;
};

/**
 * Colonnes de la bande, dans l'ordre de `PROJECT_META` (numéros des
 * projets) : un projet en portrait occupe seul sa colonne, les autres
 * s'empilent par deux au format paysage. Un projet paysage resté seul
 * prend la colonne entière plutôt que de laisser un trou sous lui.
 */
const COLONNES: number[][] = [];
PROJECT_META.forEach((project, index) => {
  const derniere = COLONNES.at(-1);
  const pileOuverte =
    derniere &&
    derniere.length === 1 &&
    !PROJECT_META[derniere[0]].portrait;
  if (!project.portrait && pileOuverte) derniere.push(index);
  else COLONNES.push([index]);
});

/** Fait glisser la bande d'un projet vers la droite (1) ou la gauche (-1). */
function avancerBande(bande: HTMLElement, sens: 1 | -1) {
  const carte = bande.querySelector<HTMLElement>(`.${styles.extra}`);
  const piste = bande.firstElementChild as HTMLElement | null;
  const ecart = piste ? parseFloat(getComputedStyle(piste).columnGap) || 0 : 0;
  const pas = carte ? carte.offsetWidth + ecart : bande.clientWidth / 2;
  const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  bande.scrollBy({ left: sens * pas, behavior: doux ? "smooth" : "auto" });
}

/** Où en est la bande : utile (elle déborde), au début, au bout. */
type Bornes = { utile: boolean; debut: boolean; fin: boolean };

function lireBornes(bande: HTMLElement): Bornes {
  const max = bande.scrollWidth - bande.clientWidth;
  return {
    utile: max > 2,
    debut: bande.scrollLeft <= 2,
    fin: bande.scrollLeft >= max - 2,
  };
}

function Chevron({ sens }: { sens: 1 | -1 }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={sens > 0 ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** `fill` + `sizes` : Next ne sert que la largeur réellement occupée par la
 *  carte, en WebP, au lieu du PNG d'origine. Sur ordinateur, une colonne
 *  fait un tiers de la partie visible. */
const SIZES = "(max-width: 900px) 92vw, (max-width: 1200px) 46vw, 30vw";

/** Même seuil que le CSS : en dessous, les cartes s'empilent en 16:9. */
const ECRAN_MOBILE = "(max-width: 1200px)";

/**
 * Visuel d'une carte. Avec un visuel mobile, un `<picture>` laisse le
 * navigateur choisir selon la largeur de l'écran : il ne télécharge que
 * l'image qu'il affiche (méthode « art direction » de la doc de Next).
 */
function ProjectImage({
  project,
  onError,
}: {
  project: ProjectMeta;
  onError: () => void;
}) {
  if (!project.imgMobile) {
    return (
      <Image
        src={project.img}
        alt=""
        fill
        className={styles.image}
        sizes={SIZES}
        aria-hidden
        onError={onError}
      />
    );
  }

  const commun = { alt: "", fill: true, sizes: SIZES };
  const {
    props: { srcSet: mobile },
  } = getImageProps({ ...commun, src: project.imgMobile });
  const { props } = getImageProps({ ...commun, src: project.img });

  return (
    <picture>
      <source media={ECRAN_MOBILE} srcSet={mobile} sizes={SIZES} />
      {/* Les props viennent de getImageProps : l'image reste optimisée par
          Next, comme avec <Image>. */}
      <img
        {...props}
        alt=""
        className={styles.image}
        aria-hidden
        onError={onError}
      />
    </picture>
  );
}

function ProjectCard({
  project,
  index,
  stacked = false,
}: {
  project: ProjectMeta;
  index: number;
  /** Carte d'une pile de deux : la pile porte la largeur de la colonne. */
  stacked?: boolean;
}) {
  const { t } = useLanguage();
  const copy = t.work.projects[index];
  const linked = project.href !== "";
  // Le fichier peut ne pas encore être déposé dans `public/` : on retombe
  // alors sur le cadre nu plutôt que sur une vignette cassée.
  const [hasImage, setHasImage] = useState(project.img !== "");

  // Une carte sans lien reste un bloc statique : pas d'ancre vide, rien
  // à cliquer, et le lecteur d'écran ne l'annonce pas comme un lien.
  const Tag = linked ? "a" : "div";
  // Une page du site reste dans l'onglet courant ; un projet hébergé
  // ailleurs s'ouvre à côté pour ne pas faire quitter le portfolio.
  const interne = project.href.startsWith("/");
  const linkProps = linked
    ? interne
      ? { href: project.href }
      : { href: project.href, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <Tag
      {...linkProps}
      className={
        stacked
          ? `${styles.card} ${styles.stacked}`
          : project.portrait
            ? `${styles.card} ${styles.extra} ${styles.portrait}`
            : `${styles.card} ${styles.extra}`
      }
      data-linked={linked}
      style={{ "--fx-i": index } as React.CSSProperties}
      data-fx
    >
      <div className={styles.media}>
        {hasImage ? (
          <ProjectImage project={project} onError={() => setHasImage(false)} />
        ) : (
          <span className={styles.mediaEmpty} aria-hidden />
        )}
      </div>

      {/* Place réservée (titre vide) : ni titre ni texte, juste la boîte. */}
      {project.title !== "" && (
        <div className={styles.body}>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.text}>{copy.body}</p>
          {project.synode && (
            <p className={styles.access}>{t.work.synodeCredit}</p>
          )}
          {project.accessCode && (
            <p className={styles.access}>
              {t.work.accessCode}{" "}
              <span className={styles.accessCode}>{project.accessCode}</span>
            </p>
          )}
          {project.demo && (
            <div className={styles.demo}>
              <p className={styles.demoLabel}>{t.work.demo.label}</p>
              <p className={styles.access}>
                {t.work.demo.email}{" "}
                <span className={styles.accessCode}>{project.demo.email}</span>
              </p>
              <p className={styles.access}>
                {t.work.demo.password}{" "}
                <span className={styles.accessCode}>{project.demo.password}</span>
              </p>
              <p className={styles.access}>{t.work.demo.note}</p>
            </div>
          )}
        </div>
      )}
    </Tag>
  );
}

export default function WorkPanel({ className, header, isActive }: Props) {
  const { t } = useLanguage();
  const bandeRef = useRef<HTMLDivElement>(null);
  const [bornes, setBornes] = useState<Bornes>({
    utile: false,
    debut: true,
    fin: false,
  });

  // Suit la position de la bande pour griser la flèche du côté atteint, et
  // masquer les deux quand rien ne dépasse (écran étroit, cartes empilées).
  useEffect(() => {
    const bande = bandeRef.current;
    if (!bande) return;

    let frame = 0;
    const maj = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const suivant = lireBornes(bande);
        setBornes((avant) =>
          avant.utile === suivant.utile &&
          avant.debut === suivant.debut &&
          avant.fin === suivant.fin
            ? avant
            : suivant,
        );
      });
    };

    maj();
    bande.addEventListener("scroll", maj, { passive: true });
    const observateur = new ResizeObserver(maj);
    observateur.observe(bande);
    return () => {
      cancelAnimationFrame(frame);
      bande.removeEventListener("scroll", maj);
      observateur.disconnect();
    };
  }, []);

  const glisser = (sens: 1 | -1) => {
    if (bandeRef.current) avancerBande(bandeRef.current, sens);
  };

  return (
    <section
      className={`${className} ${styles.pane}`}
      aria-label="Work"
      data-pane-active={isActive}
    >
      {header}

      {/* Flèches : pour une souris sans défilement sur le côté. */}
      <div className={styles.fleches} data-utile={bornes.utile}>
        <button
          type="button"
          className={styles.fleche}
          aria-label={t.work.previous}
          aria-controls="bande-projets"
          disabled={bornes.debut}
          onClick={() => glisser(-1)}
        >
          <Chevron sens={-1} />
        </button>
        <button
          type="button"
          className={styles.fleche}
          aria-label={t.work.next}
          aria-controls="bande-projets"
          disabled={bornes.fin}
          onClick={() => glisser(1)}
        >
          <Chevron sens={1} />
        </button>
      </div>

      {/* La bande défile sur le côté ; elle s'étend sous le menu à gauche
          et jusqu'au bord de la vitre à droite. La molette verticale garde
          son rôle (changer de section) : à la souris, ce sont les flèches. */}
      <div
        ref={bandeRef}
        id="bande-projets"
        className={`${styles.rail} no-scrollbar`}
      >
        <div className={styles.track}>
          {COLONNES.map((colonne) => {
            if (colonne.length === 1) {
              const index = colonne[0];
              const project = PROJECT_META[index];
              return (
                <ProjectCard
                  key={project.title || `place-${index}`}
                  project={project}
                  index={index}
                />
              );
            }

            return (
              <div key={`pile-${colonne[0]}`} className={`${styles.extra} ${styles.pile}`}>
                {colonne.map((index) => (
                  <ProjectCard
                    key={PROJECT_META[index].title || `place-${index}`}
                    project={PROJECT_META[index]}
                    index={index}
                    stacked
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
