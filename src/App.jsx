import React, { useState } from 'react';
import BRAND from './config/brand';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsBento from './components/ProductsBento';
import ServicesAndApproach from './components/ServicesAndApproach';
import IdeaForm from './components/IdeaForm';
import Footer from './components/Footer';

export default function App() {
  const [category, setCategory] = useState(BRAND.categories[0]);
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductsBento />
        <ServicesAndApproach />
        <IdeaForm selectedCategory={category} onCategoryChange={setCategory} />
      </main>
      <Footer />
    </>
  );
}
