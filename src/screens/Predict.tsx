import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { DOMAINS, DomainId, useApp, fmtDay, weekly } from '../store';
import { Title, PANEL, Empty } from '../ui';

export default function Predict() {
  const { state } = useApp();
  const [sel, setSel] = useState<'all' | DomainId>('all');
  const data = state.checkins.slice(-14).map((c) => ({ date: fmtDay(c.date, { day: '2-digit', month: '2-digit' }), ...c.scores }));
  const wk = weekly(state.checkins);
  const shown = sel === 'all' ? DOMAINS : DOMAINS.filter((d) => d.id === sel);

  let trend = '';
  if (sel !== 'all' && state.checkins.length >= 2) {
    const vals = state.checkins.map((c) => c.scores[sel]);
    const last = vals[vals.length - 1];
    const prev = vals.slice(0, -1);
    const diff = last - prev.reduce((a, b) => a + b, 0) / prev.length;
    trend = Math.abs(diff) < 0.5 ? 'Stable par rapport à ta moyenne.' : diff > 0 ? `En hausse de ${diff.toFixed(1)} point(s) par rapport à ta moyenne.` : `En baisse de ${Math.abs(diff).toFixed(1)} point(s) par rapport à ta moyenne.`;
  }

  return (
    <>
      <Title sub="L'évolution de tes six sens au fil des jours.">Tendances</Title>
      <div className="flex gap-2 overflow-x-auto px-5 pb-3" role="group" aria-label="Domaine">
        <button onClick={() => setSel('all')} aria-pressed={sel === 'all'} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${sel === 'all' ? 'bg-violet-600' : 'border border-line text-muted'}`}>Tous</button>
        {DOMAINS.map((d) => (
          <button key={d.id} onClick={() => setSel(d.id)} aria-pressed={sel === d.id} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${sel === d.id ? 'bg-violet-600' : 'border border-line text-muted'}`}>{d.emoji} {d.label}</button>
        ))}
      </div>

      {wk && (
        <section className={`${PANEL} mx-5 mb-4 p-4`} aria-label="Bilan de la semaine">
          <div className="text-xs font-semibold text-violet-300">Ton bilan de la semaine</div>
          <div className="mt-1 text-2xl font-extrabold">
            {wk.total.toFixed(1)}<span className="text-sm font-semibold text-muted"> / 10 de moyenne</span>
          </div>
          {wk.prevTotal !== null && (
            <p className="text-sm text-muted">
              {Math.abs(wk.total - wk.prevTotal) < 0.2 ? 'Stable par rapport à la semaine dernière.'
                : wk.total > wk.prevTotal ? `En hausse de ${(wk.total - wk.prevTotal).toFixed(1)} point(s) par rapport à la semaine dernière.`
                : `En baisse de ${(wk.prevTotal - wk.total).toFixed(1)} point(s) par rapport à la semaine dernière.`}
            </p>
          )}
          <ul className="mt-3 space-y-1 text-sm">
            <li>💪 Point fort : {wk.best.d.emoji} {wk.best.d.label} ({wk.best.v.toFixed(1)})</li>
            <li>🌱 À soigner : {wk.worst.d.emoji} {wk.worst.d.label} ({wk.worst.v.toFixed(1)})</li>
          </ul>
          <p className="mt-2 text-xs text-muted">Calculé sur {wk.n} check-ins des 7 derniers jours.</p>
        </section>
      )}

      {data.length < 2 ? (
        <Empty icon="📈" title="Les tendances arrivent" text="Fais un check-in chaque jour : la courbe apparaît dès le deuxième jour." />
      ) : (
        <section className={`${PANEL} mx-5 p-3`}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#262650" vertical={false} />
                <XAxis dataKey="date" stroke="#9a9ac4" fontSize={11} />
                <YAxis domain={[0, 10]} stroke="#9a9ac4" fontSize={11} />
                <Tooltip contentStyle={{ background: '#12122b', border: '1px solid #262650', borderRadius: 12 }} />
                {shown.map((d) => <Line key={d.id} type="monotone" dataKey={d.id} name={d.label} stroke={d.color} strokeWidth={sel === 'all' ? 1.75 : 3} dot={false} />)}
              </LineChart>
            </ResponsiveContainer>
          </div>
          {trend && <p className="px-2 pb-1 pt-2 text-sm text-muted">{trend}</p>}
        </section>
      )}

      <div className={`${PANEL} mx-5 mt-4 p-4`}>
        <div className="font-semibold">Analyse de liens et de textes</div>
        <p className="mt-1 text-sm text-muted">Vérifier la fiabilité d'un article ou repérer un contenu retouché par IA. Disponible dans une prochaine version.</p>
      </div>
    </>
  );
}
