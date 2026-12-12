import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { TrainingPage } from './pages/TrainingPage';
import { navigate, useRoute } from './router';
import type { InquiryPreset } from './types';

export function App() {
  const route = useRoute();
  const [isDark, setIsDark] = useState(false);
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const openContact = (preset: InquiryPreset) => {
    setInquiryPreset(preset);
    navigate('/contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-dosagel-paper text-dosagel-ink dark:bg-dosagel-darkBg dark:text-[#EDF0ED] transition-colors duration-200">
      <Navbar
        route={route}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="flex-1">
        {route.page === 'home' && <HomePage />}
        {route.page === 'products' && <ProductsPage />}
        {route.page === 'product-detail' && (
          <ProductDetailPage
            productId={route.productId}
            onRequestDemo={(productName) =>
              openContact({
                inquiryType: 'Deploy Existing Product',
                targetName: productName,
              })
            }
          />
        )}
        {route.page === 'services' && (
          <ServicesPage
            onScopeService={(serviceTitle) =>
              openContact({
                inquiryType: serviceTitle.includes('STEM')
                  ? 'STEM Publishing & Media'
                  : 'Custom Software Engineering',
                targetName: serviceTitle,
              })
            }
          />
        )}
        {route.page === 'training' && (
          <TrainingPage
            onBookTraining={(trackName) =>
              openContact({
                inquiryType: 'Dosagel Training & Enablement',
                targetName: trackName,
              })
            }
          />
        )}
        {route.page === 'about' && <AboutPage />}
        {route.page === 'contact' && <ContactPage preset={inquiryPreset} />}
      </main>

      <Footer isDark={isDark} />
    </div>
  );
}

export default App;
