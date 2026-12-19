"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import tickerConfig from "@/data/tickerFunds.cjs";
import styles from "./TickerStrip.module.css";

const { tickerFunds, parseFundQuote } = tickerConfig;
const navFormat = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 4, maximumFractionDigits: 4 });

export default function TickerStrip() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let pending = false;
    let controller;

    const refresh = async () => {
      if (pending) return;
      pending = true;
      controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const quotes = await Promise.all(tickerFunds.map(async (fund) => {
          try {
            const response = await fetch(`https://api.mfapi.in/mf/${fund.schemeCode}/latest`, { signal: controller.signal });
            if (!response.ok) return null;
            return parseFundQuote(fund, await response.json());
          } catch {
            return null;
          }
        }));
        if (active) {
          setItems(quotes.filter(Boolean));
          setLoading(false);
        }
      } finally {
        clearTimeout(timeout);
        pending = false;
      }
    };

    refresh();
    const interval = setInterval(refresh, 5 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(interval);
      controller?.abort();
    };
  }, []);

  return (
    <div className={styles.tickerWrapper} role="region" aria-label="Mutual fund NAVs, Regular Growth plans" tabIndex={0}>
      {items.length ? (
        <div className={styles.ticker}>
          {[0, 1].map(copy => (
            <div key={copy} className={styles.tickerGroup} aria-hidden={copy === 1 ? true : undefined}>
              {items.map(item => (
                <div key={item.schemeCode} className={styles.tickerItem}>
                  <div className={styles.logoBlock}>
                    {item.logo && <Image src={item.logo} alt="" width={24} height={24} className={styles.logo} />}
                    <span className={styles.symbol} title={item.name}>{item.name.replace(/\s*-\s*Regular Plan\s*-\s*Growth(?: Option)?\s*$/i, '')}</span>
                  </div>
                  <div className={styles.quoteRow}><span className={styles.navLabel}>NAV</span><strong className={styles.nav}>₹{navFormat.format(item.nav)}</strong><span className={styles.navDate}>· {item.date}</span></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.loadingStrip} role="status">
          {loading ? "Fetching latest mutual fund NAVs..." : "Mutual fund NAVs are temporarily unavailable."}
        </div>
      )}
    </div>
  );
}
