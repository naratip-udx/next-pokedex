import { FavoritesStoreProvider } from '@/features/pokemon/providers/favorites-store-provider';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <FavoritesStoreProvider>
      <main>{children}</main>
    </FavoritesStoreProvider>
  );
}
