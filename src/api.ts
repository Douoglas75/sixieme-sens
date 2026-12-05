// Dans l'app des boutiques (Capacitor), le site n'est pas servi depuis le serveur :
// les appels /api doivent viser l'adresse publique du site.
export const SITE = 'https://sixieme-sens-blond.vercel.app';
export const isNative = () => !!(window as any).Capacitor?.isNativePlatform?.();
export const api = (path: string) => (isNative() ? SITE + path : path);
