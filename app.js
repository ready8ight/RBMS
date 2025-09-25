import React, { useState, useEffect } from "react";
import { ChevronDown, Plus, Minus, ArrowRight } from "lucide-react";

const RBMSHomepage = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);

  const styles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      overflow-x: hidden;
    }

    :root {
      --color-brand-gold: #CEB477;
      --color-ink-800: #323232;
      --color-ink-780: #333333;
      --color-neutral-sand: #DCDBD0;
      --color-neutral-100: #F2F2F2;
      --color-warm-50: #F4F3F1;
      --color-white: #FFFFFF;
      --color-black: #000000;
      
      --font-heading: Georgia, serif;
      --font-body: "Red Hat Display", -apple-system, BlinkMacSystemFont, sans-serif;
      
      --fs-display: clamp(2.5rem, 2rem + 2vw, 4rem);
      --fs-h1: clamp(3rem, 2rem + 3.125vw, 5rem);
      --fs-h2: clamp(2.2rem, 1.6875rem + 1.0547vw, 3.375rem);
      --fs-h3: clamp(1.4rem, 1rem + 0.625vw, 2rem);
      --fs-body: clamp(0.9rem, 0.5625rem + 0.3516vw, 1.125rem);
      
      --space-1: 4px;
      --space-2: 8px;
      --space-3: 12px;
      --space-4: 16px;
      --space-5: 20px;
      --space-6: 24px;
      --space-8: 32px;
      --space-10: 40px;
      --space-12: 48px;
      --space-13: 52px;
      --space-16: 64px;
      --space-20: 80px;
      --space-24: 96px;
      --space-27: 108px;
      --space-32: 128px;
    }

    /* Animation Keyframes */
    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideRight {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes popIn {
      from {
        opacity: 0;
        transform: scale(0.8);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes blurFocus {
      from {
        opacity: 0;
        filter: blur(20px);
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        filter: blur(0);
        transform: translateY(0);
      }
    }

    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    body {
      font-family: var(--font-body);
      color: var(--color-ink-800);
      background-color: var(--color-white);
      line-height: 1.6;
    }

    .container {
      max-width: 1536px;
      margin: 0 auto;
      padding: 0 var(--space-5);
    }

    /* Line Button Style */
    .btn-line {
      background: transparent;
      color: var(--color-ink-800);
      padding: var(--space-3) var(--space-8);
      border: 1px solid var(--color-ink-800);
      text-decoration: none;
      font-weight: 500;
      font-size: 16px;
      transition: all 0.3s ease;
      display: inline-block;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      cursor: pointer;
    }

    .btn-line:hover {
      background: var(--color-ink-800);
      color: var(--color-warm-50);
    }

    .btn-line-primary {
      background: var(--color-ink-800);
      color: var(--color-warm-50);
      padding: var(--space-4) var(--space-10);
      border: 1px solid var(--color-ink-800);
      text-decoration: none;
      font-weight: 500;
      font-size: 18px;
      transition: all 0.3s ease;
      display: inline-block;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
    }

    .btn-line-primary:hover {
      background: var(--color-brand-gold);
      border-color: var(--color-brand-gold);
    }

    /* Utility Navigation Bar with Animations */
    .utility-nav {
      background: var(--color-warm-50);
      padding: var(--space-3) 0;
    }

    .utility-nav .container {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: var(--space-6);
    }

    .utility-nav a {
      color: var(--color-ink-800);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: color 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      opacity: 0;
      animation: slideDown 0.4s ease forwards;
    }

    .utility-nav a:nth-child(1) { animation-delay: 0.2s; }
    .utility-nav a:nth-child(2) { animation-delay: 0.3s; }
    .utility-nav a:nth-child(3) { animation-delay: 0.4s; }
    .utility-nav a:nth-child(4) { animation-delay: 0.5s; }

    .utility-nav a:hover {
      color: var(--color-brand-gold);
    }

    .utility-nav .phone {
      font-weight: 600;
      color: var(--color-ink-800);
    }

    .utility-nav .btn-schedule-top {
      background: transparent;
      color: var(--color-ink-800);
      padding: var(--space-2) var(--space-5);
      border: 1px solid var(--color-ink-800);
      font-weight: 500;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .utility-nav .btn-schedule-top:hover {
      background: var(--color-ink-800);
      color: var(--color-warm-50);
    }

    /* Header & Main Navigation with Animations */
    .header {
      background: var(--color-warm-50);
      padding: var(--space-4) 0;
      position: sticky;
      top: 0;
      z-index: 1000;
      border-bottom: 1px solid var(--color-ink-800);
    }

    .header .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-family: var(--font-heading);
      font-size: 32px;
      font-weight: 500;
      color: var(--color-ink-800);
      text-decoration: none;
      letter-spacing: -0.5px;
      opacity: 0;
      animation: popIn 0.5s ease 0.6s forwards;
    }

    .main-nav {
      display: flex;
      gap: var(--space-10);
      align-items: center;
    }

    .main-nav a {
      color: var(--color-ink-800);
      text-decoration: none;
      font-size: var(--fs-body);
      font-weight: 400;
      padding: var(--space-2) var(--space-4);
      position: relative;
      transition: color 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      opacity: 0;
      animation: slideRight 0.4s ease forwards;
    }

    .main-nav a:nth-child(1) { animation-delay: 0.7s; }
    .main-nav a:nth-child(2) { animation-delay: 0.8s; }
    .main-nav a:nth-child(3) { animation-delay: 0.9s; }
    .main-nav a:nth-child(4) { animation-delay: 1.0s; }
    .main-nav a:nth-child(5) { animation-delay: 1.1s; }
    .main-nav a:nth-child(6) { animation-delay: 1.2s; }

    .main-nav a:hover {
      color: var(--color-brand-gold);
    }

    /* Hero Section with Animations */
    .hero {
      background: var(--color-warm-50);
      padding: 0 0 var(--space-20) 0;
      text-align: center;
      position: relative;
    }

    .hero-content {
      position: relative;
      padding-top: calc(360px + var(--space-10));
    }

    .hero h1 {
      font-family: var(--font-heading);
      font-size: var(--fs-display);
      font-weight: 300;
      color: var(--color-ink-800);
      margin-bottom: var(--space-6);
      line-height: 1.2;
      letter-spacing: -0.5px;
      max-width: 1000px;
      margin-left: auto;
      margin-right: auto;
      text-transform: uppercase;
      opacity: 0;
      animation: blurFocus 0.8s ease 1.3s forwards;
    }

    .hero h1 .gold {
      color: var(--color-brand-gold);
    }

    .hero .subheading {
      font-size: 20px;
      color: var(--color-ink-780);
      max-width: 800px;
      margin: 0 auto var(--space-10);
      line-height: 1.5;
      opacity: 0;
      animation: blurFocus 0.8s ease 1.5s forwards;
    }

    .hero-image-placeholder {
      width: 100%;
      height: 360px;
      background: var(--color-neutral-sand);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-ink-780);
      font-size: 18px;
      overflow: hidden;
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      opacity: 0;
      animation: fadeIn 1.2s ease 0.3s forwards;
    }

    .hero-image-placeholder img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 5%;
      filter: grayscale(100%);
    }

    .hero-cta {
      display: flex;
      gap: var(--space-5);
      justify-content: center;
      margin-bottom: var(--space-10);
      position: relative;
      z-index: 1;
      opacity: 0;
      animation: fadeUp 0.6s ease 2s forwards;
    }

    .trust-bar {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: var(--space-12);
      padding: var(--space-6) 0;
      opacity: 0;
      animation: fadeUp 0.6s ease 2.2s forwards;
    }

    .trust-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-2);
      color: var(--color-ink-780);
    }

    .trust-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--space-2);
    }

    .trust-icon svg {
      width: 100%;
      height: 100%;
      stroke: var(--color-ink-800);
      fill: none;
      stroke-width: 1.5;
    }

    .trust-label {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      text-align: center;
    }

    /* Services Section */
    .services {
      padding: var(--space-20) 0;
      background: var(--color-warm-50);
    }

    .section-header {
      text-align: center;
      margin-bottom: var(--space-16);
    }

    .section-header h2 {
      font-family: var(--font-heading);
      font-size: var(--fs-h2);
      font-weight: 400;
      color: var(--color-ink-800);
      margin-bottom: var(--space-4);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-8);
      margin-bottom: var(--space-10);
    }

    .service-card {
      background: transparent;
      padding: var(--space-8);
      text-align: center;
      transition: all 0.3s ease;
      border: 1px solid var(--color-ink-800);
      position: relative;
    }

    .service-card:hover {
      transform: translateY(-4px);
      border-color: var(--color-brand-gold);
    }

    .service-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto var(--space-4);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .service-icon svg {
      width: 100%;
      height: 100%;
      stroke: var(--color-brand-gold);
      fill: none;
      stroke-width: 1.5;
    }

    .service-card h3 {
      font-family: var(--font-heading);
      font-size: 24px;
      font-weight: 400;
      color: var(--color-ink-800);
      margin-bottom: var(--space-3);
    }

    .service-card p {
      color: var(--color-ink-780);
      font-size: var(--fs-body);
      line-height: 1.6;
      margin-bottom: var(--space-4);
    }

    .service-card a {
      color: var(--color-brand-gold);
      text-decoration: none;
      font-weight: 600;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: color 0.3s ease;
    }

    .service-card a:hover {
      color: var(--color-ink-800);
    }

    /* Why Choose Section */
    .why-choose {
      background: var(--color-white);
      padding: var(--space-20) 0 0 0;
    }

    .why-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-16);
      text-align: center;
      margin-bottom: var(--space-16);
    }

    .why-item {
      padding: var(--space-8);
    }

    .why-number {
      font-family: var(--font-heading);
      font-size: 80px;
      font-weight: 300;
      color: var(--color-brand-gold);
      line-height: 1;
      margin-bottom: var(--space-4);
    }

    .why-item h3 {
      font-family: var(--font-heading);
      font-size: 28px;
      font-weight: 400;
      color: var(--color-ink-800);
      margin-bottom: var(--space-3);
    }

    .why-item p {
      color: var(--color-ink-780);
      font-size: var(--fs-body);
    }

    /* Full Width Hero Image */
    .hero-image-full {
      width: 100vw;
      height: 400px;
      background: var(--color-neutral-sand);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-ink-780);
      font-size: 24px;
      border-top: 1px solid var(--color-ink-800);
      border-bottom: 1px solid var(--color-ink-800);
      overflow: hidden;
      position: relative;
      left: 50%;
      right: 50%;
      margin-left: -50vw;
      margin-right: -50vw;
    }

    .hero-image-full img,
    .hero-image-placeholder img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: grayscale(100%);
    }

    /* Process Section */
    .process {
      background: var(--color-neutral-sand);
      padding: var(--space-20) 0;
    }

    .process-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 var(--space-5);
    }

    .process-steps {
      margin-top: var(--space-16);
    }

    .process-step {
      display: grid;
      grid-template-columns: 150px 1fr;
      gap: var(--space-16);
      position: relative;
      margin-bottom: var(--space-12);
      padding-bottom: var(--space-12);
      border-bottom: 1px solid var(--color-ink-800);
    }

    .process-step:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }

    .step-number {
      font-family: var(--font-heading);
      font-size: 72px;
      font-weight: 300;
      color: var(--color-brand-gold);
      line-height: 1;
    }

    .step-content h3 {
      font-family: var(--font-heading);
      font-size: 32px;
      font-weight: 400;
      color: var(--color-ink-800);
      margin-bottom: var(--space-4);
      text-transform: capitalize;
    }

    .step-content p {
      color: var(--color-ink-780);
      font-size: var(--fs-body);
      line-height: 1.8;
    }

    .step-content ul {
      margin-top: var(--space-4);
      padding-left: 20px;
    }

    .step-content li {
      color: var(--color-ink-780);
      font-size: var(--fs-body);
      margin-bottom: 8px;
      list-style: none;
      position: relative;
      padding-left: 20px;
    }

    .step-content li:before {
      content: "•";
      color: var(--color-brand-gold);
      font-weight: bold;
      position: absolute;
      left: 0;
    }

    /* Industries Section */
    .industries {
      background: var(--color-warm-50);
      padding: var(--space-20) 0;
    }

    .industries-list {
      max-width: 1400px;
      margin: 0 auto;
    }

    .industry-item {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-20);
      align-items: center;
      padding: var(--space-16) 0;
      border-top: 1px solid var(--color-ink-800);
    }

    .industry-item:last-child {
      border-bottom: 1px solid var(--color-ink-800);
    }

    .industry-name {
      font-family: var(--font-body);
      font-size: 36px;
      font-weight: 300;
      color: var(--color-ink-800);
      text-transform: uppercase;
      letter-spacing: 1px;
      line-height: 1.2;
    }

    .industry-description {
      color: var(--color-ink-780);
      font-size: var(--fs-body);
      line-height: 1.8;
      padding-left: var(--space-12);
    }

    /* News Section */
    .news {
      background: var(--color-neutral-sand);
      padding: var(--space-20) 0;
    }

    .news-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-12);
      padding-bottom: var(--space-6);
      border-bottom: 1px solid var(--color-ink-800);
    }

    .news-header h2 {
      font-family: var(--font-heading);
      font-size: var(--fs-h2);
      font-weight: 400;
      color: var(--color-ink-800);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .news-header p {
      color: var(--color-ink-780);
      font-size: 18px;
      max-width: 600px;
      line-height: 1.6;
    }

    .news-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-8);
      margin-bottom: var(--space-12);
    }

    .news-category {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: var(--space-8);
    }

    .news-icon {
      width: 80px;
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--space-4);
      border: 1px solid var(--color-ink-800);
      background: transparent;
    }

    .news-icon svg {
      width: 48px;
      height: 48px;
      stroke: var(--color-ink-800);
      fill: none;
      stroke-width: 1.5;
    }

    .news-category h3 {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 400;
      color: var(--color-ink-800);
      margin-bottom: var(--space-3);
      text-transform: capitalize;
    }

    .news-category p {
      color: var(--color-ink-780);
      font-size: 14px;
      line-height: 1.6;
      margin-bottom: var(--space-6);
      min-height: 60px;
    }

    .news-view-btn {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-3) var(--space-6);
      border: 1px solid var(--color-ink-800);
      background: transparent;
      color: var(--color-ink-800);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;
    }

    .news-view-btn:hover {
      background: var(--color-ink-800);
      color: var(--color-warm-50);
    }

    .news-view-btn svg {
      width: 16px;
      height: 16px;
      stroke: currentColor;
      stroke-width: 2;
    }

    /* Testimonials */
    .testimonials {
      background: var(--color-white);
      padding: var(--space-20) 0;
    }

    .testimonials-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-8);
      margin-top: var(--space-12);
    }

    .testimonial-card {
      background: var(--color-warm-50);
      padding: var(--space-8);
      border-radius: 3px;
      position: relative;
    }

    .quote-mark {
      font-size: 48px;
      color: var(--color-brand-gold);
      line-height: 1;
      margin-bottom: var(--space-4);
      font-family: Georgia, serif;
    }

    .testimonial-text {
      color: var(--color-ink-780);
      font-size: var(--fs-body);
      font-style: italic;
      margin-bottom: var(--space-5);
      line-height: 1.8;
    }

    .testimonial-author {
      font-weight: 600;
      color: var(--color-ink-800);
      margin-bottom: var(--space-1);
    }

    .testimonial-company {
      color: var(--color-ink-780);
      font-size: 14px;
    }

    .disclaimer {
      text-align: center;
      margin-top: var(--space-6);
      font-size: 12px;
      color: var(--color-ink-780);
      font-style: italic;
    }

    /* FAQ Section */
    .faq {
      background: var(--color-warm-50);
      padding: var(--space-20) 0;
    }

    .faq-list {
      max-width: 900px;
      margin: 0 auto;
      margin-top: var(--space-12);
    }

    .faq-item {
      background: transparent;
      margin-bottom: var(--space-4);
      border: 1px solid var(--color-ink-800);
    }

    .faq-question {
      padding: var(--space-6);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: background 0.3s ease;
    }

    .faq-question:hover {
      background: var(--color-white);
    }

    .faq-question h3 {
      font-family: var(--font-body);
      font-size: 20px;
      font-weight: 500;
      color: var(--color-ink-800);
    }

    .faq-toggle {
      color: var(--color-ink-800);
      font-size: 24px;
      transition: transform 0.3s ease;
    }

    .faq-answer {
      padding: 0 var(--space-6) var(--space-6) var(--space-6);
      color: var(--color-ink-780);
      font-size: var(--fs-body);
      line-height: 1.8;
    }

    /* Final CTA Section */
    .final-cta {
      background: var(--color-neutral-100);
      padding: var(--space-32) 0;
      text-align: center;
    }

    .final-cta h2 {
      font-family: var(--font-heading);
      font-size: var(--fs-h1);
      font-weight: 300;
      color: var(--color-ink-800);
      margin-bottom: var(--space-10);
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    .cta-btn-container {
      display: inline-block;
    }

    /* Footer */
    .footer {
      background: var(--color-ink-800);
      color: var(--color-warm-50);
      padding: var(--space-27) 0 var(--space-5) 0;
      border-top: 1px solid var(--color-ink-800);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: var(--space-10);
      margin-bottom: var(--space-16);
    }

    .footer-column h3 {
      font-family: var(--font-heading);
      font-size: 18px;
      font-weight: 400;
      margin-bottom: var(--space-5);
      color: var(--color-brand-gold);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .footer-column a {
      display: block;
      color: var(--color-warm-50);
      text-decoration: none;
      padding: var(--space-2) 0;
      font-size: 15px;
      transition: color 0.3s ease;
    }

    .footer-column a:hover {
      color: var(--color-brand-gold);
    }

    .footer-bottom {
      padding-top: var(--space-8);
      border-top: 1px solid rgba(244, 243, 241, 0.1);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .footer-bottom p {
      font-size: 14px;
      opacity: 0.8;
    }

    .footer-legal a {
      color: var(--color-warm-50);
      text-decoration: none;
      margin-left: var(--space-5);
      font-size: 14px;
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div className="utility-nav">
        <div className="container">
          <a href="#">CLIENT LOGIN</a>
          <a href="#">PAY INVOICE</a>
          <a href="tel:8067443333" className="phone">
            (806) 744-3333
          </a>
          <a href="#" className="btn-schedule-top">
            SCHEDULE CONSULTATION
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container">
          <a href="/" className="logo">
            RBMS
          </a>
          <nav className="main-nav">
            <a href="/">HOME</a>
            <a href="/services">SERVICES</a>
            <a href="/industries">INDUSTRIES</a>
            <a href="/about">ABOUT</a>
            <a href="/resources">RESOURCES</a>
            <a href="/contact">CONTACT</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image-placeholder">
          <img
            src="https://i.imgur.com/WpMkt6w.jpeg"
            alt="RBMS LLP Building"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="container">
          <div className="hero-content">
            <h1>
              TURN FINANCIAL COMPLEXITY INTO{" "}
              <span className="gold">CONFIDENT</span> DECISIONS
            </h1>
            <p className="subheading">
              Full-service accounting firm providing audit, tax, valuation and
              consulting services backed by 90+ years of expertise and BDO
              Alliance resources.
            </p>

            <div className="hero-cta">
              <a href="#" className="btn-line-primary">
                SCHEDULE FREE CONSULTATION
              </a>
              <a href="#" className="btn-line">
                VIEW OUR SERVICES
              </a>
            </div>

            <div className="trust-bar">
              <div className="trust-item">
                <div className="trust-icon">
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="7" width="18" height="10" rx="2" />
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </div>
                <span className="trust-label">
                  BDO Alliance
                  <br />
                  Member
                </span>
              </div>
              <div className="trust-item">
                <div className="trust-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <span className="trust-label">
                  AICPA
                  <br />
                  Member
                </span>
              </div>
              <div className="trust-item">
                <div className="trust-icon">
                  <svg viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <span className="trust-label">
                  Since
                  <br />
                  1932
                </span>
              </div>
              <div className="trust-item">
                <div className="trust-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <span className="trust-label">
                  500+
                  <br />
                  Clients Served
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <div className="section-header">
            <h2>COMPREHENSIVE ACCOUNTING SERVICES</h2>
          </div>
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .modern-service-card {
              position: relative;
              overflow: hidden;
              padding: 32px;
              border-radius: 12px;
              background: white;
              border: 1px solid #e5e5e5;
              transition: all 0.3s ease;
            }
            
            .modern-service-card:hover {
              transform: translateY(-4px);
              box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
            }
            
            .gradient-orb {
              position: absolute;
              inset: 0;
              aspect-ratio: 1;
              border-radius: 50%;
              transform: translateY(-50%);
              transition: transform 0.3s ease;
              filter: blur(60px);
              opacity: 0.15;
            }
            
            .modern-service-card:hover .gradient-orb {
              transform: translateY(-25%);
              opacity: 0.25;
            }
            
            .orb-gold {
              background: linear-gradient(to bottom, #CEB477, #F4F3F1);
            }
            
            .icon-wrapper {
              position: relative;
              width: 48px;
              height: 48px;
              margin: 0 auto 24px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 8px;
              border: 1px solid rgba(206, 180, 119, 0.1);
              background: #F4F3F1;
            }
            
            .icon-wrapper::before {
              content: '';
              position: absolute;
              inset: 0;
              border-radius: 7px;
              border-top: 1px solid white;
              background: linear-gradient(to bottom, rgba(206, 180, 119, 0.1), transparent);
              box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
            }
            
            .icon-wrapper svg {
              position: relative;
              width: 24px;
              height: 24px;
              stroke: #323232;
              fill: none;
              stroke-width: 1.5;
            }
            
            .card-content {
              position: relative;
              margin-top: 24px;
              padding-bottom: 24px;
            }
            
            .card-content h3 {
              font-family: var(--font-heading);
              font-size: 24px;
              font-weight: 400;
              color: var(--color-ink-800);
              margin-bottom: 12px;
            }
            
            .card-content p {
              color: #333;
              font-size: var(--fs-body);
              line-height: 1.6;
            }
            
            .card-actions {
              display: flex;
              padding-top: 16px;
              margin: 0 -32px -32px;
              padding-left: 32px;
              padding-right: 32px;
              padding-bottom: 32px;
              border-top: 1px solid #e5e5e5;
            }
            
            .btn-modern {
              display: flex;
              align-items: center;
              gap: 6px;
              padding: 8px 14px;
              border-radius: 12px;
              font-size: 14px;
              font-weight: 500;
              text-decoration: none;
              transition: all 0.2s ease;
              border: 1px solid transparent;
            }
            
            .btn-modern-primary {
              background: #F4F3F1;
              color: #323232;
              border-color: #e5e5e5;
            }
            
            .btn-modern-primary:hover {
              background: #323232;
              color: #F4F3F1;
              border-color: #323232;
            }
            
            .btn-modern-icon {
              width: 32px;
              height: 32px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #F4F3F1;
              color: #323232;
              border: 1px solid #e5e5e5;
              border-radius: 12px;
            }
            
            .btn-modern-icon:hover {
              background: #323232;
              color: #F4F3F1;
              border-color: #323232;
            }
            
            .btn-modern svg {
              width: 20px;
              height: 20px;
            }
          `,
            }}
          />
          <div className="services-grid">
            {[
              {
                title: "Tax Planning",
                desc: "Strategic tax planning and preparation for businesses and individuals to minimize liability.",
              },
              {
                title: "Audit & Assurance",
                desc: "Independent financial statement audits that satisfy stakeholder and regulatory requirements.",
              },
              {
                title: "Advisory Services",
                desc: "Strategic business guidance and fractional CFO services to drive growth and profitability.",
              },
              {
                title: "Bookkeeping",
                desc: "Comprehensive bookkeeping and payroll services to keep your finances organized.",
              },
              {
                title: "Valuation",
                desc: "Business valuation and forensic accounting services for transactions and disputes.",
              },
              {
                title: "IRS Representation",
                desc: "Expert representation before the IRS for audits, appeals, and tax resolution.",
              },
            ].map((service, i) => (
              <div key={i} className="modern-service-card">
                <div className="gradient-orb orb-gold"></div>
                <div style={{ position: "relative" }}>
                  <div className="icon-wrapper">
                    <svg viewBox="0 0 24 24">
                      {i === 0 && (
                        <>
                          <rect
                            x="2"
                            y="3"
                            width="20"
                            height="14"
                            rx="2"
                            ry="2"
                          />
                          <line x1="8" y1="21" x2="16" y2="21" />
                          <line x1="12" y1="17" x2="12" y2="21" />
                        </>
                      )}
                      {i === 1 && (
                        <>
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                          <line x1="16" y1="13" x2="8" y2="13" />
                        </>
                      )}
                      {i === 2 && (
                        <>
                          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                          <rect
                            x="8"
                            y="2"
                            width="8"
                            height="4"
                            rx="1"
                            ry="1"
                          />
                          <path d="M9 14l2 2 4-4" />
                        </>
                      )}
                      {i === 3 && (
                        <>
                          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                          <line x1="12" y1="6" x2="16" y2="6" />
                        </>
                      )}
                      {i === 4 && (
                        <>
                          <line x1="12" y1="1" x2="12" y2="23" />
                          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </>
                      )}
                      {i === 5 && (
                        <>
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </>
                      )}
                    </svg>
                  </div>

                  <div className="card-content">
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                  </div>

                  <div className="card-actions">
                    <a href="#" className="btn-modern btn-modern-primary">
                      <span>Learn More</span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14m-7-7l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose">
        <div className="container">
          <div className="section-header">
            <h2>WHY CHOOSE RBMS</h2>
          </div>
          <div className="why-grid">
            <div className="why-item">
              <div className="why-number">90+</div>
              <h3>Years in Business</h3>
              <p>
                Lubbock's original and most trusted CPA firm, serving the South
                Plains since 1932.
              </p>
            </div>
            <div className="why-item">
              <div className="why-number">500+</div>
              <h3>Clients Served</h3>
              <p>
                Trusted by businesses and individuals across Texas, New Mexico,
                and Oklahoma.
              </p>
            </div>
            <div className="why-item">
              <div className="why-number">30</div>
              <h3>Team Members</h3>
              <p>
                Expert accountants and advisors providing personalized service
                with national resources.
              </p>
            </div>
          </div>
          <div className="hero-image-full">
            <img
              src="https://i.imgur.com/sX7WbsB.jpeg"
              alt="RBMS Office Building"
            />
          </div>
        </div>
      </section>

      <section className="process">
        <div className="process-container">
          <div className="section-header">
            <h2>OUR PROVEN PROCESS</h2>
          </div>
          <div className="process-steps">
            {[
              {
                num: "01.",
                title: "Discovery Consultation",
                desc: "We begin with a complimentary consultation to understand your unique financial situation, business goals, and challenges. Our experienced CPAs take the time to listen and assess your needs.",
                points: [
                  "Review your current financial position",
                  "Identify opportunities for improvement",
                  "Discuss your short and long-term objectives",
                  "Evaluate tax planning opportunities",
                  "Answer your initial questions",
                ],
              },
              {
                num: "02.",
                title: "Custom Strategy Development",
                desc: "Based on our discovery session, we develop a tailored approach that leverages our 90+ years of experience and BDO Alliance resources to address your specific needs.",
                points: [
                  "Create personalized tax strategies",
                  "Design audit and assurance plans",
                  "Develop business advisory roadmaps",
                  "Structure optimal entity formations",
                  "Propose fee-efficient service packages",
                ],
              },
              {
                num: "03.",
                title: "Professional Implementation",
                desc: "Our team executes your customized plan with meticulous attention to detail, ensuring compliance with all regulations while maximizing your financial opportunities.",
                points: [
                  "Prepare and file tax returns",
                  "Conduct thorough audits and reviews",
                  "Implement bookkeeping systems",
                  "Execute valuation analyses",
                  "Provide IRS representation when needed",
                ],
              },
              {
                num: "04.",
                title: "Ongoing Partnership",
                desc: "We provide year-round support and proactive guidance to help you achieve your objectives, adapting our services as your needs evolve and opportunities arise.",
                points: [
                  "Quarterly tax planning reviews",
                  "Monthly financial reporting",
                  "Proactive tax law updates",
                  "Strategic business consultations",
                  "Continuous compliance monitoring",
                ],
              },
            ].map((step, i) => (
              <div key={i} className="process-step">
                <div className="step-number">{step.num}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <ul>
                    {step.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="industries">
        <div className="container">
          <div className="section-header">
            <h2>INDUSTRIES WE SERVE</h2>
          </div>
          <div className="industries-list">
            {[
              {
                name: "AGRIBUSINESS",
                desc: "Comprehensive accounting and tax services for farms, ranches, agricultural cooperatives, and related businesses throughout the South Plains. We understand the unique challenges of seasonal cash flows, commodity pricing, and agricultural tax incentives.",
              },
              {
                name: "OIL & GAS",
                desc: "Specialized services for exploration companies, service providers, and royalty owners. Our expertise includes cost segregation studies, depletion allowances, intangible drilling costs, and complex partnership structures common in the energy sector.",
              },
              {
                name: "HEALTHCARE",
                desc: "Tailored financial solutions for medical practices, clinics, and healthcare facilities. We navigate complex reimbursement systems, regulatory compliance, and help optimize revenue cycles while maintaining HIPAA compliance.",
              },
              {
                name: "MANUFACTURING",
                desc: "Strategic financial guidance for manufacturers and distributors. We assist with inventory management, cost accounting, R&D tax credits, and navigating international tax implications for import/export operations.",
              },
              {
                name: "CONSTRUCTION",
                desc: "Expert services for contractors, subcontractors, and developers. Our team understands percentage-of-completion accounting, job costing, bonding requirements, and the unique cash flow challenges of the construction industry.",
              },
              {
                name: "NONPROFIT ORGANIZATIONS",
                desc: "Dedicated support for 501(c)(3) organizations, foundations, and associations. We ensure compliance with IRS regulations, prepare Form 990s, conduct A-133 audits, and help maximize mission impact while maintaining tax-exempt status.",
              },
              {
                name: "RESTAURANT & HOSPITALITY",
                desc: "Specialized accounting for restaurants, hotels, and entertainment venues. We address tip reporting, sales tax compliance, franchise accounting, and help optimize labor costs and inventory management in this high-turnover industry.",
              },
              {
                name: "FINANCIAL SERVICES",
                desc: "Comprehensive services for banks, credit unions, mortgage companies, and investment firms. Our expertise includes regulatory compliance, risk management, loan loss reserves, and navigating complex financial reporting requirements.",
              },
            ].map((industry, i) => (
              <div key={i} className="industry-item">
                <h3 className="industry-name">{industry.name}</h3>
                <p className="industry-description">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="news">
        <div className="container">
          <div className="news-header">
            <div>
              <h2>Insights & News</h2>
              <p>
                Stay informed with the latest tax updates, business insights,
                and financial resources to help you make informed decisions.
              </p>
            </div>
          </div>
          <div className="news-grid">
            {[
              {
                icon: "calendar",
                title: "Tax Updates",
                desc: "Latest tax law changes, IRS updates, and important filing deadlines for individuals and businesses.",
              },
              {
                icon: "file",
                title: "Business Resources",
                desc: "Downloadable guides, checklists, and tools for financial planning, tax preparation, and business growth.",
              },
              {
                icon: "package",
                title: "Industry Insights",
                desc: "Specialized content for agribusiness, oil & gas, healthcare, and other key industries we serve.",
              },
              {
                icon: "users",
                title: "Client Resources",
                desc: "Access client portal, tax organizers, engagement letters, and frequently requested forms.",
              },
            ].map((item, i) => (
              <div key={i} className="news-category">
                <div className="news-icon">
                  <svg viewBox="0 0 24 24">
                    {item.icon === "calendar" && (
                      <>
                        <rect
                          x="3"
                          y="4"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                        />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                        <line x1="3" y1="15" x2="12" y2="15" />
                      </>
                    )}
                    {item.icon === "file" && (
                      <>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </>
                    )}
                    {item.icon === "package" && (
                      <>
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                        <line x1="12" y1="22.08" x2="12" y2="12" />
                      </>
                    )}
                    {item.icon === "users" && (
                      <>
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </>
                    )}
                  </svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="#" className="news-view-btn">
                  VIEW
                  <svg viewBox="0 0 24 24">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="testimonial-text">
                RBMS has been instrumental in helping us navigate complex tax
                regulations. Their expertise and personalized approach have
                saved us significant time and money.
              </p>
              <p className="testimonial-author">John Anderson</p>
              <p className="testimonial-company">Anderson Manufacturing</p>
            </div>
            <div className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="testimonial-text">
                The team at RBMS provides exceptional audit services. They're
                thorough, professional, and always available when we need them.
              </p>
              <p className="testimonial-author">Sarah Mitchell</p>
              <p className="testimonial-company">West Texas Healthcare</p>
            </div>
            <div className="testimonial-card">
              <div className="quote-mark">"</div>
              <p className="testimonial-text">
                As a nonprofit, we appreciate RBMS's understanding of our unique
                challenges. They've helped us maintain compliance while
                maximizing our impact.
              </p>
              <p className="testimonial-author">Robert Garcia</p>
              <p className="testimonial-company">
                Lubbock Community Foundation
              </p>
            </div>
          </div>
          <p className="disclaimer">* Individual results may vary</p>
        </div>
      </section>

      <section className="faq">
        <div className="container">
          <div className="section-header">
            <h2>FREQUENTLY ASKED QUESTIONS</h2>
          </div>
          <div className="faq-list">
            {[
              {
                q: "What size businesses do you work with?",
                a: "We serve businesses of all sizes, from startups to established companies, as well as individuals and nonprofit organizations.",
              },
              {
                q: "How do your fees work?",
                a: "Our fees vary based on the complexity and scope of services. We provide transparent estimates during our initial consultation.",
              },
              {
                q: "Do you offer virtual consultations?",
                a: "Yes, we offer both in-person and virtual meetings to accommodate our clients' preferences and schedules.",
              },
              {
                q: "What makes RBMS different from other CPA firms?",
                a: "Our 90+ years of experience, BDO Alliance membership, and deep roots in the Lubbock community allow us to provide personalized service with national-caliber resources.",
              },
              {
                q: "What industries do you specialize in?",
                a: "We serve diverse industries including agribusiness, healthcare, manufacturing, oil & gas, construction, and nonprofit organizations.",
              },
            ].map((faq, i) => (
              <div key={i} className="faq-item">
                <div
                  className="faq-question"
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                >
                  <h3>{faq.q}</h3>
                  <span className="faq-toggle">
                    {expandedFaq === i ? "−" : "+"}
                  </span>
                </div>
                {expandedFaq === i && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <h2>BOOK A CONSULTATION</h2>
          <div className="cta-btn-container">
            <a href="#" className="btn-line-primary">
              BOOK A CONSULTATION →
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <h3>SERVICES</h3>
              <a href="#">Tax Services</a>
              <a href="#">Audit & Assurance</a>
              <a href="#">Bookkeeping & Payroll</a>
              <a href="#">Advisory Services</a>
              <a href="#">Valuation Services</a>
            </div>
            <div className="footer-column">
              <h3>INDUSTRIES</h3>
              <a href="#">Agribusiness</a>
              <a href="#">Oil & Gas</a>
              <a href="#">Healthcare</a>
              <a href="#">Construction</a>
              <a href="#">Nonprofits</a>
            </div>
            <div className="footer-column">
              <h3>COMPANY</h3>
              <a href="#">About RBMS</a>
              <a href="#">Our Team</a>
              <a href="#">Careers</a>
              <a href="#">News & Insights</a>
            </div>
            <div className="footer-column">
              <h3>RESOURCES</h3>
              <a href="#">Client Portal</a>
              <a href="#">Pay Invoice</a>
              <a href="#">Tax Resources</a>
              <a href="#">Business Tools</a>
            </div>
            <div className="footer-column">
              <h3>CONTACT</h3>
              <a href="tel:8067443333">(806) 744-3333</a>
              <a href="mailto:info@rbmsllp.com">info@rbmsllp.com</a>
              <a href="#">9816 Slide Rd, Suite 301</a>
              <a href="#">Lubbock, TX 79424</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Robinson Burdette Martin & Seright, L.L.P.</p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default RBMSHomepage;
