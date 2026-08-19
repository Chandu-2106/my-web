import React, { useEffect, useRef, useState } from "react";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [counters, setCounters] = useState({
    years: 0,
    origins: 0,
    cups: 0,
    rating: 0,
  });

  const counterStarted = useRef(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const revealElements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => observer.observe(el));

    const counterSection = document.querySelector("#numbers");

    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counterStarted.current) {
          counterStarted.current = true;

          const duration = 1800;
          const start = performance.now();

          const animate = (time) => {
            const progress = Math.min((time - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCounters({
              years: Math.floor(eased * 12),
              origins: Math.floor(eased * 28),
              cups: Math.floor(eased * 48),
              rating: Math.min(4.9, +(eased * 4.9).toFixed(1)),
            });

            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
          counterObserver.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    if (counterSection) counterObserver.observe(counterSection);

    const moveCursor = (e) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", moveCursor);
      observer.disconnect();
      counterObserver.disconnect();
    };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const Arrow = ({ direction = "right" }) => (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        transform: direction === "right" ? "rotate(0deg)" : "rotate(180deg)",
      }}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );

  const BagIcon = () => (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8h12l1 13H5L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );

  const MenuIcon = () => (
    <span className={`menuIcon ${menuOpen ? "open" : ""}`}>
      <span />
      <span />
      <span />
    </span>
  );

  const coffeeCards = [
    {
      title: "AURELIA ESPRESSO",
      notes: "Dark Chocolate • Caramel • Hazelnut",
      image:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1400&q=90",
    },
    {
      title: "ETHIOPIAN BLOOM",
      notes: "Blueberry • Jasmine • Citrus",
      image:
        "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1400&q=90",
    },
    {
      title: "COLOMBIAN RESERVE",
      notes: "Caramel • Red Apple • Cocoa",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=90",
    },
  ];

  return (
    <div className="site">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

        :root {
          --espresso: #17110d;
          --espresso-2: #211713;
          --cream: #f3ede3;
          --cream-2: #e7dccb;
          --coffee: #8b5e3c;
          --muted: #a89b8c;
          --line: rgba(255,255,255,.13);
          --dark-line: rgba(34,23,17,.13);
          --ease: cubic-bezier(.22,1,.36,1);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: var(--espresso);
          color: #fff;
          font-family: "DM Sans", sans-serif;
          overflow-x: hidden;
        }

        body::before {
          content: "";
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          opacity: .035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E");
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button {
          font: inherit;
        }

        .site {
          min-height: 100vh;
          background: var(--espresso);
        }

        .cursorGlow {
          position: fixed;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle, rgba(201,157,112,.11), transparent 68%);
          filter: blur(12px);
          transition: left .18s ease-out, top .18s ease-out;
        }

        .navbar {
          position: fixed;
          z-index: 1000;
          top: 0;
          left: 0;
          width: 100%;
          padding: 27px 5vw;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition:
            padding .6s var(--ease),
            background .6s var(--ease),
            backdrop-filter .6s var(--ease),
            border-color .6s var(--ease);
          border-bottom: 1px solid transparent;
        }

        .navbar.scrolled {
          padding-top: 16px;
          padding-bottom: 16px;
          background: rgba(23,17,13,.76);
          backdrop-filter: blur(22px);
          -webkit-backdrop-filter: blur(22px);
          border-color: var(--line);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 13px;
          z-index: 1002;
        }

        .brandMark {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255,255,255,.5);
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-family: "Cormorant Garamond", serif;
          font-size: 20px;
          letter-spacing: -.05em;
        }

        .brandName {
          font-family: "Cormorant Garamond", serif;
          font-size: 21px;
          font-weight: 600;
          letter-spacing: .13em;
          line-height: .85;
        }

        .brandSub {
          display: block;
          margin-top: 6px;
          font-size: 7px;
          letter-spacing: .24em;
          opacity: .58;
        }

        .navLinks {
          display: flex;
          gap: clamp(22px, 3vw, 48px);
          align-items: center;
        }

        .navLink {
          position: relative;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: .16em;
          color: rgba(255,255,255,.76);
          padding: 7px 0;
          cursor: pointer;
        }

        .navLink::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: #fff;
          transition: width .45s var(--ease);
        }

        .navLink:hover {
          color: #fff;
        }

        .navLink:hover::after {
          width: 100%;
        }

        .navActions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .orderButton,
        .outlineButton,
        .darkButton {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          border: 0;
          cursor: pointer;
          overflow: hidden;
          transition: transform .45s var(--ease), box-shadow .45s var(--ease);
        }

        .orderButton {
          padding: 13px 20px;
          border-radius: 100px;
          color: var(--espresso);
          background: var(--cream);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: .16em;
        }

        .orderButton::before,
        .outlineButton::before,
        .darkButton::before {
          content: "";
          position: absolute;
          inset: 0;
          transform: translateY(100%);
          transition: transform .5s var(--ease);
        }

        .orderButton::before {
          background: #c9a889;
        }

        .outlineButton::before {
          background: rgba(255,255,255,.12);
        }

        .darkButton::before {
          background: #4c3425;
        }

        .orderButton:hover::before,
        .outlineButton:hover::before,
        .darkButton:hover::before {
          transform: translateY(0);
        }

        .orderButton > *,
        .outlineButton > *,
        .darkButton > * {
          position: relative;
          z-index: 1;
        }

        .orderButton:hover,
        .outlineButton:hover,
        .darkButton:hover {
          transform: translateY(-3px);
        }

        .bag {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(255,255,255,.2);
          border-radius: 50%;
          cursor: pointer;
          transition: .4s var(--ease);
        }

        .bag:hover {
          background: rgba(255,255,255,.1);
          transform: translateY(-2px);
        }

        .hamburger {
          display: none;
          border: 0;
          background: none;
          color: #fff;
          cursor: pointer;
          padding: 7px;
          z-index: 1002;
        }

        .menuIcon {
          display: flex;
          width: 26px;
          flex-direction: column;
          gap: 6px;
        }

        .menuIcon span {
          height: 1px;
          width: 100%;
          background: #fff;
          transition: .45s var(--ease);
        }

        .menuIcon.open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }

        .menuIcon.open span:nth-child(2) {
          opacity: 0;
        }

        .menuIcon.open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        .hero {
          min-height: 100svh;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          isolation: isolate;
        }

        .heroBg {
          position: absolute;
          inset: -5%;
          background:
            linear-gradient(90deg, rgba(12,8,6,.82) 0%, rgba(12,8,6,.48) 47%, rgba(12,8,6,.35) 100%),
            linear-gradient(0deg, rgba(10,7,5,.7), transparent 45%),
            url("https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=2400&q=95") center/cover;
          animation: heroZoom 16s ease-out infinite alternate;
          z-index: -2;
        }

        .heroGlow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          right: -160px;
          bottom: -240px;
          background: radial-gradient(circle, rgba(171,113,66,.25), transparent 68%);
          filter: blur(10px);
          z-index: -1;
        }

        @keyframes heroZoom {
          from { transform: scale(1); }
          to { transform: scale(1.08) translate3d(-1%, -1%, 0); }
        }

        .heroContent {
          width: 90%;
          max-width: 1400px;
          margin: 0 auto;
          padding-top: 80px;
          position: relative;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 9px;
          letter-spacing: .3em;
          text-transform: uppercase;
          color: rgba(255,255,255,.68);
          margin-bottom: 28px;
        }

        .eyebrowLine {
          width: 45px;
          height: 1px;
          background: rgba(255,255,255,.55);
        }

        .heroTitle {
          max-width: 900px;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(70px, 10.5vw, 158px);
          font-weight: 500;
          letter-spacing: -.045em;
          line-height: .78;
          text-transform: uppercase;
        }

        .heroTitle span {
          display: block;
          overflow: hidden;
        }

        .heroTitle span span {
          display: block;
          animation: titleIn 1.2s var(--ease) both;
        }

        .heroTitle span:nth-child(2) span {
          animation-delay: .12s;
        }

        .heroTitle span:nth-child(3) span {
          animation-delay: .24s;
        }

        @keyframes titleIn {
          from {
            transform: translateY(110%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .heroDescription {
          max-width: 430px;
          margin: 42px 0 32px 7px;
          color: rgba(255,255,255,.7);
          font-size: 14px;
          line-height: 1.8;
          font-weight: 300;
          animation: fadeUp 1.1s .55s var(--ease) both;
        }

        .heroButtons {
          display: flex;
          gap: 12px;
          margin-left: 7px;
          animation: fadeUp 1.1s .7s var(--ease) both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .outlineButton {
          min-height: 50px;
          padding: 0 22px;
          color: #fff;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.32);
          border-radius: 100px;
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: .18em;
          backdrop-filter: blur(10px);
        }

        .heroBadge {
          position: absolute;
          right: 8%;
          bottom: 8%;
          width: 116px;
          height: 116px;
          border: 1px solid rgba(255,255,255,.32);
          border-radius: 50%;
          display: grid;
          place-items: center;
          animation: fadeUp 1s 1s var(--ease) both;
        }

        .heroBadge::before {
          content: "";
          position: absolute;
          inset: 9px;
          border: 1px dashed rgba(255,255,255,.3);
          border-radius: 50%;
          animation: rotate 18s linear infinite;
        }

        @keyframes rotate {
          to { transform: rotate(360deg); }
        }

        .badgeText {
          font-family: "Cormorant Garamond", serif;
          text-align: center;
          font-size: 15px;
          line-height: 1.1;
        }

        .badgeText small {
          display: block;
          font-family: "DM Sans", sans-serif;
          font-size: 6px;
          letter-spacing: .2em;
          margin-top: 5px;
          opacity: .65;
        }

        .scrollIndicator {
          position: absolute;
          left: 5vw;
          bottom: 31px;
          display: flex;
          align-items: center;
          gap: 14px;
          font-size: 7px;
          letter-spacing: .27em;
          text-transform: uppercase;
          color: rgba(255,255,255,.5);
        }

        .scrollLine {
          width: 1px;
          height: 58px;
          background: rgba(255,255,255,.2);
          overflow: hidden;
          position: relative;
        }

        .scrollLine::after {
          content: "";
          position: absolute;
          left: 0;
          top: -100%;
          width: 100%;
          height: 45%;
          background: #fff;
          animation: scrollLine 2s ease-in-out infinite;
        }

        @keyframes scrollLine {
          0% { top: -50%; }
          100% { top: 110%; }
        }

        .section {
          position: relative;
          padding: 145px 7vw;
        }

        .intro {
          background: var(--cream);
          color: var(--espresso);
        }

        .introGrid {
          max-width: 1280px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(60px, 10vw, 150px);
          align-items: center;
        }

        .darkEyebrow {
          color: #8d7d6e;
        }

        .darkEyebrow .eyebrowLine {
          background: #8d7d6e;
        }

        .introTitle {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(58px, 7.5vw, 110px);
          line-height: .84;
          letter-spacing: -.045em;
          font-weight: 500;
          max-width: 570px;
        }

        .introText {
          margin-top: 36px;
          max-width: 440px;
          color: #66594e;
          font-size: 14px;
          line-height: 1.9;
        }

        .introImageWrap {
          height: min(68vw, 700px);
          min-height: 470px;
          overflow: hidden;
          clip-path: inset(12% 12% 12% 12%);
          transition: clip-path 1.3s var(--ease);
        }

        .introImageWrap.visible {
          clip-path: inset(0);
        }

        .introImage {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s var(--ease);
        }

        .introImageWrap:hover .introImage {
          transform: scale(1.045);
        }

        .signature {
          margin-top: 44px;
          display: inline-flex;
          align-items: center;
          gap: 13px;
          color: #806c5a;
          font-family: "Cormorant Garamond", serif;
          font-size: 18px;
          font-style: italic;
        }

        .signatureLine {
          width: 55px;
          height: 1px;
          background: #b8a895;
        }

        .coffeeSection {
          background: var(--espresso);
          padding-bottom: 170px;
        }

        .sectionHeader {
          max-width: 1280px;
          margin: 0 auto 65px;
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 30px;
        }

        .sectionLabel {
          color: #a89179;
          font-size: 9px;
          letter-spacing: .3em;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        .sectionTitle {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(60px, 8vw, 115px);
          font-weight: 500;
          line-height: .8;
          letter-spacing: -.045em;
        }

        .sectionHeaderText {
          max-width: 330px;
          color: #918276;
          font-size: 12px;
          line-height: 1.8;
        }

        .coffeeGrid {
          max-width: 1280px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .coffeeCard {
          position: relative;
          height: 610px;
          overflow: hidden;
          background: #251a14;
          opacity: 0;
          transform: translateY(50px);
          transition:
            opacity .9s var(--ease),
            transform .9s var(--ease);
        }

        .coffeeCard.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .coffeeCard:nth-child(2) {
          transition-delay: .12s;
        }

        .coffeeCard:nth-child(3) {
          transition-delay: .24s;
        }

        .coffeeCardImage {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s var(--ease), filter .8s var(--ease);
        }

        .coffeeCard::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(12,7,5,.9) 0%, rgba(12,7,5,.18) 55%, transparent 100%);
          transition: background .7s var(--ease);
        }

        .coffeeCard:hover .coffeeCardImage {
          transform: scale(1.075);
          filter: saturate(.85);
        }

        .coffeeCard:hover::after {
          background: linear-gradient(0deg, rgba(12,7,5,.96), rgba(12,7,5,.28) 65%, rgba(12,7,5,.12));
        }

        .cardContent {
          position: absolute;
          z-index: 2;
          left: 29px;
          right: 29px;
          bottom: 29px;
        }

        .cardNumber {
          color: rgba(255,255,255,.52);
          font-size: 9px;
          letter-spacing: .22em;
          margin-bottom: 14px;
        }

        .cardTitle {
          font-family: "Cormorant Garamond", serif;
          font-size: 35px;
          line-height: .95;
          font-weight: 500;
        }

        .cardNotes {
          color: rgba(255,255,255,.62);
          font-size: 10px;
          line-height: 1.7;
          margin-top: 12px;
        }

        .explore {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 26px;
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,.2);
          font-size: 9px;
          letter-spacing: .18em;
          text-transform: uppercase;
          opacity: .72;
          transform: translateY(10px);
          transition: opacity .5s var(--ease), transform .5s var(--ease);
        }

        .coffeeCard:hover .explore {
          opacity: 1;
          transform: translateY(0);
        }

        .experience {
          min-height: 88vh;
          padding: 0;
          overflow: hidden;
          display: flex;
          align-items: center;
        }

        .experienceBg {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(16,10,7,.82), rgba(16,10,7,.25)),
            url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2200&q=90") center/cover;
          background-attachment: fixed;
          transform: scale(1.03);
        }

        .experienceContent {
          width: 86%;
          max-width: 1300px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        .experienceTitle {
          max-width: 800px;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(70px, 10vw, 150px);
          line-height: .78;
          font-weight: 500;
          letter-spacing: -.05em;
        }

        .experienceText {
          margin: 35px 0 34px;
          max-width: 370px;
          color: rgba(255,255,255,.68);
          line-height: 1.8;
          font-size: 13px;
        }

        .numbers {
          background: var(--cream);
          color: var(--espresso);
          padding-top: 125px;
          padding-bottom: 125px;
        }

        .numbersGrid {
          max-width: 1280px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }

        .numberItem {
          padding: 10px 30px;
          border-left: 1px solid var(--dark-line);
        }

        .numberItem:first-child {
          border-left: 0;
        }

        .number {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(60px, 6vw, 88px);
          line-height: .9;
          font-weight: 500;
          letter-spacing: -.05em;
        }

        .numberLabel {
          margin-top: 19px;
          font-size: 9px;
          letter-spacing: .2em;
          text-transform: uppercase;
          color: #7b6a5c;
        }

        .cafe {
          background: var(--espresso-2);
        }

        .cafeGrid {
          max-width: 1280px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(50px, 9vw, 140px);
          align-items: center;
        }

        .cafeImageWrap {
          height: 680px;
          overflow: hidden;
        }

        .cafeImage {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s var(--ease);
        }

        .cafeImageWrap:hover .cafeImage {
          transform: scale(1.045);
        }

        .cafeTitle {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(65px, 7.5vw, 112px);
          line-height: .79;
          letter-spacing: -.05em;
          font-weight: 500;
        }

        .cafeText {
          color: #9c8b7b;
          max-width: 390px;
          font-size: 13px;
          line-height: 1.9;
          margin: 35px 0 38px;
        }

        .cafeDetails {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
          max-width: 470px;
          margin-bottom: 34px;
        }

        .detailLabel {
          font-size: 8px;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: #8c7764;
          margin-bottom: 9px;
        }

        .detailValue {
          font-family: "Cormorant Garamond", serif;
          font-size: 19px;
          line-height: 1.35;
          color: #e7d9c8;
        }

        .darkButton {
          padding: 15px 22px;
          background: var(--cream);
          color: var(--espresso);
          border-radius: 100px;
          font-size: 9px;
          letter-spacing: .18em;
          text-transform: uppercase;
        }

        .darkButton::before {
          background: #c4a486;
        }

        .testimonial {
          background: var(--cream);
          color: var(--espresso);
          min-height: 72vh;
          display: grid;
          place-items: center;
          text-align: center;
          overflow: hidden;
        }

        .testimonial::before {
          content: "A";
          position: absolute;
          font-family: "Cormorant Garamond", serif;
          font-size: 55vw;
          line-height: .5;
          color: rgba(113,81,57,.035);
          transform: translateY(12%);
          pointer-events: none;
        }

        .quoteWrap {
          position: relative;
          max-width: 1100px;
          z-index: 1;
        }

        .quoteMark {
          font-family: "Cormorant Garamond", serif;
          font-size: 90px;
          line-height: .5;
          color: #9a8069;
        }

        .quote {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(48px, 6.3vw, 88px);
          line-height: .92;
          letter-spacing: -.04em;
          font-weight: 500;
          margin: 28px 0;
        }

        .author {
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: .25em;
          color: #887362;
        }

        .cta {
          min-height: 90vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .ctaBg {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(14,9,6,.9), rgba(14,9,6,.45), rgba(14,9,6,.7)),
            url("https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=2200&q=90") center/cover;
          transition: transform 1.4s var(--ease);
        }

        .cta:hover .ctaBg {
          transform: scale(1.025);
        }

        .ctaContent {
          position: relative;
          z-index: 2;
          width: 86%;
          max-width: 1300px;
          margin: auto;
        }

        .ctaTitle {
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(65px, 9vw, 135px);
          line-height: .78;
          letter-spacing: -.05em;
          font-weight: 500;
          max-width: 950px;
        }

        .ctaButtons {
          display: flex;
          gap: 12px;
          margin-top: 45px;
        }

        footer {
          padding: 80px 7vw 35px;
          background: #0d0907;
          color: #fff;
        }

        .footerTop {
          max-width: 1280px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: start;
          gap: 40px;
          padding-bottom: 75px;
        }

        .footerLogo {
          font-family: "Cormorant Garamond", serif;
          font-size: 48px;
          letter-spacing: .07em;
        }

        .footerSub {
          color: #75685d;
          font-size: 8px;
          letter-spacing: .3em;
          text-transform: uppercase;
          margin-top: 5px;
        }

        .footerLinks {
          display: flex;
          flex-wrap: wrap;
          gap: 28px;
          justify-content: flex-end;
        }

        .footerLink {
          color: #a5988b;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: .16em;
          transition: color .3s ease;
        }

        .footerLink:hover {
          color: #fff;
        }

        .footerBottom {
          max-width: 1280px;
          margin: auto;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,.1);
          display: flex;
          justify-content: space-between;
          color: #5f554d;
          font-size: 8px;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .reveal {
          opacity: 0;
          transform: translateY(45px);
          transition: opacity 1s var(--ease), transform 1s var(--ease);
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .delay1 { transition-delay: .1s; }
        .delay2 { transition-delay: .2s; }
        .delay3 { transition-delay: .3s; }

        @media (max-width: 1000px) {
          .navLinks {
            gap: 20px;
          }

          .navLink {
            font-size: 9px;
          }

          .coffeeGrid {
            grid-template-columns: 1fr;
          }

          .coffeeCard {
            height: 620px;
          }

          .coffeeCard:nth-child(2),
          .coffeeCard:nth-child(3) {
            transition-delay: 0s;
          }

          .numbersGrid {
            grid-template-columns: repeat(2, 1fr);
            row-gap: 55px;
          }

          .numberItem:nth-child(3) {
            border-left: 0;
          }
        }

        @media (max-width: 760px) {
          .cursorGlow {
            display: none;
          }

          .navbar {
            padding: 18px 5vw;
          }

          .navbar.scrolled {
            padding: 14px 5vw;
          }

          .navLinks {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100svh;
            background: rgba(20,13,9,.97);
            backdrop-filter: blur(20px);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: 29px;
            opacity: 0;
            pointer-events: none;
            transform: translateY(-15px);
            transition: opacity .5s var(--ease), transform .5s var(--ease);
          }

          .navLinks.open {
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0);
          }

          .navLink {
            font-family: "Cormorant Garamond", serif;
            font-size: 31px;
            letter-spacing: .05em;
            text-transform: none;
            color: #fff;
          }

          .navActions .orderButton,
          .navActions .bag {
            display: none;
          }

          .hamburger {
            display: block;
          }

          .heroContent {
            width: 90%;
            padding-top: 55px;
          }

          .hero {
            min-height: 100svh;
          }

          .heroBg {
            background-position: 58% center;
          }

          .heroTitle {
            font-size: clamp(60px, 18vw, 100px);
            line-height: .82;
          }

          .heroDescription {
            margin: 34px 0 25px 2px;
            font-size: 12px;
            max-width: 320px;
          }

          .heroButtons {
            flex-direction: column;
            width: fit-content;
          }

          .outlineButton {
            min-height: 47px;
          }

          .heroBadge {
            width: 82px;
            height: 82px;
            right: 5%;
            bottom: 105px;
          }

          .badgeText {
            font-size: 12px;
          }

          .scrollIndicator {
            display: none;
          }

          .section {
            padding: 95px 6vw;
          }

          .introGrid,
          .cafeGrid {
            grid-template-columns: 1fr;
            gap: 55px;
          }

          .introTitle {
            font-size: clamp(57px, 17vw, 85px);
          }

          .introImageWrap {
            height: 110vw;
            min-height: 400px;
          }

          .sectionHeader {
            display: block;
            margin-bottom: 45px;
          }

          .sectionTitle {
            font-size: clamp(58px, 17vw, 85px);
          }

          .sectionHeaderText {
            margin-top: 28px;
          }

          .coffeeSection {
            padding-bottom: 110px;
          }

          .coffeeCard {
            height: 540px;
          }

          .experience {
            min-height: 85vh;
          }

          .experienceBg {
            background-attachment: scroll;
            background-position: 60% center;
          }

          .experienceTitle {
            font-size: clamp(62px, 17vw, 90px);
          }

          .numbers {
            padding: 90px 6vw;
          }

          .numbersGrid {
            grid-template-columns: 1fr 1fr;
          }

          .numberItem {
            padding: 10px 18px;
          }

          .number {
            font-size: 60px;
          }

          .cafeImageWrap {
            height: 110vw;
            min-height: 420px;
          }

          .cafeTitle {
            font-size: clamp(60px, 17vw, 85px);
          }

          .testimonial {
            min-height: 65vh;
          }

          .quote {
            font-size: clamp(43px, 11.5vw, 68px);
          }

          .cta {
            min-height: 80vh;
          }

          .ctaTitle {
            font-size: clamp(58px, 16vw, 85px);
          }

          .ctaButtons {
            flex-direction: column;
            align-items: flex-start;
          }

          .footerTop {
            flex-direction: column;
            padding-bottom: 55px;
          }

          .footerLinks {
            justify-content: flex-start;
            gap: 20px;
          }

          .footerBottom {
            flex-direction: column;
            gap: 12px;
          }
        }

        @media (max-width: 420px) {
          .brandMark {
            width: 32px;
            height: 32px;
            font-size: 17px;
          }

          .brandName {
            font-size: 17px;
          }

          .brandSub {
            font-size: 5px;
          }

          .heroTitle {
            font-size: 58px;
          }

          .heroBadge {
            display: none;
          }

          .numbersGrid {
            grid-template-columns: 1fr;
          }

          .numberItem,
          .numberItem:nth-child(3) {
            border-left: 0;
            border-top: 1px solid var(--dark-line);
            padding-top: 25px;
          }

          .numberItem:first-child {
            border-top: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }

          .experienceBg {
            background-attachment: scroll;
          }
        }
      `}</style>

      <div
        className="cursorGlow"
        style={{ left: cursor.x, top: cursor.y }}
      />

      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="brand">
          <div className="brandMark">A</div>
          <div>
            <div className="brandName">AURELIA</div>
            <span className="brandSub">COFFEE ROASTERS</span>
          </div>
        </div>

        <div className={`navLinks ${menuOpen ? "open" : ""}`}>
          <span className="navLink" onClick={() => scrollTo("home")}>
            Home
          </span>
          <span className="navLink" onClick={() => scrollTo("story")}>
            Our Story
          </span>
          <span className="navLink" onClick={() => scrollTo("coffee")}>
            Coffee
          </span>
          <span className="navLink" onClick={() => scrollTo("experience")}>
            Experience
          </span>
          <span className="navLink" onClick={() => scrollTo("contact")}>
            Contact
          </span>
        </div>

        <div className="navActions">
          <button className="orderButton" onClick={() => scrollTo("cta")}>
            <span>Order Now</span>
            <Arrow />
          </button>

          <div className="bag">
            <BagIcon />
          </div>

          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="heroBg" />
          <div className="heroGlow" />

          <div className="heroContent">
            <div className="eyebrow">
              <span className="eyebrowLine" />
              Small Batch • Since 2012
            </div>

            <h1 className="heroTitle">
              <span>
                <span>Crafted</span>
              </span>
              <span>
                <span>For Coffee</span>
              </span>
              <span>
                <span>Lovers.</span>
              </span>
            </h1>

            <p className="heroDescription">
              From carefully selected beans to the final pour, every cup is
              crafted with intention.
            </p>

            <div className="heroButtons">
              <button
                className="orderButton"
                onClick={() => scrollTo("coffee")}
              >
                <span>Explore Our Coffee</span>
                <Arrow />
              </button>

              <button
                className="outlineButton"
                onClick={() => scrollTo("contact")}
              >
                <span>Visit Our Café</span>
              </button>
            </div>
          </div>

          <div className="heroBadge">
            <div className="badgeText">
              EST.
              <br />
              2012
              <small>AURELIA</small>
            </div>
          </div>

          <div className="scrollIndicator">
            <div className="scrollLine" />
            Scroll to discover
          </div>
        </section>

        <section className="section intro" id="story">
          <div className="introGrid">
            <div className="reveal">
              <div className="eyebrow darkEyebrow">
                <span className="eyebrowLine" />
                Our Philosophy
              </div>

              <h2 className="introTitle">MORE THAN A CUP.</h2>

              <p className="introText">
                We believe great coffee is not simply made. It is discovered,
                crafted, and shared. Every origin, roast and ritual is chosen
                to create something worth slowing down for.
              </p>

              <div className="signature">
                <span className="signatureLine" />
                Crafted with intention
              </div>
            </div>

            <div className="introImageWrap reveal delay2">
              <img
                className="introImage"
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1600&q=90"
                alt="Premium coffee being prepared in a warm cafe"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="section coffeeSection" id="coffee">
          <div className="sectionHeader reveal">
            <div>
              <div className="sectionLabel">The Collection</div>
              <h2 className="sectionTitle">THE ART OF<br />THE ROAST.</h2>
            </div>

            <p className="sectionHeaderText">
              Three distinctive expressions of coffee, each revealing a
              different side of the world's most extraordinary origins.
            </p>
          </div>

          <div className="coffeeGrid">
            {coffeeCards.map((coffee, index) => (
              <article className="coffeeCard reveal" key={coffee.title}>
                <img
                  className="coffeeCardImage"
                  src={coffee.image}
                  alt={`${coffee.title} premium coffee`}
                  loading="lazy"
                />

                <div className="cardContent">
                  <div className="cardNumber">0{index + 1}</div>
                  <h3 className="cardTitle">{coffee.title}</h3>
                  <p className="cardNotes">{coffee.notes}</p>

                  <div className="explore">
                    <span>Explore Blend</span>
                    <Arrow />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="experienceBg" />

          <div className="experienceContent reveal">
            <br></br>
            <br></br>

            <h2 className="experienceTitle">
              EVERY POUR
              <br />
              TELLS A STORY.
            </h2>

            <p className="experienceText">
              Slow mornings. Deep conversations. Perfect pours. At AURELIA,
              coffee becomes part of the moment, not simply the reason for it.
            </p>

          </div>
        </section>

        <section className="section numbers" id="numbers">
          <div className="numbersGrid">
            <div className="numberItem reveal">
              <div className="number">{counters.years}+</div>
              <div className="numberLabel">Years of Craft</div>
            </div>

            <div className="numberItem reveal delay1">
              <div className="number">{counters.origins}</div>
              <div className="numberLabel">Origin Partners</div>
            </div>

            <div className="numberItem reveal delay2">
              <div className="number">{counters.cups}K+</div>
              <div className="numberLabel">Cups Served</div>
            </div>

            <div className="numberItem reveal delay3">
              <div className="number">{counters.rating}</div>
              <div className="numberLabel">Average Rating</div>
            </div>
          </div>
        </section>

        <section className="section cafe" id="contact">
          <div className="cafeGrid">
            <div className="cafeImageWrap reveal">
              <img
                className="cafeImage"
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=90"
                alt="Elegant AURELIA-style coffee shop interior"
                loading="lazy"
              />
            </div>

            <div className="reveal delay2">
              <div className="sectionLabel">The Café</div>

              <h2 className="cafeTitle">
                YOUR TABLE
                <br />
                IS WAITING.
              </h2>

              <p className="cafeText">
                Step inside AURELIA and stay for a while. Find your favorite
                corner, order something beautiful, and let the day slow down.
              </p>

              <div className="cafeDetails">
                <div>
                  <div className="detailLabel">Address</div>
                  <div className="detailValue">
                    18 Roastery Lane
                    <br />
                    Bengaluru, India
                  </div>
                </div>

                <div>
                  <div className="detailLabel">Opening Hours</div>
                  <div className="detailValue">
                    Mon — Sun
                    <br />
                    7:00 AM — 10:00 PM
                  </div>
                </div>
              </div>

              <button className="darkButton">
                <span>Get Directions</span>
                <Arrow />
              </button>
            </div>
          </div>
        </section>

        <section className="section testimonial">
          <div className="quoteWrap reveal">
            <div className="quoteMark">“</div>

            <blockquote className="quote">
              Some places serve coffee. AURELIA creates a moment.
            </blockquote>

            <div className="author">— Maya R.</div>
          </div>
        </section>

        <section className="section cta" id="cta">
          <div className="ctaBg" />

          <div className="ctaContent reveal">
            <div className="sectionLabel">Your Next Ritual</div>

            <h2 className="ctaTitle">
              YOUR NEXT
              <br />
              FAVORITE CUP
              <br />
              STARTS HERE.
            </h2>

            <div className="ctaButtons">
              <button className="orderButton">
                <span>Order Coffee</span>
                <Arrow />
              </button>

              <button
                className="outlineButton"
                onClick={() => scrollTo("contact")}
              >
                <span>Visit Aurelia</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footerTop reveal">
          <div>
            <div className="footerLogo">AURELIA</div>
            <div className="footerSub">Coffee Roasters</div>
          </div>

          <div className="footerLinks">
            <a
              className="footerLink"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              className="footerLink"
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

            <a className="footerLink" href="mailto:hello@aureliacoffee.com">
              Email
            </a>

            <a
              className="footerLink"
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
            >
              Location
            </a>
          </div>
        </div>

        <div className="footerBottom">
          <span>© 2026 AURELIA COFFEE ROASTERS</span>
          <span>Brewed for the moments that matter.</span>
        </div>
      </footer>
    </div>
  );
}