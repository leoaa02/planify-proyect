import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import AppPreview from './components/AppPreview';
import Testimonial from './components/Testimonial';
import BetaForm from './components/BetaForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <AppPreview />
        <Testimonial />
        <BetaForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
