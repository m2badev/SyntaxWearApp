//
// SyntaxWearApp App.tsx by M2BAdev Soluzioni
//
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer'

function App() {
  

  return (
    <>
    <Header />
    <main className="py-2">
      <Hero />
      <Categories />
      <Gallery />
    </main>
    <Footer />
    </>
  )
}

export default App
// End of SyntaxWearApp App.tsx