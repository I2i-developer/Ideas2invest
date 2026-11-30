'use client';
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FloatingWhatsApp.module.css";
import visibility from "@/config/siteFeatures.cjs";

export default function FloatingWhatsApp({
    phone = "9711119175",
    message = "Hi Ideas2Invest, I want to know more about investments.",
    companyName = "Ideas2Invest"
}) {
    const [hover, setHover] = useState(false);

    if (!visibility.siteFeatures.publicPhoneNumbers) return null;

    const digits = String(phone).replace(/\D/g, "");
    const finalMessage = `${message}\n\n— Sent from ${companyName} Website`;
    const waLink = `https://wa.me/${digits}?text=${encodeURIComponent(finalMessage)}`;

    return (
        <div className={styles.container}>
            <a
                className={styles.link}
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                aria-label="Chat with us on WhatsApp"
            >
                <motion.div
                    className={styles.pulseWrapper}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                    {/* pulsing rings */}
                    <span className={styles.pulse} />
                    <span className={`${styles.pulse} ${styles.pulse2}`} />

                    {/* main icon circle */}
                    <div className={styles.iconCircle}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="35px" height="35px" viewBox="0 0 24 24" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd" d="M3.50002 12C3.50002 7.30558 7.3056 3.5 12 3.5C16.6944 3.5 20.5 7.30558 20.5 12C20.5 16.6944 16.6944 20.5 12 20.5C10.3278 20.5 8.77127 20.0182 7.45798 19.1861C7.21357 19.0313 6.91408 18.9899 6.63684 19.0726L3.75769 19.9319L4.84173 17.3953C4.96986 17.0955 4.94379 16.7521 4.77187 16.4751C3.9657 15.176 3.50002 13.6439 3.50002 12ZM12 1.5C6.20103 1.5 1.50002 6.20101 1.50002 12C1.50002 13.8381 1.97316 15.5683 2.80465 17.0727L1.08047 21.107C0.928048 21.4637 0.99561 21.8763 1.25382 22.1657C1.51203 22.4552 1.91432 22.5692 2.28599 22.4582L6.78541 21.1155C8.32245 21.9965 10.1037 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5ZM14.2925 14.1824L12.9783 15.1081C12.3628 14.7575 11.6823 14.2681 10.9997 13.5855C10.2901 12.8759 9.76402 12.1433 9.37612 11.4713L10.2113 10.7624C10.5697 10.4582 10.6678 9.94533 10.447 9.53028L9.38284 7.53028C9.23954 7.26097 8.98116 7.0718 8.68115 7.01654C8.38113 6.96129 8.07231 7.046 7.84247 7.24659L7.52696 7.52195C6.76823 8.18414 6.3195 9.2723 6.69141 10.3741C7.07698 11.5163 7.89983 13.314 9.58552 14.9997C11.3991 16.8133 13.2413 17.5275 14.3186 17.8049C15.1866 18.0283 16.008 17.7288 16.5868 17.2572L17.1783 16.7752C17.4313 16.5691 17.5678 16.2524 17.544 15.9269C17.5201 15.6014 17.3389 15.308 17.0585 15.1409L15.3802 14.1409C15.0412 13.939 14.6152 13.9552 14.2925 14.1824Z" fill="#F0F0F0" />
                        </svg>
                    </div>
                </motion.div>

                {/* tooltip */}
                <AnimatePresence>
                    {hover && (
                        <motion.div
                            className={styles.tooltip}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -8 }}
                            transition={{ duration: 0.16 }}
                        >
                            <div className={styles.tooltipTitle}>Chat with us on WhatsApp</div>
                            <div className={styles.tooltipSub}>Tap to start a conversation</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </a>
        </div>
    );
}
