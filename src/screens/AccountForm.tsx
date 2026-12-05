import { useState } from 'react';
import { sb } from '../cloud';
import { Button } from '../ui';
import { LEGAL_VERSION } from '../legal/Legal';

const fr = (m: string) =>
  /invalid login/i.test(m) ? 'E-mail ou mot de passe incorrect.'
  : /already registered/i.test(m) ? 'Un compte existe déjà avec cet e-mail. Connecte-toi.'
  : /password/i.test(m) ? 'Mot de passe trop court (8 caractères minimum).'
  : /not confirmed/i.test(m) ? "Ton e-mail n'est pas encore confirmé. Regarde ta boîte mail."
  : /rate|too many/i.test(m) ? 'Trop de tentatives. Réessaie dans quelques minutes.'
  : 'Impossible pour le moment. Réessaie.';

export default function AccountForm({ defaultName = '', onBack }: { defaultName?: string; onBack?: () => void }) {
  const [up, setUp] = useState(true);
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [name, setName] = useState(defaultName);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [consent, setConsent] = useState(false);

  const input = 'w-full rounded-xl border border-line bg-ink px-4 py-3 outline-none focus:border-violet-500';
  const ok = email.includes('@') && pw.length >= 8 && (!up || (name.trim().length > 0 && consent));

  const forgot = async () => {
    if (!email.includes('@')) return setMsg("Entre d'abord ton e-mail ci-dessus.");
    const { error } = await sb.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin });
    setMsg(error ? fr(error.message) : 'Si un compte existe avec cet e-mail, tu vas recevoir un lien pour choisir un nouveau mot de passe.');
  };

  const submit = async () => {
    setBusy(true); setMsg('');
    const r = up
      ? await sb.auth.signUp({ email: email.trim(), password: pw, options: { data: { name: name.trim(), consent_at: new Date().toISOString(), consent_version: LEGAL_VERSION } } })
      : await sb.auth.signInWithPassword({ email: email.trim(), password: pw });
    setBusy(false);
    if (r.error) return setMsg(fr(r.error.message));
    if (up && !r.data.session) setMsg('Compte créé. Confirme ton e-mail avec le lien que tu viens de recevoir, puis connecte-toi.');
    else setMsg('Connexion réussie, synchronisation…');
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2" role="group" aria-label="Mode">
        {[['Créer un compte', true], ['Me connecter', false]].map(([l, v]) => (
          <button key={String(l)} onClick={() => setUp(v as boolean)} aria-pressed={up === v}
            className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold ${up === v ? 'bg-violet-600' : 'border border-line text-muted'}`}>{l as string}</button>
        ))}
      </div>
      {up && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ton prénom" maxLength={30} aria-label="Prénom" className={input} />}
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="Ton e-mail" aria-label="E-mail" className={input} />
      <input value={pw} onChange={(e) => setPw(e.target.value)} type="password" autoComplete={up ? 'new-password' : 'current-password'} placeholder="Mot de passe (8 caractères minimum)" aria-label="Mot de passe" className={input} />
      {!up && <button type="button" onClick={forgot} className="text-left text-xs text-violet-300 underline">Mot de passe oublié ?</button>}
      {up && (
        <label className="flex items-start gap-2 text-xs text-muted">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-violet-500" />
          <span>J'ai 15 ans ou plus, j'ai lu la <a href="/privacy" target="_blank" className="text-violet-300 underline">politique de confidentialité</a> et les <a href="/terms" target="_blank" className="text-violet-300 underline">conditions</a>, et j'accepte que mes données de bien-être (scores de santé, etc.) soient enregistrées pour faire fonctionner l'app.</span>
        </label>
      )}
      {msg && <p role="status" className="text-sm text-muted">{msg}</p>}
      <div className="flex gap-2">
        <Button onClick={submit} disabled={!ok || busy}>{busy ? 'Un instant…' : up ? 'Créer mon compte' : 'Me connecter'}</Button>
        {onBack && <Button kind="ghost" onClick={onBack}>Retour</Button>}
      </div>
    </div>
  );
}

export function NewPassword({ onDone }: { onDone: () => void }) {
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    const { error } = await sb.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) setMsg(fr(error.message)); else onDone();
  };
  return (
    <main className="mx-auto min-h-dvh w-full max-w-md px-5 py-12">
      <h1 className="text-2xl font-extrabold tracking-tight">Nouveau mot de passe</h1>
      <p className="mt-2 text-sm text-muted">Choisis un mot de passe de 8 caractères minimum.</p>
      <input value={pw} onChange={(e) => setPw(e.target.value)} type="password" autoComplete="new-password" aria-label="Nouveau mot de passe"
        className="mt-5 w-full rounded-xl border border-line bg-ink px-4 py-3 outline-none focus:border-violet-500" />
      {msg && <p role="alert" className="mt-3 text-sm text-red-300">{msg}</p>}
      <div className="mt-4"><Button onClick={save} disabled={pw.length < 8 || busy}>{busy ? 'Un instant…' : 'Enregistrer'}</Button></div>
    </main>
  );
}
