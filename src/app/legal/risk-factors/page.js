import Link from 'next/link';
import Topbar from '@/components/Topbar/Topbar';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import LegalLayout from '@/components/LegalLayout/LegalLayout';
import { mutualFundRiskFactors } from '@/data/mutualFundRiskFactors';
import seoData from '@/data/seoData';
import { createPageMetadata } from '@/utils/metadata';
import styles from './risk-factors.module.css';

export const metadata = createPageMetadata(seoData['/legal/risk-factors']);

function RiskList({ items }) {
  if (!items) return null;
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>
          {Array.isArray(item) ? <><strong>{item[0]}.</strong> {item[1]}</> : item}
        </li>
      ))}
    </ul>
  );
}

export default function RiskFactorsPage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <main>
        <LegalLayout
          className={styles.page}
          title="Mutual Fund Risk Factors"
          subtitle="What to know before you invest in mutual funds."
        >
          <article className={styles.article} aria-label="Mutual fund risk disclosure">
            <p className={styles.updated}>Last updated: <time dateTime="2026-12-04">4 December 2026</time></p>
            <div className={styles.notice}>
              <strong>Your investment can rise or fall.</strong>
              <p>Mutual funds carry risk. Returns are not assured, and you may get back less than you invest.</p>
            </div>
            <p>This page explains some important risks in plain language. Read the Scheme Information Document (SID), Statement of Additional Information (SAI) and Key Information Memorandum (KIM) of the specific scheme before investing. This summary does not cover every risk or replace those documents.</p>

            <nav className={styles.contents} aria-label="On this page">
              <h2>On this page</h2>
              <ol>
                {mutualFundRiskFactors.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.heading.replace(/^\d+\. /, '')}</a></li>)}
                <li><a href="#before-you-invest">Before you invest</a></li>
                <li><a href="#regulatory-references">Regulatory references</a></li>
              </ol>
            </nav>

            {mutualFundRiskFactors.map(section => (
              <section key={section.id} id={section.id} className={styles.section}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
                <RiskList items={section.items} />
                {section.subsections?.map(subsection => (
                  <div key={subsection.heading}>
                    <h3>{subsection.heading}</h3>
                    {subsection.paragraphs?.map(text => <p key={text}>{text}</p>)}
                    <RiskList items={subsection.items} />
                    {subsection.after && <p>{subsection.after}</p>}
                  </div>
                ))}
              </section>
            ))}

            <section id="before-you-invest" className={styles.section}>
              <h2>Before you invest</h2>
              <ul>
                <li>Read the latest SID, SAI and KIM, including the scheme’s Risk-o-meter and investment objective.</li>
                <li>Check the exit load, lock-in, maturity conditions, costs and restrictions on withdrawals.</li>
                <li>Consider how long you can stay invested, your need for access to money and how much of a fall in value you can accept.</li>
                <li>Check the AMC’s current notices and disclosures for changes affecting your scheme.</li>
              </ul>
              <p>If you need clarification about scheme information or the investment process, email <a href="mailto:info@ideas2invest.in">info@ideas2invest.in</a> before investing.</p>
            </section>

            <section id="regulatory-references" className={styles.section}>
              <h2>Regulatory references</h2>
              <p>The regulatory details above were checked on 4 December 2026 against the following SEBI publications. Requirements can change; refer to the latest applicable rules, scheme documents and AMC notices.</p>
              <ul>
                <li><a href="https://www.sebi.gov.in/sebi_data/attachdocs/mar-2026/1774024028162.pdf" target="_blank" rel="noopener noreferrer">SEBI Master Circular for Mutual Funds, 20 March 2026 (PDF)</a> — paragraphs 5.3 and 5.5 on redemption restrictions and segregated portfolios.</li>
                <li><a href="https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792659909505.pdf" target="_blank" rel="noopener noreferrer">SEBI (Mutual Funds) Regulations, 2026, amended up to 10 October 2026 (PDF)</a> — regulations 36–38 on winding up.</li>
              </ul>
              <p>Also read our <Link href="/legal/disclaimer">Disclaimer</Link> and <Link href="/legal/investor-grievance">Investor Grievance Redressal</Link> information.</p>
            </section>

            <div className={styles.notice}>
              <p><strong>Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</strong></p>
              <p>Past performance may or may not be sustained in future.</p>
            </div>
            <p className={styles.identity}>Ideas2Invest | AMFI-registered Mutual Fund &amp; SIF Distributor | ARN-113588</p>
          </article>
        </LegalLayout>
      </main>
      <Footer />
    </>
  );
}
