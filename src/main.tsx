import { Component, StrictMode, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

class Safety extends Component<{ children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="text-4xl">🌙</div>
        <h1 className="mt-3 text-xl font-bold">Oups, un souci est survenu</h1>
        <p className="mt-2 text-sm text-muted">Tes données sont en sécurité. Recharge la page pour continuer.</p>
        <button onClick={() => location.reload()} className="mt-5 rounded-xl bg-violet-600 px-5 py-2.5 font-semibold">Recharger</button>
      </main>
    );
  }
}

createRoot(document.getElementById('root')!).render(<StrictMode><Safety><App /></Safety></StrictMode>);
