"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IoMdClose, IoMdSearch } from "react-icons/io";
import { fundCategories } from "@/data/mutualFunds";
import styles from "./ExploreFunds.module.css";

const ExploreMutualFunds = () => {
  const [activeCategory, setActiveCategory] = useState(fundCategories[0].id);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [funds, setFunds] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const fundsPerPage = 10;
  const formatReturn = (value) =>
    typeof value === "number" && Number.isFinite(value) ? `${value.toFixed(2)}%` : "N/A";

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let pending = false;
    setFunds([]);
    setMetadata(null);
    setLoading(true);
    setError("");
    const load = async () => {
      if (pending) return;
      pending = true;
      try {
        const response = await fetch(`/api/explore-funds?category=${encodeURIComponent(activeCategory)}`, { signal: controller.signal });
        const result = await response.json();
        if (!response.ok || !Array.isArray(result.funds)) throw new Error(result.error || "Fund data is temporarily unavailable.");
        if (active) {
          setFunds(result.funds);
          setMetadata(result);
          setError("");
        }
      } catch {
        if (active) setError("Fund data is temporarily unavailable. Please try again.");
      } finally {
        pending = false;
        if (active) setLoading(false);
      }
    };
    load();
    const interval = setInterval(load, 15 * 60 * 1000);
    return () => { active = false; controller.abort(); clearInterval(interval); };
  }, [activeCategory, retry]);

  const filteredFunds = funds.filter(
    (fund) =>
      fund.category === activeCategory &&
      fund.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredFunds.length / fundsPerPage);
  const displayedFunds = filteredFunds.slice(
    (currentPage - 1) * fundsPerPage,
    currentPage * fundsPerPage
  );

  const updateCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setCurrentPage(1);
  };

  const updateSearch = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  return (
    <div id="explore-funds" className={styles.container}>
      <h2 className={styles.heading}>Explore Top Mutual Funds</h2>
      <p className={styles.dataSummary}>Selected Regular Growth plans. Figures update automatically from published data; this is not a market-wide ranking.</p>

      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Search Fund name..."
          value={searchQuery}
          onChange={(event) => updateSearch(event.target.value)}
          className={styles.searchBar}
          aria-label="Search mutual funds by name"
        />
        {searchQuery ? (
          <button
            type="button"
            className={styles.clearIcon}
            onClick={() => updateSearch("")}
            aria-label="Clear fund search"
          >
            <IoMdClose />
          </button>
        ) : (
          <span className={styles.searchIcon}>
            <IoMdSearch />
          </span>
        )}
      </div>

      <div className={styles.wrapper}>
        <aside className={styles.sidebar}>
          <h3 className={styles.sidebarTitle}>Categories</h3>
          <div className={styles.categories}>
            {fundCategories.map((category) => (
              <button
                type="button"
                key={category.id}
                className={`${styles.categoryItem} ${
                  activeCategory === category.id ? styles.active : ""
                }`}
                onClick={() => updateCategory(category.id)}
                aria-pressed={activeCategory === category.id}
              >
                <img src={category.icon} alt={category.name} />
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </aside>

        <div className={styles.panel} aria-busy={loading}>
          {metadata && <p className={styles.dataStatus}>
            NAV dates: {[...new Set(funds.map(fund => fund.navDate))].sort().join(", ")}
            {metadata.aumPeriod ? ` · Avg AUM: ${metadata.aumPeriod}` : " · Avg AUM unavailable"}
            {metadata.stale ? " · Showing the last available published data" : ""}
          </p>}
          {error && <div className={styles.feedback} role="alert">{error} <button type="button" onClick={() => setRetry(value => value + 1)}>Try again</button></div>}
          <div className={styles.headerRow}>
            <span>Fund Name</span>
            <span title="Quarterly average assets for the displayed plan and option, in rupees crore">Avg AUM (Cr)</span>
            <span>1Y Return</span>
            <span>3Y CAGR</span>
            <span>5Y CAGR</span>
          </div>
          <p className={styles.mobileHint}>Swipe across to see all figures.</p>

          {displayedFunds.map((fund, index) => (
            <motion.div
              className={styles.fundRow}
              key={fund.schemeCode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className={styles.fundName}>
                <div className={styles.nameWithLogo}>
                  <img src={fund.logo} alt={fund.name} className={styles.fundLogo} />
                  <div>
                    <div className={styles.fundTitle}>{fund.name}</div>
                    <div className={styles.fundType}>NAV ₹{fund.nav.toFixed(4)} · {fund.navDate}</div>
                  </div>
                </div>
              </div>

              <span>
                {typeof fund.averageAumCr === "number" ? `₹${fund.averageAumCr.toLocaleString("en-IN", { maximumFractionDigits: 2 })}` : "N/A"}
              </span>
              <span className={fund.returns["1Y"] < 0 ? styles.negative : undefined} title="1-year absolute NAV return">{formatReturn(fund.returns["1Y"])}</span>
              <span className={fund.returns["3Y"] < 0 ? styles.negative : undefined} title="3-year annualised NAV return; N/A means insufficient history">{formatReturn(fund.returns["3Y"])}</span>
              <span className={fund.returns["5Y"] < 0 ? styles.negative : undefined} title="5-year annualised NAV return; N/A means insufficient history">{formatReturn(fund.returns["5Y"])}</span>
            </motion.div>
          ))}

          {loading && <p className={styles.feedback} role="status">Loading the latest published fund data...</p>}
          {!loading && !error && !displayedFunds.length && <p className={styles.feedback}>No funds match your search in this category.</p>}
          {!!metadata?.unavailableCount && <p className={styles.dataStatus}>Some schemes are temporarily unavailable and have been omitted.</p>}

          {totalPages > 1 && (
            <div className={styles.pagination}>
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  type="button"
                  key={index + 1}
                  onClick={() => setCurrentPage(index + 1)}
                  className={currentPage === index + 1 ? styles.activePage : ""}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className={styles.methodology}>
        Returns are calculated from <a href="https://www.mfapi.in/docs/" target="_blank" rel="noopener noreferrer">MFAPI NAV history</a> as of each fund’s NAV date: 1Y is absolute; 3Y and 5Y are annualised (CAGR). N/A means insufficient history or unavailable data. Avg AUM is <a href="https://www.amfiindia.com/aum-data/average-aum" target="_blank" rel="noopener noreferrer">AMFI’s quarterly average</a> for the displayed plan/option, not current scheme-wide assets. Minimum SIP amounts must be checked with the AMC. Past performance does not guarantee future returns.
      </p>
    </div>
  );
};

export default ExploreMutualFunds;
