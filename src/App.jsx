import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EditorialLookbook from './components/EditorialLookbook';
import CatalogSection from './components/CatalogSection';
import CustomJewelrySection from './components/CustomJewelrySection';
import ServicesSection from './components/ServicesSection';
import GoogleReviewsSection from './components/GoogleReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EditorialLookbook onSelectCategory={setActiveCategory} />
        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onInspectProduct={setSelectedProduct}
        />
        <CustomJewelrySection />
        <ServicesSection />
        <GoogleReviewsSection />
        <ContactSection />
      </main>
      <Footer />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
