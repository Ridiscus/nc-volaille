import { Hero } from '@/sections/Hero';
import { Categories } from '@/sections/Categories';
import { FeaturedProducts } from '@/sections/FeaturedProducts';
import { HowItWorks } from '@/sections/HowItWorks';
import { MarketplacePreview } from '@/sections/MarketplacePreview';
import { Testimonials } from '@/sections/Testimonials';
import { CTABanner } from '@/sections/CTABanner';
import type { Product } from '@/types';

interface HomeProps {
  onAddToCart: (product: Product) => void;
}

export function Home({ onAddToCart }: HomeProps) {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts onAddToCart={onAddToCart} />
      <HowItWorks />
      <MarketplacePreview />
      <Testimonials />
      <CTABanner />
    </main>
  );
}
