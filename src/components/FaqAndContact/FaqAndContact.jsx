"use client";
import ContactFields from "@/components/ContactFields/ContactFields";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import TurnstileField from "@/components/TurnstileField/TurnstileField";
import { markFormSubmitted } from "@/utils/formSubmission";
import styles from "./FaqAndContact.module.css";
import { homeFaqData } from "@/data/homeFaqData";

const createInitialFormData = () => ({
  name: "",
  phone: "",
  email: "",
  renderedAt: Date.now(),
  cfTurnstileToken: "",
});

export default function FAQContactSection() {
  const router = useRouter();
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [activeIndex, setActiveIndex] = useState(null);
  const [formData, setFormData] = useState(createInitialFormData);
  const [status, setStatus] = useState({ message: "", type: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTurnstileVerify = useCallback((token) => {
    setFormData((current) => ({ ...current, cfTurnstileToken: token }));
  }, []);

  const validateForm = () => {
    const phoneRegex = /^[6-9]\d{9}$/;
    const phoneDigits = formData.phone.replace(/\D/g, "");
    const normalizedPhone = phoneDigits.length === 12 && phoneDigits.startsWith("91")
      ? phoneDigits.slice(2)
      : phoneDigits.length === 11 && phoneDigits.startsWith("0")
        ? phoneDigits.slice(1)
        : phoneDigits;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) return "Full name is required.";
    if (!phoneRegex.test(normalizedPhone)) return "Enter a valid Indian phone number.";
    if (!emailRegex.test(formData.email)) return "Enter a valid email address.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus({ message: "", type: "" });

    const error = validateForm();
    if (error) {
      setIsSubmitting(false);
      setStatus({ message: error, type: "error" });
      setTimeout(() => setStatus({ message: "", type: "" }), 10000);
      return;
    }

    try {
      const res = await fetch("/api/home-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          submittedPage: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });

      if (res.ok) {
        setStatus({ message: "Redirecting to confirmation...", type: "success" });
        setFormData(createInitialFormData());
        markFormSubmitted();
        router.push("/thank-you");
      } else {
        setStatus({
          message: "We could not submit this request. Please try again.",
          type: "error",
        });
      }
    } catch {
      setStatus({
        message: "We could not submit this request. Please try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
    setTimeout(() => setStatus({ message: "", type: "" }), 10000);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.faq}>
          <h2 className={styles.heading}>Frequently Asked Questions</h2>
          <div className={styles.accordion}>
            {homeFaqData.map((faq, index) => (
              <div key={faq.question} className={styles.accordionItem}>
                <button
                  type="button"
                  className={`${styles.accordionHeader} ${activeIndex === index ? styles.active : ""}`}
                  onClick={() => toggleAccordion(index)}
                >
                  {faq.question}
                  <span className={styles.icon}>{activeIndex === index ? "-" : "+"}</span>
                </button>
                <div className={`${styles.accordionContent} ${activeIndex === index ? styles.open : ""}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.contact}>
          <h2 className={styles.heading}>Get in Touch</h2>
          <form className={styles.form} onSubmit={handleSubmit}>
            <ContactFields values={formData} onChange={handleChange} />

            <TurnstileField siteKey={turnstileSiteKey} onVerify={handleTurnstileVerify} />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Enquiry"}
            </button>

            {status.message && (
              <p className={`${styles.statusMessage} ${status.type === "success" ? styles.success : styles.error}`}>
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
