import { isNative } from './api';

export const reminderSupported = () => isNative();

// Rappel quotidien : notification locale programmée sur le téléphone (fonctionne hors ligne)
export async function setReminder(on: boolean, time: string): Promise<'ok' | 'denied' | 'unsupported'> {
  if (!isNative()) return 'unsupported';
  const { LocalNotifications } = await import('@capacitor/local-notifications');
  await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
  if (!on) return 'ok';
  const perm = await LocalNotifications.requestPermissions();
  if (perm.display !== 'granted') return 'denied';
  const [hour, minute] = time.split(':').map(Number);
  await LocalNotifications.schedule({
    notifications: [{
      id: 1,
      title: 'Ton check-in du jour',
      body: '30 secondes pour mettre à jour tes six sens.',
      schedule: { on: { hour, minute }, allowWhileIdle: true },
    }],
  });
  return 'ok';
}
