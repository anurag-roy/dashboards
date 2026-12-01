import Image from 'next/image';
import { ArrowDownIcon, ArrowUpIcon, ArrowUpRightIcon } from 'lucide-react';

import { PolishPreview, StackPreview } from '@/app/showcase/feature-details';
import { ResponsivePreview, ThemePreview } from '@/app/showcase/feature-scenes';
import { ProductScene } from '@/app/showcase/product-scenes';
import { productOrder, products, templatePrice, type Product } from '@/app/showcase/products';
import { siteConfig } from '@/app/siteConfig';
import { ThemeSwitcher } from '@/app/theme-switcher';
import { buttonVariants } from '@workspace/ui/components/button';
import { cn } from '@workspace/ui/lib/utils';

export default function Home() {
  return (
    <div className='showcase' id='top'>
      <header className='showcase-header'>
        <div className='showcase-wrap showcase-header-inner'>
          <a href={siteConfig.baseLinks.home} className='showcase-brand'>
            <Image src='/logos/dashboards.svg' width={30} height={30} alt='' />
            Dashboards
          </a>
          <nav aria-label='Dashboards' className='showcase-nav'>
            {productOrder.map((product) => (
              <a href={`#${product}`} key={product}>
                {products[product].name}
              </a>
            ))}
          </nav>
          <ThemeSwitcher />
        </div>
      </header>

      <main>
        <section className='showcase-wrap showcase-hero' aria-labelledby='hero-title'>
          <div className='showcase-intro'>
            <h1 id='hero-title'>
              Dashboard templates <em>for real work.</em>
            </h1>
            <p>{siteConfig.description}</p>
            <a href='#collection' data-slot='button' className={cn(buttonVariants({ size: 'lg' }), 'showcase-explore')}>
              Browse templates <ArrowDownIcon data-icon='inline-end' aria-hidden='true' />
            </a>
          </div>
        </section>

        <section className='showcase-wrap showcase-collection' id='collection' aria-labelledby='collection-title'>
          <h2 className='showcase-section-title showcase-collection-heading' id='collection-title'>
            Choose a template
          </h2>
          <div className='showcase-products'>
            {productOrder.map((product) => (
              <ProductCard key={product} product={product} />
            ))}
          </div>
        </section>

        <section className='showcase-wrap showcase-build' aria-labelledby='build-title'>
          <h2 className='showcase-section-title showcase-collection-heading' id='build-title'>
            Built into every template
          </h2>
          <div className='showcase-build-details'>
            <article className='showcase-feature showcase-feature-wide'>
              <div className='showcase-feature-copy'>
                <h3>Layouts that adapt</h3>
                <p>
                  Desktop tables become touch-friendly cards on smaller screens, with the details still close at hand.
                </p>
              </div>
              <ResponsivePreview />
            </article>
            <article className='showcase-feature'>
              <div className='showcase-feature-copy'>
                <h3>Reusable components</h3>
                <p>Forms, charts, and menus share a design system. Theme tokens give each template its own look.</p>
              </div>
              <ThemePreview />
            </article>
            <article className='showcase-feature'>
              <div className='showcase-feature-copy'>
                <h3>Modern tech stack</h3>
                <p>See how the app framework, interface components, charts, and tables fit together.</p>
              </div>
              <StackPreview />
            </article>
            <article className='showcase-feature showcase-feature-wide'>
              <div className='showcase-feature-copy'>
                <h3>Polished interactions</h3>
                <p>
                  Visible keyboard focus, readable status labels in light and dark mode, and subtle feedback on clicks
                  and taps.
                </p>
              </div>
              <PolishPreview />
            </article>
          </div>
        </section>
      </main>

      <footer className='showcase-wrap showcase-footer'>
        <a href={siteConfig.baseLinks.home} className='showcase-brand'>
          <Image src='/logos/dashboards.svg' width={26} height={26} alt='' />
          Dashboards
        </a>
        <a href='#top' data-slot='button' className={buttonVariants({ variant: 'ghost' })}>
          Back to top <ArrowUpIcon data-icon='inline-end' aria-hidden='true' />
        </a>
      </footer>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { name, category, description, href } = products[product];

  return (
    <article id={product} className='showcase-product' data-product={product} aria-labelledby={`${product}-title`}>
      <ProductScene product={product} />
      <div className='showcase-product-copy'>
        <div className='showcase-product-heading'>
          <div className='showcase-product-identity'>
            <ProductLogo product={product} />
            <div>
              <h3 id={`${product}-title`}>{name}</h3>
              <small>{category}</small>
            </div>
          </div>
          <span className='showcase-price'>{templatePrice}</span>
        </div>
        <p>{description}</p>
        <a
          href={href}
          target='_blank'
          rel='noreferrer'
          aria-label={`View ${name} demo`}
          data-slot='button'
          className={cn(buttonVariants(), 'showcase-product-link')}
        >
          View demo
          <ArrowUpRightIcon data-icon='inline-end' aria-hidden='true' />
        </a>
      </div>
    </article>
  );
}

function ProductLogo({ product }: { product: Product }) {
  return (
    <span className='showcase-product-logo'>
      <Image src={`/logos/${product}-light.svg`} width={36} height={36} alt='' className='dark:hidden' />
      <Image src={`/logos/${product}-dark.svg`} width={36} height={36} alt='' className='hidden dark:block' />
    </span>
  );
}
