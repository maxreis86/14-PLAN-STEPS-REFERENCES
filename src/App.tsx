import { Footer } from './components/layout/Footer';
import { MobileRsvpBar } from './components/layout/MobileRsvpBar';
import { SkipLink } from './components/layout/SkipLink';
import { TopNav } from './components/layout/TopNav';
import { LiveRegionProvider } from './components/primitives/LiveRegion';
import { ConfirmarPresenca } from './components/sections/ConfirmarPresenca';
import { Countdown } from './components/sections/Countdown';
import { Faq } from './components/sections/Faq';
import { Fornecedores } from './components/sections/Fornecedores';
import { Hero } from './components/sections/Hero';
import { ListaPresentes } from './components/sections/ListaPresentes';
import { Local } from './components/sections/Local';
import { NossaHistoria } from './components/sections/NossaHistoria';
import { Padrinhos } from './components/sections/Padrinhos';
import { PreWedding } from './components/sections/PreWedding';

export default function App() {
  return (
    <LiveRegionProvider>
      <SkipLink />
      <TopNav />
      <main>
        <Hero />
        <Countdown />
        <NossaHistoria />
        <PreWedding />
        <Local />
        <Padrinhos />
        <Fornecedores />
        <ListaPresentes />
        <ConfirmarPresenca />
        <Faq />
      </main>
      <Footer />
      <MobileRsvpBar />
    </LiveRegionProvider>
  );
}
