"use client";
import styles from "./AboutSection.module.css";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const images = [
  "/assets/images/about/about2.webp",
  "/assets/images/about/about2.webp",
  "/assets/images/about/about2.webp",
];

export default function About() {
  return (
    <section className={styles.aboutSection}>
      <div className={styles.container}>
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>What Drives Ideas2Invest?</h2>
          <p>
            At Ideas2Invest, we are dedicated to helping you make the most of
            your financial journey.
          </p>
          <p>
            Our team provides product information and distribution support.
            Contact us for help with documentation and transaction processes.
          </p>
          <p>
            Explore mutual fund features, investment risks and transaction processes.
            Our team provides product information and distribution support.
          </p>
          <p>
            Ideas2Invest supports investors with product information, documentation and transaction assistance.
          </p>
          <Link href="https://ideas2invest.wealthmagic.in/" className={styles.ctaBtn}>Open Free Account Now</Link>
        </motion.div>

        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            slidesPerView={1}
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <Image
                  src={img}
                  alt={`About Slide ${index + 1}`}
                  width={450}
                  height={400}
                  className={styles.slideImage}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
