"use client";
import ContactFields from "@/components/ContactFields/ContactFields";
import ContactCards from "@/components/ContactCards/ContactCards";

import React, { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import TurnstileField from "@/components/TurnstileField/TurnstileField";
import { markFormSubmitted } from "@/utils/formSubmission";
import styles from "./CeoAndContact.module.css";

const ceoQuotes = [
  {
    name: "Anju Bansal",
    title: "Founder & Managing Director",
    img: "/assets/images/team/anju-bansal-passport.jpg",
    quote:
      "With over two decades of experience, I believe financial freedom is the true empowerment we provide to our clients.",
  },
  {
    name: "Deepak Sooden",
    title: "Founder & Managing Director",
    img: "/assets/images/team/deepak-sooden-passport.jpg",
    quote:
      "Our mission is to make investments simple, accessible, and impactful for every individual we serve.",
  },
];

const createInitialFormData = () => ({
  name: "",
  email: "",
  phone: "",
  renderedAt: Date.now(),
  cfTurnstileToken: "",
});

const ContactSection = () => {
  const router = useRouter();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [formData, setFormData] = useState(createInitialFormData);
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTurnstileVerify = useCallback((token) => {
    setFormData((current) => ({ ...current, cfTurnstileToken: token }));
  }, []);

  const validateForm = () => {
    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = formData.phone.replace(/\D/g, "");
    const normalizedPhone = phoneDigits.length === 12 && phoneDigits.startsWith("91")
      ? phoneDigits.slice(2)
      : phoneDigits.length === 11 && phoneDigits.startsWith("0")
        ? phoneDigits.slice(1)
        : phoneDigits;

    if (!formData.name.trim()) return "Full name is required.";
    if (!emailRegex.test(formData.email)) return "Enter a valid email address.";
    if (!phoneRegex.test(normalizedPhone)) return "Enter a valid Indian phone number.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setStatus(validationError);
      return;
    }

    setIsSubmitting(true);
    setStatus("Sending...");

    try {
      const res = await fetch("/api/contact-page", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          submittedPage: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("Redirecting to confirmation...");
        setFormData(createInitialFormData());
        markFormSubmitted();
        router.push("/thank-you");
      } else {
        setStatus(data.error || "We could not submit this request. Please try again.");
      }
    } catch {
      setStatus("We could not submit this request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.container} aria-labelledby="contact-section-heading">
      <div className={styles.detailsSection}>
        <div className={styles.introduction}>
          <p className={styles.eyebrow}>HERE TO HELP</p>
          <h2 id="contact-section-heading">Let’s start a conversation</h2>
          <p>Send us an enquiry, email our team or visit our office in New Delhi.</p>
        </div>
        <ContactCards stacked />
      </div>
      {/* <div className={styles.ceoSection}>
        <h3 className={styles.ceoHeading}>From Founder's Desk</h3>
        <Swiper
          loop
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          modules={[Pagination, Autoplay]}
        >
          {ceoQuotes.map((ceo) => (
            <SwiperSlide key={ceo.name}>
              <div className={styles.ceoCard}>
                <span className={`${styles.decorShape} ${styles.topLeft}`} />
                <div className={styles.ceoImageWrapper}>
                  <img src={ceo.img} alt={ceo.name} className={styles.ceoImage} />
                </div>
                <h4 className={styles.ceoName}>{ceo.name}</h4>
                <p className={styles.ceoTitle}>{ceo.title}</p>
                <p className={styles.ceoQuote}>"{ceo.quote}"</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div> */}

      <div className={styles.formSection}>
        <h3>Contact Our Team</h3>
        <p className={styles.formIntro}>Share your details and our team will get in touch.</p>
        <form className={styles.form} onSubmit={handleSubmit}>
            <ContactFields values={formData} onChange={handleChange} />

          <TurnstileField siteKey={turnstileSiteKey} onVerify={handleTurnstileVerify} />

          <button type="submit" className={styles.btn} disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Enquiry"}
          </button>
          {status && <p className={styles.status}>{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
