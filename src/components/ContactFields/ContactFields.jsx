"use client";

import { useId } from "react";
import styles from "./ContactFields.module.css";

export default function ContactFields({ values, onChange }) {
  const id = useId();

  return (
    <div className={styles.fields}>
      <div className={styles.field}>
        <label htmlFor={`${id}-name`}>Full Name <span aria-hidden="true">*</span></label>
        <input id={`${id}-name`} name="name" type="text" autoComplete="name" placeholder="Enter full name" value={values?.name} onChange={onChange} minLength={2} required />
      </div>
      <div className={styles.field}>
        <label htmlFor={`${id}-phone`}>Phone Number <span aria-hidden="true">*</span></label>
        <div className={styles.phoneRow}>
          <span className={styles.countryCode} aria-label="India country code +91">IN +91</span>
          <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder="Enter phone" value={values?.phone} onChange={onChange} required />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor={`${id}-email`}>Email Address <span aria-hidden="true">*</span></label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="Enter email address" value={values?.email} onChange={onChange} required />
      </div>
    </div>
  );
}
