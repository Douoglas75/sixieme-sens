import { useState, useEffect } from 'react';
import { Download, Trash2, Check } from 'lucide-react';
import { useApp, useApps, connectGoogle, demoState } from '../store';
import { Title, PANEL, Button, Toggle } from '../ui';
import { setReminder, reminderSupported } from '../reminder';
import { CONTACT } from '../legal/Legal';
import AccountForm from './AccountForm';

export default function Settings() {
  const { state, update, reset, account, sync, logout, wipeAll } = useApp();
  const [showAcc, setShowAcc] = useState(false);
  const { apps, refresh } = useApps();
  const [name, setName] = useState(state.name);
  const [msg, setMsg] = useState('');
  const [installEvt, setInstallEvt] = useState<any>(null);
  useEffect(() => {
    const h = (e: any) => { e.preventDefault(); setInstallEvt(e); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia('(display-mode: standalone)').matches;

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sixieme-sens-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
  };
  const google = async () => { const ok = await connectGoogle(); setMsg(ok ? 'Google est connecté.' : "La connexion n'a pas abouti."); refresh(); };
  const [remMsg, setRemMsg] = useState('');
  const applyRem = async (on: boolean, time: string) => {
    update({ reminder: { on, time } });
    const r = await setReminder(on, time);
    if (r === 'denied') { update({ reminder: { on: false, time } }); setRemMsg('Autorise les notifications dans les réglages de ton téléphone.'); } else setRemMsg('');
  };
  const wipe = async () => {
    if (!confirm(account ? 'Supprimer ton compte et toutes tes données ? Cette action est définitive.' : 'Supprimer toutes tes données sur cet appareil ?')) return;
    const r = await wipeAll();
    if (r === 'partial') alert('Tes données sont supprimées. Pour supprimer aussi ton compte, écris à ' + CONTACT + '.');
  };

  const soon = ['Google Maps et trafic', 'Banque (finance)', 'Objets connectés'];

  return (
    <>
      <Title>Réglages</Title>

      <section className={`${PANEL} mx-5 p-4`}>
        <label htmlFor="pname" className="text-sm font-semibold">Ton prénom</label>
        <div className="mt-2 flex gap-2">
          <input id="pname" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} className="min-w-0 flex-1 rounded-xl border border-line bg-ink px-4 py-2.5 outline-none focus:border-violet-500" />
          <Button onClick={() => name.trim() && update({ name: name.trim() })}>Enregistrer</Button>
        </div>
      </section>

      <h2 className="mt-2 px-5 text-lg font-bold">Compte</h2>
      <section className={`${PANEL} mx-5 mb-4 mt-2 p-4`}>
        {account ? (
          <>
            <div className="font-semibold">{account.email}</div>
            <p className="mt-1 text-sm text-muted">
              {sync === 'syncing' ? 'Synchronisation…' : sync === 'ok' ? 'Données sauvegardées dans le cloud.' : sync === 'error' ? 'Synchronisation impossible pour le moment. Tes données restent sur ce téléphone.' : 'Connecté.'}
            </p>
            <div className="mt-3"><Button kind="ghost" onClick={() => logout()}>Me déconnecter</Button></div>
          </>
        ) : state.mode === 'demo' ? (
          <p className="text-sm text-muted">Quitte la démo pour créer un compte.</p>
        ) : showAcc ? (
          <AccountForm defaultName={state.name} onBack={() => setShowAcc(false)} />
        ) : (
          <>
            <div className="font-semibold">Sauvegarde ton hexagone</div>
            <p className="mt-1 text-sm text-muted">Crée un compte pour retrouver tes données sur tous tes appareils.</p>
            <div className="mt-3"><Button onClick={() => setShowAcc(true)}>Créer un compte</Button></div>
          </>
        )}
      </section>

      {!standalone && (installEvt || isIOS) && (
        <section className={`${PANEL} mx-5 mb-4 p-4`}>
          <div className="font-semibold">Installe Sixième Sens</div>
          <p className="mt-1 text-sm text-muted">
            {installEvt ? "Ajoute l'app à ton écran d'accueil pour l'ouvrir en un geste." : "Sur iPhone : touche le bouton Partager, puis « Sur l'écran d'accueil »."}
          </p>
          {installEvt && <div className="mt-3"><Button onClick={() => installEvt.prompt()}>Installer</Button></div>}
        </section>
      )}

      <h2 className="mt-6 px-5 text-lg font-bold">Connexions</h2>
      <div className={`${PANEL} mx-5 mt-2 divide-y divide-line`}>
        <div className="flex items-center gap-3 p-4">
          <div className="flex-1"><div className="font-semibold">Google</div><div className="text-xs text-muted">Agenda et activité Fit, lecture seule</div></div>
          {apps.google ? <span className="flex items-center gap-1 text-sm text-emerald-400"><Check size={16} />Connecté</span> : <span className="text-sm text-muted">Bientôt</span>}
        </div>
        <div className="flex items-center gap-3 p-4">
          <div className="flex-1"><div className="font-semibold">Météo</div><div className="text-xs text-muted">Utilisée à ta demande depuis l'accueil</div></div>
          <span className={`text-sm ${apps.weather ? 'text-emerald-400' : 'text-muted'}`}>{apps.weather ? 'Prête' : 'Non configurée'}</span>
        </div>
        {soon.map((s) => (
          <div key={s} className="flex items-center gap-3 p-4"><div className="flex-1 font-semibold text-muted">{s}</div><span className="text-sm text-muted">Bientôt</span></div>
        ))}
      </div>
      {msg && <p role="status" className="mx-5 mt-2 text-sm text-muted">{msg}</p>}

      <h2 className="mt-6 px-5 text-lg font-bold">Données</h2>
      <div className="mx-5 mt-2 flex flex-wrap gap-2">
        <Button kind="ghost" onClick={exportData}><Download className="mr-1 inline" size={14} />Exporter mes données</Button>
        {state.mode === 'demo' && <Button kind="ghost" onClick={() => reset()}>Quitter la démo</Button>}
        <Button kind="danger" onClick={wipe}><Trash2 className="mr-1 inline" size={14} />Tout supprimer</Button>
      </div>
      <h2 className="mt-6 px-5 text-lg font-bold">Rappel quotidien</h2>
      <section className={`${PANEL} mx-5 mt-2 p-4`}>
        {reminderSupported() ? (
          <>
            <div className="flex items-center gap-3">
              <div className="flex-1"><div className="font-semibold">Rappel de check-in</div><div className="text-xs text-muted">Une notification chaque jour à l'heure choisie.</div></div>
              <Toggle on={state.reminder.on} onChange={(v) => applyRem(v, state.reminder.time)} label="Rappel quotidien" />
            </div>
            <input type="time" value={state.reminder.time} aria-label="Heure du rappel" onChange={(e) => applyRem(state.reminder.on, e.target.value)}
              className="mt-3 rounded-xl border border-line bg-ink px-4 py-2.5" />
            {remMsg && <p role="status" className="mt-2 text-xs text-amber-200">{remMsg}</p>}
          </>
        ) : (
          <p className="text-sm text-muted">Les rappels quotidiens sont disponibles dans l'app Android et iPhone des boutiques. Ici, ta « priorité du jour » te rappelle ton check-in à chaque ouverture.</p>
        )}
      </section>

      <h2 className="mt-6 px-5 text-lg font-bold">À propos</h2>
      <section className={`${PANEL} mx-5 mt-2 space-y-3 p-4 text-sm leading-relaxed text-muted`}>
        <p className="font-semibold text-white">Sixième Sens, c'est ton assistant de vie.</p>
        <p>Dans la vie, il y a six choses importantes : ta santé, ton argent, tes proches, ta tête, ton travail et tes papiers. On y pense rarement toutes en même temps, et on réagit souvent trop tard.</p>
        <p>Chaque jour, tu réponds à quelques questions en 30 secondes. L'app te montre comment tu vas sur un seul dessin : ton hexagone. Si quelque chose va moins bien, elle te prévient et te propose une petite action simple.</p>
        <p>Tes infos restent sur ton téléphone. Tu peux les exporter ou tout effacer quand tu veux. Rien n'est vendu.</p>
        <p>Sixième Sens est tout nouveau (version 0.1, bêta). Dis-nous ce que tu en penses, ça nous aide à l'améliorer.</p>
      </section>
      <nav className="mx-5 mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-violet-300">
        <a href="/privacy">Confidentialité</a><a href="/terms">Conditions</a><a href="/legal">Mentions légales</a><a href="/delete-account">Supprimer mon compte</a>
      </nav>
    </>
  );
}
