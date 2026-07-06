import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { TickerBar } from '@/components/layout/TickerBar';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TickerBar />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
