"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { CONTACT_EMAIL } from "@/lib/content";
import { useLanguage } from "@/hooks/useLanguage";
import styles from "./LegalPage.module.css";

/**
 * Mentions légales et confidentialité, sur une seule page (/legal).
 *
 * Les textes vivent ici, comme ceux de la démo /triage : c'est une annexe
 * autonome, inutile de charger son vocabulaire dans le dictionnaire du site.
 *
 * Ce qui est décrit vient du code, pas d'une liste théorique :
 *  - formulaire de contact : Web3Forms, envoi depuis le navigateur
 *    (ContactPanel.tsx) ;
 *  - démo /triage : le message part à l'API Gemini, offre gratuite ; l'IP
 *    ne sert qu'au compteur d'essais en mémoire, 10 minutes
 *    (api/triage/route.ts) ;
 *  - stockage local : le choix de la langue seulement (useLanguage.ts) ;
 *  - aucun cookie, aucune mesure d'audience (voir la CSP de next.config.ts).
 * Si l'un de ces points change, mettre cette page à jour.
 *
 * Crédit « Synode Agency » (décision d'Antonino du 01/12/2026) : sur son
 * propre site, « Developed by Antonino of Synode Agency ».
 */

const EDITEUR = "Antonino Lo Bianco";
const AGENCE = { nom: "Synode Agency", site: "https://synode-agency.com/" };

function Lien({ href, children }: { href: string; children: ReactNode }) {
  const externe = !href.startsWith("/");
  return externe ? (
    <a href={href} target="_blank" rel="noopener" className={styles.lien}>
      {children}
    </a>
  ) : (
    <Link href={href} className={styles.lien}>
      {children}
    </Link>
  );
}

const mail = (
  <Lien href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Lien>
);

const lienAgence = <Lien href={AGENCE.site}>synode-agency.com</Lien>;

type Ligne = { label: string; value: ReactNode };
type Section = { titre: string; texte?: ReactNode[]; lignes?: Ligne[] };

const TEXTES: Record<
  "fr" | "en",
  {
    retour: string;
    eyebrow: string;
    titre: [string, string];
    intro: string;
    sections: Section[];
    maj: string;
  }
> = {
  fr: {
    retour: "Retour au portfolio",
    eyebrow: "Informations légales",
    titre: ["Mentions légales", "& confidentialité"],
    intro:
      "Qui édite ce site, qui l'a développé, qui l'héberge, et ce que deviennent les données que vous y laissez.",
    sections: [
      {
        titre: "Éditeur du site",
        lignes: [
          { label: "Nom", value: EDITEUR },
          { label: "Ville", value: "Bruxelles, Belgique" },
          { label: "Contact", value: mail },
          { label: "Responsable de la publication", value: EDITEUR },
        ],
      },
      {
        titre: "Développement du site",
        texte: [
          <>
            Ce site a été développé par Antonino de {AGENCE.nom}, agence de
            développement logiciel &amp; IA à Bruxelles.
          </>,
        ],
        lignes: [
          { label: "Agence", value: AGENCE.nom },
          { label: "Développé par", value: "Antonino" },
          { label: "Site", value: lienAgence },
        ],
      },
      {
        titre: "Hébergeur",
        lignes: [
          { label: "Hébergeur", value: "Vercel Inc." },
          {
            label: "Adresse",
            value: "340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis",
          },
          { label: "Site", value: <Lien href="https://vercel.com">vercel.com</Lien> },
        ],
      },
      {
        titre: "Propriété intellectuelle",
        texte: [
          <>
            Les textes, le design et le code de ce site sont l&apos;œuvre de{" "}
            {EDITEUR}. Les visuels des projets présentés restent la propriété
            de leurs clients ou de leurs auteurs. Toute reproduction, même
            partielle, suppose un accord écrit préalable.
          </>,
        ],
      },
      {
        titre: "Formulaire de contact",
        texte: [
          <>
            Le nom, l&apos;adresse e-mail et le message que vous saisissez
            sont transmis par le service Web3Forms, qui me les fait suivre par
            e-mail. Ils servent uniquement à vous répondre : ils ne sont ni
            revendus, ni utilisés pour de la prospection. Je les garde le temps
            de notre échange et de son suivi.
          </>,
        ],
      },
      {
        titre: "Démonstration Inbox Triage",
        texte: [
          <>
            Le message que vous écrivez dans la démonstration{" "}
            <Lien href="/triage">/triage</Lien> est envoyé à l&apos;API Gemini
            de Google pour être analysé. Ce site ne l&apos;enregistre pas. La
            démonstration utilise l&apos;offre gratuite de Gemini, dans
            laquelle Google peut utiliser les contenus reçus pour améliorer
            ses services : n&apos;y écrivez aucune donnée personnelle ou
            confidentielle.
          </>,
          <>
            Pour limiter les abus, votre adresse IP sert de compteur
            d&apos;essais pendant dix minutes, en mémoire, puis elle est
            oubliée.
          </>,
        ],
      },
      {
        titre: "Cookies et hébergement",
        texte: [
          <>
            Ce site ne dépose aucun cookie et n&apos;utilise aucun outil de
            mesure d&apos;audience ni de publicité. Seul votre choix de langue
            est gardé dans le stockage local de votre navigateur, et il
            n&apos;est transmis à personne.
          </>,
          <>
            Comme tout hébergeur, Vercel traite des données techniques de
            connexion (adresse IP, navigateur) pour afficher les pages et
            protéger le site. Vercel et Google sont établis aux États-Unis :
            les données qu&apos;ils traitent peuvent donc quitter
            l&apos;Union européenne.
          </>,
        ],
      },
      {
        titre: "Vos droits",
        texte: [
          <>
            Le responsable du traitement est {EDITEUR}. Vous pouvez demander à
            accéder à vos données, à les corriger ou à les faire effacer, ou
            vous opposer à leur traitement, en écrivant à {mail}.
          </>,
          <>
            Vous pouvez aussi introduire une plainte auprès de l&apos;Autorité
            de protection des données :{" "}
            <Lien href="https://www.autoriteprotectiondonnees.be">
              autoriteprotectiondonnees.be
            </Lien>
            .
          </>,
        ],
      },
      {
        titre: "Droit applicable",
        texte: [<>Ces mentions sont régies par le droit belge.</>],
      },
    ],
    maj: "Dernière mise à jour : 1er décembre 2026",
  },
  en: {
    retour: "Back to portfolio",
    eyebrow: "Legal information",
    titre: ["Legal notice", "& privacy"],
    intro:
      "Who publishes this site, who built it, who hosts it, and what happens to the data you leave here.",
    sections: [
      {
        titre: "Publisher",
        lignes: [
          { label: "Name", value: EDITEUR },
          { label: "City", value: "Brussels, Belgium" },
          { label: "Contact", value: mail },
          { label: "Publication director", value: EDITEUR },
        ],
      },
      {
        titre: "Website development",
        texte: [
          <>
            This website was developed by Antonino of {AGENCE.nom}, a software
            development &amp; AI agency in Brussels.
          </>,
        ],
        lignes: [
          { label: "Agency", value: AGENCE.nom },
          { label: "Developed by", value: "Antonino" },
          { label: "Website", value: lienAgence },
        ],
      },
      {
        titre: "Hosting",
        lignes: [
          { label: "Host", value: "Vercel Inc." },
          {
            label: "Address",
            value: "340 S Lemon Ave #4133, Walnut, CA 91789, United States",
          },
          {
            label: "Website",
            value: <Lien href="https://vercel.com">vercel.com</Lien>,
          },
        ],
      },
      {
        titre: "Intellectual property",
        texte: [
          <>
            The texts, design and code of this website are the work of{" "}
            {EDITEUR}. The visuals of the projects shown remain the property
            of their clients or authors. Any reproduction, even partial,
            requires prior written agreement.
          </>,
        ],
      },
      {
        titre: "Contact form",
        texte: [
          <>
            The name, email address and message you enter are sent through the
            Web3Forms service, which forwards them to me by email. They are
            only used to reply to you: they are never sold or used for
            marketing. I keep them for as long as our exchange and its
            follow-up last.
          </>,
        ],
      },
      {
        titre: "Inbox Triage demo",
        texte: [
          <>
            The message you write in the <Lien href="/triage">/triage</Lien>{" "}
            demo is sent to Google&apos;s Gemini API to be analysed. This site
            does not store it. The demo runs on Gemini&apos;s free tier, under
            which Google may use the content it receives to improve its
            services: do not enter any personal or confidential information.
          </>,
          <>
            To prevent abuse, your IP address is used as an attempt counter for
            ten minutes, in memory, then forgotten.
          </>,
        ],
      },
      {
        titre: "Cookies and hosting",
        texte: [
          <>
            This website sets no cookies and uses no analytics or advertising
            tools. Only your language choice is kept in your browser&apos;s
            local storage, and it is shared with no one.
          </>,
          <>
            Like any host, Vercel processes technical connection data (IP
            address, browser) to serve the pages and protect the site. Vercel
            and Google are based in the United States, so the data they
            process may leave the European Union.
          </>,
        ],
      },
      {
        titre: "Your rights",
        texte: [
          <>
            The data controller is {EDITEUR}. You can ask to access, correct or
            erase your data, or object to its processing, by writing to {mail}.
          </>,
          <>
            You can also lodge a complaint with the Belgian Data Protection
            Authority:{" "}
            <Lien href="https://www.dataprotectionauthority.be">
              dataprotectionauthority.be
            </Lien>
            .
          </>,
        ],
      },
      {
        titre: "Governing law",
        texte: [<>This notice is governed by Belgian law.</>],
      },
    ],
    maj: "Last updated: 1 December 2026",
  },
};

export default function LegalPage() {
  const { lang } = useLanguage();
  const t = TEXTES[lang];

  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Link href="/" className={styles.retour}>
          ← {t.retour}
        </Link>

        <header className={styles.entete}>
          <span className={styles.eyebrow}>{t.eyebrow}</span>
          <h1 className={styles.titre}>
            <span className={styles.titreLigne}>{t.titre[0]}</span>
            <span className={`${styles.titreLigne} ${styles.titreFaded}`}>
              {t.titre[1]}
            </span>
          </h1>
          <p className={styles.intro}>{t.intro}</p>
        </header>

        {t.sections.map((section) => (
          <section key={section.titre} className={styles.section}>
            <h2 className={styles.sectionTitre}>{section.titre}</h2>
            {section.texte?.map((paragraphe, i) => (
              <p key={i} className={styles.texte}>
                {paragraphe}
              </p>
            ))}
            {section.lignes && (
              <dl className={styles.lignes}>
                {section.lignes.map((ligne) => (
                  <div key={ligne.label} className={styles.ligne}>
                    <dt>{ligne.label}</dt>
                    <dd>{ligne.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </section>
        ))}

        <p className={styles.maj}>{t.maj}</p>
      </div>
    </main>
  );
}
