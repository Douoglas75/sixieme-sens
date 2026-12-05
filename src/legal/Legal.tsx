import { ReactNode, ReactElement } from 'react';

// Éditeur : particulier. Pour une société, remplacer par la raison sociale et l'adresse.
export const PUBLISHER = 'un particulier (éditeur non professionnel)';
export const CONTACT = 'littled971@gmail.com';
export const LEGAL_VERSION = '2026-11-16';

const S = ({ t, children }: { t: string; children: ReactNode }) => (
  <section className="mt-7">
    <h2 className="text-lg font-bold text-white">{t}</h2>
    <div className="mt-2 space-y-2 text-sm leading-relaxed text-muted">{children}</div>
  </section>
);

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-5 py-8 pb-16">
      <a href="/" className="text-sm text-violet-300">← Retour à l'app</a>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-1 text-xs text-muted">Version du {LEGAL_VERSION}</p>
      {children}
      <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-sm text-violet-300">
        <a href="/privacy">Confidentialité</a><a href="/terms">Conditions</a>
        <a href="/legal">Mentions légales</a><a href="/delete-account">Supprimer mon compte</a>
      </nav>
    </main>
  );
}

const Privacy = () => (
  <Page title="Politique de confidentialité">
    <S t="Qui sommes-nous">
      <p>Sixième Sens est éditée par {PUBLISHER}, responsable du traitement de tes données. Contact : {CONTACT}.</p>
    </S>
    <S t="Les données que nous traitons">
      <p><b className="text-white">Ton compte :</b> e-mail, prénom et mot de passe (conservé sous forme protégée par notre prestataire, nous ne pouvons pas le lire).</p>
      <p><b className="text-white">Tes check-ins :</b> les scores que tu donnes chaque jour pour la santé, la finance, le social, le cognitif, la carrière et l'administratif. Ces informations peuvent révéler des éléments sur ta santé : elles sont traitées uniquement avec ton consentement explicite.</p>
      <p><b className="text-white">Tes proches :</b> les prénoms, relations, numéros de téléphone (facultatifs) et dates de dernier contact que tu saisis toi-même. Ils servent uniquement à t'afficher ton radar de relations.</p>
      <p><b className="text-white">Ton temps de focus</b> du jour.</p>
      <p><b className="text-white">Ta position :</b> envoyée au moment où tu actives la météo pour obtenir le temps qu'il fait. Elle n'est pas enregistrée.</p>
      <p><b className="text-white">Google (facultatif) :</b> si tu connectes ton compte Google, l'agenda et l'activité sont lus en lecture seule, uniquement pour t'afficher des informations.</p>
    </S>
    <S t="Pourquoi, et sur quelle base légale">
      <p>Faire fonctionner ton compte et la sauvegarde de tes données (exécution du service). Traiter tes scores de bien-être et de santé (ton consentement explicite, que tu peux retirer à tout moment en supprimant ton compte). Assurer la sécurité du service (intérêt légitime).</p>
    </S>
    <S t="Où sont tes données et qui y accède">
      <p>Base de données : Supabase, région Paris (Union européenne). Hébergement du site et du serveur : Vercel. Météo : OpenWeather. Certains prestataires sont situés hors de l'Union européenne ; les transferts s'appuient sur les mécanismes prévus par le RGPD. Chaque utilisateur n'accède qu'à ses propres données.</p>
      <p>Nous ne vendons pas tes données, nous n'affichons pas de publicité et nous n'utilisons pas de traceur publicitaire. L'app utilise le stockage de ton appareil uniquement pour fonctionner.</p>
    </S>
    <S t="Combien de temps">
      <p>Tant que ton compte existe. Quand tu supprimes ton compte, tes données sont effacées. Sans compte, tes données restent uniquement sur ton appareil jusqu'à ce que tu les supprimes.</p>
    </S>
    <S t="Tes droits">
      <p>Tu peux accéder à tes données, les corriger, les exporter (Réglages, « Exporter mes données »), t'opposer à leur traitement ou demander leur effacement. Écris à {CONTACT}. Tu peux aussi déposer une réclamation auprès de la CNIL (cnil.fr).</p>
    </S>
    <S t="Âge minimum">
      <p>Sixième Sens est réservée aux personnes de 15 ans et plus.</p>
    </S>
    <S t="Important : pas un avis médical">
      <p>Sixième Sens n'est pas un dispositif médical. Elle ne pose aucun diagnostic et ne remplace pas un professionnel de santé.</p>
    </S>
  </Page>
);

const Terms = () => (
  <Page title="Conditions d'utilisation">
    <S t="Objet"><p>Sixième Sens est une application de suivi personnel qui t'aide à observer six domaines de ta vie et à te proposer de petites actions. Elle est actuellement en version bêta et gratuite.</p></S>
    <S t="Ton compte"><p>Tu es responsable de la confidentialité de ton mot de passe. Les informations que tu donnes doivent être les tiennes ou celles que tu as le droit de saisir. Tu peux supprimer ton compte à tout moment depuis les Réglages.</p></S>
    <S t="Utilisation"><p>Tu t'engages à ne pas perturber le service, ni tenter d'accéder aux données d'autres personnes.</p></S>
    <S t="Pas de conseil professionnel"><p>Les scores, tendances et conseils sont donnés à titre indicatif. Ils ne constituent ni un avis médical, ni un conseil financier, juridique ou professionnel.</p></S>
    <S t="Disponibilité et responsabilité"><p>Le service est fourni « en l'état » pendant la bêta, sans garantie de disponibilité continue. Dans les limites permises par la loi, l'éditeur n'est pas responsable des dommages indirects liés à l'utilisation de l'app.</p></S>
    <S t="Propriété intellectuelle"><p>Le nom Sixième Sens, le logo et l'application sont protégés. Tes données restent les tiennes.</p></S>
    <S t="Droit applicable"><p>Ces conditions sont régies par le droit français. Contact : {CONTACT}.</p></S>
  </Page>
);

const Notice = () => (
  <Page title="Mentions légales">
    <S t="Éditeur"><p>Sixième Sens est éditée par {PUBLISHER}. Contact : {CONTACT}.</p></S>
    <S t="Anonymat de l'éditeur"><p>Conformément à la loi pour la confiance dans l'économie numérique (article 6, III, 2), l'éditeur, personne non professionnelle, a choisi de rester anonyme et a communiqué son identité aux hébergeurs ci-dessous.</p></S>
    <S t="Hébergement"><p>Site et serveur : Vercel Inc. (vercel.com). Base de données : Supabase (supabase.com), région Paris.</p></S>
  </Page>
);

const DeleteAccount = () => (
  <Page title="Supprimer mon compte">
    <S t="Depuis l'application">
      <p>Ouvre Sixième Sens, va dans Réglages puis touche « Tout supprimer ». Ton compte et toutes tes données (check-ins, proches, temps de focus) sont effacés définitivement.</p>
    </S>
    <S t="Sans accès à l'application">
      <p>Écris à {CONTACT} depuis l'adresse e-mail de ton compte. Ton compte et tes données seront supprimés dans un délai maximum de 30 jours.</p>
    </S>
  </Page>
);

export const LEGAL_ROUTES: Record<string, () => ReactElement> = {
  '/privacy': Privacy, '/terms': Terms, '/legal': Notice, '/delete-account': DeleteAccount,
};
