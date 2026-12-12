import { useEffect, useState } from 'react';
import { AboutFounderSection } from './components/AboutFounderSection';
import { AiTrainingBanner } from './components/AiTrainingBanner';
import { ArchitecturePhilosophy } from './components/ArchitecturePhilosophy';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ProductShowroom } from './components/ProductShowroom';
import { ServicesSection } from './components/ServicesSection';
import { PRODUCTS } from './data/catalog';
import type { InquiryPreset, ProductItem } from './types';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const jumpToContact = (preset: InquiryPreset) => {
    setInquiryPreset(preset);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-obsidian-950 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onBookDemo={() =>
          jumpToContact({
            inquiryType: 'Custom Software Development',
            targetName: 'Custom Mobile & Cloud SaaS Engineering',
          })
        }
      />

      <main>
        <HeroSection
          featuredProducts={PRODUCTS}
          onExploreProducts={jumpToProducts}
          onRequestCustom={() =>
            jumpToContact({
              inquiryType: 'Custom Software Development',
              targetName: 'Custom Mobile & Cloud SaaS Engineering',
            })
          }
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        <ProductShowroom
          onInspectProduct={(product) => setSelectedProduct(product)}
          onInquireProduct={(productName) =>
            jumpToContact({
              inquiryType: 'Deploy Existing Product',
              targetName: productName,
            })
          }
        />

        <ServicesSection
          onSelectService={(serviceTitle) =>
            jumpToContact({
              inquiryType: serviceTitle.includes('AI')
                ? 'AI Innovation & Training'
                : serviceTitle.includes('STEM')
                  ? 'STEM Publishing & Animation'
                  : 'Custom Software Development',
              targetName: serviceTitle,
            })
          }
        />

        <AiTrainingBanner
          onBookTraining={(trackName) =>
            jumpToContact({
              inquiryType: 'AI Innovation & Training',
              targetName: trackName,
            })
          }
        />

        <ArchitecturePhilosophy />

        <AboutFounderSection />

        <ContactSection preset={inquiryPreset} />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestDemo={(productName) =>
          jumpToContact({
            inquiryType: 'Deploy Existing Product',
            targetName: productName,
          })
        }
      />
    </div>
  );
}

export default App;
