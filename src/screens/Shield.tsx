import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Moon } from 'lucide-react';
import { useApp, isoDay } from '../store';
import { Title, PANEL, Toggle } from '../ui';

// L'état du minuteur vit hors du composant : il continue si tu changes d'onglet ou verrouilles l'écran
const T = { endAt: 0, minutes: 25 };
const remaining = () => Math.max(0, Math.ceil((T.endAt - Date.now()) / 1000));

export default function Focus() {
  const { state, update } = useApp();
  const [minutes, setMinutes] = useState(T.minutes);
  const [left, setLeft] = useState(() => (T.endAt ? remaining() : T.minutes * 60));
  const [run, setRun] = useState(() => T.endAt > Date.now());

  const finish = () => {
    const m = T.minutes;
    T.endAt = 0;
    setRun(false); setLeft(m * 60);
    navigator.vibrate?.([200, 100, 200]);
    update((s) => {
      const t = isoDay();
      return { focus: { date: t, minutes: (s.focus.date === t ? s.focus.minutes : 0) + m } };
    });
  };

  useEffect(() => { if (T.endAt && T.endAt <= Date.now()) finish(); }, []);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => {
      const l = remaining();
      if (l <= 0 && T.endAt) { clearInterval(t); finish(); } else setLeft(l);
    }, 500);
    return () => clearInterval(t);
  }, [run]);

  const start = () => { T.endAt = Date.now() + left * 1000; setRun(true); };
  const pause = () => { setLeft(remaining()); T.endAt = 0; setRun(false); };
  const pick = (m: number) => { T.minutes = m; T.endAt = 0; setMinutes(m); setLeft(m * 60); setRun(false); };
  const reset = () => { T.endAt = 0; setRun(false); setLeft(minutes * 60); };

  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  const today = state.focus.date === isoDay() ? state.focus.minutes : 0;

  return (
    <>
      <Title sub="Des sessions courtes pour protéger ton attention.">Bouclier</Title>
      <section className={`${PANEL} mx-5 p-6 text-center`}>
        <div className="font-mono text-6xl font-bold tabular-nums">{mm}:{ss}</div>
        <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Durée">
          {[15, 25, 45].map((m) => (
            <button key={m} onClick={() => pick(m)} aria-pressed={minutes === m}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${minutes === m ? 'bg-violet-600' : 'border border-line text-muted'}`}>{m} min</button>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-4">
          <button onClick={reset} aria-label="Réinitialiser" className="grid h-12 w-12 place-items-center rounded-full border border-line"><RotateCcw size={18} /></button>
          <button onClick={run ? pause : start} aria-label={run ? 'Pause' : 'Démarrer'} className="grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-ink">
            {run ? <Pause /> : <Play />}
          </button>
        </div>
        <p className="mt-5 text-sm text-muted">Focus aujourd'hui : <b className="text-white">{today} min</b></p>
      </section>

      <div className={`${PANEL} mx-5 mt-4 flex items-center gap-3 p-4`}>
        <Moon className="text-indigo-300" />
        <div className="flex-1"><div className="font-semibold">Mode nuit</div><div className="text-xs text-muted">Teinte chaude pour reposer les yeux avant de dormir.</div></div>
        <Toggle on={state.nightMode} onChange={(v) => update({ nightMode: v })} label="Mode nuit" />
      </div>
      <p className="mx-5 mt-4 text-xs text-muted">L'alerte anti-scroll demande l'app mobile native : elle viendra plus tard.</p>
    </>
  );
}
