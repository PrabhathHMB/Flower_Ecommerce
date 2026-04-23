'use client';

import React from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.imageWrapper}>
        <Image 
          src="/images/hero.png" 
          alt="Lanka Bloom Luxury Bouquet" 
          fill
          priority
          className={styles.image}
        />
        <div className={styles.overlay}></div>
      </div>
      
      <div className={styles.content}>
        <span className={styles.badge}>Fresh from Lankan Gardens</span>
        <h1 className={styles.title}>
          Elegance in <br /> <span>Every Bloom</span>
        </h1>
        <p className={styles.description}>
          Experience the finest curation of tropical and seasonal flowers in Sri Lanka. 
          Handcrafted bouquets for your most precious moments.
        </p>
        <div className={styles.cta}>
          <button className={styles.primaryBtn}>Shop Now</button>
          <button className={styles.secondaryBtn}>View Collections</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
