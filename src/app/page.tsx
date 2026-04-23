import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'Royal Crimson Roses',
    price: 8500,
    image: '/images/roses.png',
    category: 'Best Seller',
  },
  {
    id: '2',
    name: 'Majestic Tropical Orchids',
    price: 12000,
    image: '/images/orchids.png',
    category: 'Exotic',
  },
  {
    id: '3',
    name: 'White Lilies Box',
    price: 9500,
    image: '/images/hero.png', // Using hero as placeholder for lilies
    category: 'Elegant',
  },
  {
    id: '4',
    name: 'Mixed Garden Bouquet',
    price: 7500,
    image: '/images/hero.png',
    category: 'Fresh',
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <Hero />
      
      <section className={styles.featured}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.subtitle}>Curated Collections</span>
            <h2 className={styles.title}>Featured Floral Designs</h2>
            <div className={styles.divider}></div>
          </div>
          
          <div className={styles.grid}>
            {MOCK_PRODUCTS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          <div className={styles.more}>
            <button className={styles.viewMoreBtn}>View All Products</button>
          </div>
        </div>
      </section>

      <section className={styles.about}>
        <div className={styles.container}>
          <div className={styles.aboutContent}>
            <h2>Handpicked with Passion</h2>
            <p>
              At Lanka Bloom, we believe every flower tells a story. 
              Our blooms are sourced daily from local growers across the island, 
              ensuring your arrangements arrive with the highest level of freshness and care.
            </p>
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>100+</span>
                <span className={styles.statLabel}>Flower Varieties</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>Same Day</span>
                <span className={styles.statLabel}>Express Delivery</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>Premium</span>
                <span className={styles.statLabel}>Gift Wrapping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <h3>Lanka Bloom</h3>
              <p>Premium floral experiences delivered to your doorstep in Sri Lanka.</p>
            </div>
            <div className={styles.footerLinks}>
              <h4>Customer Care</h4>
              <ul>
                <li>Track Order</li>
                <li>Delivery Info</li>
                <li>Refund Policy</li>
                <li>Care Guide</li>
              </ul>
            </div>
            <div className={styles.footerContact}>
              <h4>Visit Us</h4>
              <p>123 Floral Avenue, Colombo 07, Sri Lanka</p>
              <p>+94 11 234 5678</p>
              <p>hello@lankabloom.lk</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>&copy; 2024 Lanka Bloom. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
