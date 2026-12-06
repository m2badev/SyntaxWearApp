//
// SyntaxWearApp/src/App.tsx by M2BAdev Soluzioni
//
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Categories } from './components/Categories';

function App() {
  

  return (
    <>
    <Header />
    <main className="py-2">
      <Hero />
      <Categories />
    </main>
    </>
  )
}

export default App
// End of SyntaxWearApp/src/App.tsx