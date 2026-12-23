import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ReservationSection from './components/ReservationSection';
import EditorialLookbook from './components/EditorialLookbook';
import CatalogSection from './components/CatalogSection';
import CustomJewelrySection from './components/CustomJewelrySection';
import ServicesSection from './components/ServicesSection';
import GoogleReviewsSection from './components/GoogleReviewsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import LegalModal from './components/LegalModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [legalDoc, setLegalDoc] = useState(null);

  return (
    <>
      <Navbar />
      <main id="contenido-principal">
        <Hero />
        <ReservationSection onOpenLegal={setLegalDoc} />
        <EditorialLookbook onSelectCategory={setActiveCategory} />
        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onInspectProduct={setSelectedProduct}
        />
        <CustomJewelrySection />
        <ServicesSection />
        <GoogleReviewsSection />
        <FaqSection />
        <ContactSection onOpenLegal={setLegalDoc} />
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
