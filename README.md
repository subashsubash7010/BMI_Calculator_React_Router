# Ex06 BMI Calculator
# Name: Subash M
# Reg No: 212224220109
# Date: 04-12-2026
# AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

# DESIGN STEPS
# STEP 1: Initialize React Project
Create a new React app using create-react-app.
Install React Router using:
npm install react-router-dom
# STEP 2: Set Up Routing
Create routing structure with react-router-dom:

Home route (/) – Intro or Navigation
BMI Calculator route (/bmi)
Result route (/result)
# STEP 3: Design the BMI Form Page
Create a form to accept Height (in cm or m) and Weight (in kg).
On form submit, navigate to the result page with entered values via URL query params or context/state.
# STEP 4: Handle Input Validation
Check if height and weight are valid numbers.
Optionally, show error messages for invalid inputs.
# STEP 5: Perform BMI Calculation
In the result component:
Extract height and weight from the route (URL or passed state).
Apply the BMI formula:
image​

Convert height from cm to m if needed.
# STEP 6: Display Result
Show calculated BMI.
Show category based on BMI range:
Underweight, Normal, Overweight, Obese, etc.
# STEP 7: Navigation Options
Provide a button to go back to the BMI form to calculate again.
STEP 8: Enhancements
Add styling using CSS or Tailwind.
# PROGRAM
App.js
```
import { Link, Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import React, { useState } from "react";

const categories = [
  { label: "Underweight", range: "Below 18.5", max: 18.5 },
  { label: "Healthy", range: "18.5 – 24.9", max: 25 },
  { label: "Overweight", range: "25 – 29.9", max: 30 },
  { label: "Obesity", range: "30 and above", max: Infinity },
];

function Header() {
  return (
    <header className="site-header">
      <Link aria-label="Form and Figure home" className="brand" to="/">
        <span className="brand-mark">f.</span>
        <span>form<span className="brand-amp">&</span>figure</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link className="nav-cta" to="/bmi">Calculate BMI <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}

function PageShell({ children }) {
  return (
    <div className="app-shell">
      <Header />
      {children}
      <footer className="site-footer">
        <span>Small steps, better understanding.</span>
        <span>BMI is a screening tool, not a diagnosis.</span>
      </footer>
    </div>
  );
}

function Home() {
  return (
    <PageShell>
      <main className="home-page">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR WELLNESS, IN PERSPECTIVE</p>
          <h1>A little clarity<br />goes a <span>long way.</span></h1>
          <p className="hero-description">
            Get a quick snapshot of your body mass index, and a little context to help you understand what it means.
          </p>
          <Link className="button button-dark" to="/bmi">Calculate your BMI <span aria-hidden="true">→</span></Link>
          <p className="microcopy">Takes less than a minute <span>·</span> No sign-up needed</p>
        </div>
        <div className="hero-art" aria-label="Decorative illustration showing a balance scale">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-label label-top">A healthier perspective</div>
          <div className="balance">
            <div className="balance-bar" />
            <div className="balance-top" />
            <div className="balance-stem" />
            <div className="balance-base" />
            <div className="balance-pan pan-left"><span /></div>
            <div className="balance-pan pan-right"><span /></div>
          </div>
          <div className="art-spark spark-one">✳</div>
          <div className="art-spark spark-two">✳</div>
          <div className="art-label label-bottom">Balance, not perfection</div>
        </div>
        <div className="home-note">
          <span className="note-icon">i</span>
          <p>BMI is one small piece of the bigger picture. It doesn’t account for muscle mass, age, or individual health factors.</p>
        </div>
      </main>
    </PageShell>
  );
}

function Calculator() {
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("cm");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const heightValue = Number(height);
    const weightValue = Number(weight);
    if (!height.trim() || !weight.trim() || !Number.isFinite(heightValue) || !Number.isFinite(weightValue) || heightValue <= 0 || weightValue <= 0) {
      setError("Enter a valid height and weight greater than zero.");
      return;
    }

    const heightInMeters = unit === "cm" ? heightValue / 100 : heightValue;
    if (heightInMeters < 0.5 || heightInMeters > 2.8 || weightValue > 500) {
      setError("Check your measurements and try again.");
      return;
    }

    setError("");
    window.location.assign(`/result?height=${encodeURIComponent(heightValue)}&unit=${unit}&weight=${encodeURIComponent(weightValue)}`);
  }

  return (
    <PageShell>
      <main className="calculator-page">
        <div className="page-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL SNAPSHOT</p>
          <h1>Let’s find your <span>number.</span></h1>
          <p>A couple of quick measurements are all we need.</p>
        </div>
        <form className="calculator-card" onSubmit={handleSubmit} noValidate>
          <div className="form-heading">
            <span className="step-count">01 / 01</span>
            <h2>Your measurements</h2>
            <p>Use your current height and weight for the most useful estimate.</p>
          </div>
          <div className="field-group">
            <label htmlFor="height">Height</label>
            <div className="input-with-unit">
              <input
                autoComplete="off"
                id="height"
                inputMode="decimal"
                onChange={(event) => setHeight(event.target.value)}
                placeholder={unit === "cm" ? "e.g. 170" : "e.g. 1.70"}
                value={height}
              />
              <select aria-label="Height unit" onChange={(event) => setUnit(event.target.value)} value={unit}>
                <option value="cm">cm</option>
                <option value="m">m</option>
              </select>
            </div>
          </div>
          <div className="field-group">
            <label htmlFor="weight">Weight</label>
            <div className="input-with-unit">
              <input
                autoComplete="off"
                id="weight"
                inputMode="decimal"
                onChange={(event) => setWeight(event.target.value)}
                placeholder="e.g. 68"
                value={weight}
              />
              <span className="unit-label">kg</span>
            </div>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-dark submit-button" type="submit">See my results <span aria-hidden="true">→</span></button>
          <p className="form-footnote"><span aria-hidden="true">⌑</span> Your measurements stay in this browser.</p>
        </form>
      </main>
    </PageShell>
  );
}

function Result() {
  const [searchParams] = useSearchParams();
  const height = Number(searchParams.get("height"));
  const unit = searchParams.get("unit");
  const weight = Number(searchParams.get("weight"));
  const valid = Number.isFinite(height) && height > 0 && Number.isFinite(weight) && weight > 0 && (unit === "cm" || unit === "m");
  if (!valid) return <Navigate replace to="/bmi" />;

  const heightInMeters = unit === "cm" ? height / 100 : height;
  const bmi = weight / (heightInMeters * heightInMeters);
  const category = categories.find((item) => bmi < item.max) ?? categories[categories.length - 1];
  const indicator = Math.max(0, Math.min(100, ((bmi - 14) / 26) * 100));

  return (
    <PageShell>
      <main className="result-page">
        <div className="page-intro result-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL SNAPSHOT</p>
          <h1>Here’s your <span>number.</span></h1>
          <p>A quick estimate, with a little context.</p>
        </div>
        <section aria-label="Your BMI result" className="result-card">
          <div className="result-main">
            <div>
              <p className="result-label">YOUR BODY MASS INDEX</p>
              <div className="bmi-value">{bmi.toFixed(1)}<span> BMI</span></div>
            </div>
            <div className={`category-pill category-${category.label.toLowerCase()}`}>
              <span className="category-dot" />{category.label}
            </div>
          </div>
          <div className="bmi-scale" aria-label={`BMI range indicator at ${bmi.toFixed(1)}`}>
            <div className="scale-track">
              <span className="scale-segment underweight" />
              <span className="scale-segment healthy" />
              <span className="scale-segment overweight" />
              <span className="scale-segment obesity" />
              <span className="scale-marker" style={{ left: `${indicator}%` }} />
            </div>
            <div className="scale-labels">
              {categories.map((item) => <span key={item.label}>{item.label}</span>)}
            </div>
          </div>
          <div className="result-divider" />
          <div className="range-list">
            {categories.map((item, index) => (
              <div className={`range-row ${item.label === category.label ? "range-row-active" : ""}`} key={item.label}>
                <span className="range-name"><span className={`range-dot range-dot-${index}`} />{item.label}</span>
                <span>{item.range}</span>
              </div>
            ))}
          </div>
          <p className="result-disclaimer">BMI is a general screening measure and does not directly measure body fat or overall health. Consider talking with a healthcare professional for personalized guidance.</p>
        </section>
        <Link className="button button-outline" to="/bmi"><span aria-hidden="true">←</span> Calculate again</Link>
      </main>
    </PageShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Home />} path="/" />
      <Route element={<Calculator />} path="/bmi" />
      <Route element={<Result />} path="/result" />
      <Route element={<Navigate replace to="/" />} path="*" />
    </Routes>
  );
}
```
style.css
```
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap");

:root {
  font-family: "DM Sans", sans-serif;
  color: #242d26;
  background: #f5f7f2;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-optical-sizing: auto;
  font-weight: 400;
  --green: #526e55;
  --deep-green: #283c2b;
  --muted: #788078;
}

* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; min-height: 100vh; }
a { color: inherit; text-decoration: none; }
button, input, select { font: inherit; }
.app-shell { display: flex; flex-direction: column; min-height: 100vh; overflow: hidden; }
.site-header { width: min(1120px, calc(100% - 64px)); height: 88px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e5e9e1; }
.brand { display: flex; align-items: center; gap: 10px; font-family: "Manrope", sans-serif; font-size: 17px; font-weight: 800; letter-spacing: -0.8px; }
.brand-mark { display: grid; width: 31px; height: 31px; place-items: center; border-radius: 50%; color: #f7f8f2; background: var(--deep-green); font-family: Georgia, serif; font-size: 21px; font-weight: 400; }
.brand-amp { color: #78966f; }
.site-header nav { display: flex; align-items: center; gap: 34px; font-size: 13px; font-weight: 600; }
.site-header nav > a:first-child { color: #697269; }
.site-header nav a:hover { color: var(--green); }
.nav-cta { padding: 11px 15px; border: 1px solid #dfe5dc; border-radius: 6px; }
.nav-cta span { padding-left: 7px; color: var(--green); }
.home-page { position: relative; display: grid; grid-template-columns: 1fr 0.94fr; align-items: center; column-gap: 48px; width: min(1040px, calc(100% - 64px)); margin: 0 auto; padding: 76px 0 34px; flex: 1; }
.hero-copy { z-index: 1; padding-bottom: 47px; }
.eyebrow { display: flex; align-items: center; gap: 9px; margin: 0 0 23px; color: #717e70; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; }
.eyebrow-dot { width: 7px; height: 7px; border-radius: 50%; background: #8da480; }
h1, h2, p { margin-top: 0; }
h1 { margin-bottom: 20px; font-family: "Manrope", sans-serif; font-size: clamp(42px, 5.2vw, 65px); line-height: 1.1; font-weight: 600; letter-spacing: -3.4px; }
h1 span { color: #71896b; font-family: Georgia, serif; font-style: italic; font-weight: 400; }
.hero-description { max-width: 405px; margin-bottom: 29px; color: #757d75; font-size: 15px; line-height: 1.8; }
.button { display: inline-flex; min-height: 50px; align-items: center; justify-content: center; gap: 23px; padding: 0 20px; border: 0; border-radius: 5px; cursor: pointer; font-size: 13px; font-weight: 600; transition: background 160ms ease, transform 160ms ease; }
.button:hover { transform: translateY(-1px); }
.button-dark { color: #fff; background: #2e4432; }
.button-dark:hover { background: #3d5942; }
.microcopy { margin: 14px 0 0; color: #929991; font-size: 11px; }
.microcopy span { margin: 0 6px; color: #a4b09f; }
.hero-art { position: relative; height: 420px; overflow: hidden; border-radius: 48% 48% 8px 8px; background: #e9eee4; }
.art-orbit { position: absolute; width: 295px; height: 295px; top: 62px; left: 50%; border: 1px solid #d5dfd0; border-radius: 50%; transform: translateX(-50%); }
.orbit-two { width: 235px; height: 235px; top: 92px; border-color: #dbe3d7; }
.art-sun { position: absolute; width: 78px; height: 78px; top: 77px; right: 77px; border-radius: 50%; background: #d4dfca; }
.art-label { position: absolute; z-index: 2; padding: 9px 13px; border: 1px solid #dfe5da; border-radius: 4px; color: #63715e; background: #f5f7f2; font-size: 10px; letter-spacing: .2px; }
.label-top { top: 47px; left: 30px; }
.label-bottom { right: 27px; bottom: 45px; }
.balance { position: absolute; width: 260px; height: 235px; top: 124px; left: 50%; transform: translateX(-50%); }
.balance-bar { position: absolute; width: 220px; height: 5px; top: 34px; left: 20px; border-radius: 4px; background: #50694f; transform: rotate(-1deg); }
.balance-top { position: absolute; width: 21px; height: 21px; top: 24px; left: 119px; border: 4px solid #50694f; border-radius: 50%; background: #e9eee4; }
.balance-stem { position: absolute; width: 5px; height: 155px; top: 43px; left: 128px; background: #50694f; }
.balance-base { position: absolute; width: 105px; height: 7px; bottom: 8px; left: 78px; border-radius: 50%; background: #50694f; }
.balance-pan { position: absolute; width: 78px; height: 49px; top: 78px; border-bottom: 3px solid #718a69; border-radius: 0 0 50% 50%; }
.balance-pan:before, .balance-pan:after { position: absolute; top: -43px; width: 2px; height: 45px; content: ""; background: #8ca181; }
.balance-pan:before { left: 12px; transform: rotate(-7deg); }
.balance-pan:after { right: 12px; transform: rotate(7deg); }
.pan-left { left: 5px; }
.pan-right { right: 5px; top: 82px; }
.balance-pan span { position: absolute; bottom: 0; left: 50%; width: 35px; height: 30px; border-radius: 45% 45% 50% 50%; background: #c4d2b9; transform: translateX(-50%); }
.pan-right span { width: 42px; height: 25px; background: #d3ddc9; }
.art-spark { position: absolute; color: #8ca181; font-size: 19px; }
.spark-one { top: 160px; right: 36px; }
.spark-two { bottom: 94px; left: 38px; font-size: 14px; }
.home-note { grid-column: 1 / -1; display: flex; align-items: flex-start; gap: 11px; max-width: 610px; margin-top: 43px; padding-top: 18px; border-top: 1px solid #e2e8de; }
.note-icon { display: grid; width: 17px; height: 17px; flex: 0 0 17px; place-items: center; margin-top: 1px; border: 1px solid #aeb9a8; border-radius: 50%; color: #71816d; font-family: Georgia, serif; font-size: 11px; }
.home-note p { max-width: 540px; margin: 0; color: #858d84; font-size: 11px; line-height: 1.7; }
.site-footer { display: flex; width: min(1120px, calc(100% - 64px)); min-height: 54px; align-items: center; justify-content: space-between; margin: 0 auto; border-top: 1px solid #e5e9e1; color: #929990; font-size: 10px; }
.calculator-page, .result-page { width: min(620px, calc(100% - 40px)); flex: 1; margin: 0 auto; padding: 62px 0 54px; }
.page-intro { margin-bottom: 30px; text-align: center; }
.page-intro .eyebrow { justify-content: center; margin-bottom: 15px; }
.page-intro h1 { margin-bottom: 9px; font-size: clamp(36px, 5vw, 48px); letter-spacing: -2.3px; }
.page-intro > p:last-child { margin-bottom: 0; color: #818a80; font-size: 13px; }
.calculator-card, .result-card { padding: 31px 36px; border: 1px solid #e4e9e0; border-radius: 8px; background: #fff; box-shadow: 0 12px 35px #3445320a; }
.form-heading { position: relative; margin-bottom: 25px; padding-bottom: 19px; border-bottom: 1px solid #edf0eb; }
.step-count { position: absolute; top: 4px; right: 0; color: #9da69b; font-size: 10px; letter-spacing: .8px; }
.form-heading h2 { margin-bottom: 6px; font-family: "Manrope", sans-serif; font-size: 18px; letter-spacing: -.5px; }
.form-heading p { margin: 0; color: #878f86; font-size: 12px; line-height: 1.6; }
.field-group { margin: 19px 0; }
.field-group label { display: block; margin-bottom: 8px; color: #39453a; font-size: 12px; font-weight: 600; }
.input-with-unit { display: flex; height: 49px; align-items: center; overflow: hidden; border: 1px solid #dfe5dc; border-radius: 4px; background: #fff; transition: border-color 150ms ease, box-shadow 150ms ease; }
.input-with-unit:focus-within { border-color: #82977c; box-shadow: 0 0 0 3px #8aa1841c; }
.input-with-unit input { width: 100%; height: 100%; padding: 0 14px; border: 0; outline: 0; color: #344135; background: transparent; font-size: 14px; }
.input-with-unit input::placeholder { color: #b0b7ae; }
.input-with-unit select, .unit-label { height: 100%; min-width: 66px; padding: 0 14px; border: 0; border-left: 1px solid #e7ebe4; outline: none; color: #61735d; background: #f8faf6; font-size: 12px; }
.unit-label { display: flex; align-items: center; justify-content: center; color: #7d897a; }
.form-error { margin: 12px 0 0; color: #a4443d; font-size: 12px; }
.submit-button { width: 100%; margin-top: 15px; }
.form-footnote { margin: 16px 0 0; color: #929a91; text-align: center; font-size: 10px; }
.form-footnote span { margin-right: 5px; color: #789072; font-size: 14px; }
.result-page { width: min(620px, calc(100% - 40px)); padding-top: 54px; text-align: center; }
.result-intro { margin-bottom: 24px; }
.result-card { padding: 27px 32px 22px; text-align: left; }
.result-main { display: flex; align-items: flex-end; justify-content: space-between; }
.result-label { margin-bottom: 5px; color: #899187; font-size: 9px; font-weight: 700; letter-spacing: 1.1px; }
.bmi-value { color: #2c4030; font-family: "Manrope", sans-serif; font-size: 52px; font-weight: 600; letter-spacing: -3px; line-height: 1.1; }
.bmi-value span { color: #899187; font-family: "DM Sans", sans-serif; font-size: 12px; font-weight: 500; letter-spacing: 0; }
.category-pill { display: inline-flex; align-items: center; gap: 7px; margin-bottom: 7px; padding: 8px 11px; border-radius: 20px; color: #52714c; background: #edf4e9; font-size: 11px; font-weight: 600; }
.category-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.category-underweight { color: #6181a0; background: #eff5fa; }
.category-overweight { color: #a2763d; background: #fbf3e7; }
.category-obesity { color: #a65c4e; background: #fbefec; }
.bmi-scale { margin: 27px 0 21px; }
.scale-track { position: relative; display: flex; height: 8px; overflow: visible; gap: 3px; }
.scale-segment { height: 100%; border-radius: 5px; }
.underweight { width: 18%; background: #a7bfd1; }
.healthy { width: 25%; background: #a9bf9f; }
.overweight { width: 22%; background: #e3c28e; }
.obesity { flex: 1; background: #d8a093; }
.scale-marker { position: absolute; top: -4px; width: 3px; height: 16px; border: 1px solid white; border-radius: 3px; background: #344b37; box-shadow: 0 1px 5px #263b2b55; transform: translateX(-50%); }
.scale-labels { display: flex; justify-content: space-between; margin-top: 9px; color: #969d94; font-size: 9px; }
.result-divider { height: 1px; background: #edf0eb; }
.range-list { padding: 10px 0; }
.range-row { display: flex; justify-content: space-between; padding: 8px 2px; color: #899187; font-size: 11px; }
.range-row-active { color: #3d503e; font-weight: 600; }
.range-name { display: flex; align-items: center; gap: 8px; }
.range-dot { width: 7px; height: 7px; border-radius: 50%; background: #a7bfd1; }
.range-dot-1 { background: #a9bf9f; }
.range-dot-2 { background: #e3c28e; }
.range-dot-3 { background: #d8a093; }
.result-disclaimer { margin: 9px 0 0; padding-top: 14px; border-top: 1px solid #edf0eb; color: #929a91; font-size: 10px; line-height: 1.65; }
.button-outline { min-height: 43px; margin-top: 18px; border: 1px solid #dce4d9; color: #52674f; background: transparent; }
.button-outline:hover { background: #edf1e9; }

@media (max-width: 700px) {
  .site-header { width: calc(100% - 40px); height: 72px; }
  .site-header nav { gap: 15px; font-size: 12px; }
  .nav-cta { padding: 9px 10px; }
  .home-page { grid-template-columns: 1fr; width: calc(100% - 40px); padding-top: 56px; }
  .hero-copy { padding-bottom: 25px; }
  h1 { font-size: clamp(45px, 10vw, 62px); }
  .hero-art { width: min(100%, 430px); height: 340px; justify-self: center; }
  .art-orbit { top: 22px; }
  .orbit-two { top: 52px; }
  .art-sun { top: 45px; }
  .balance { top: 94px; }
  .label-top { top: 25px; }
  .label-bottom { bottom: 25px; }
  .home-note { margin-top: 27px; }
  .site-footer { width: calc(100% - 40px); gap: 20px; padding: 14px 0; font-size: 9px; }
}

@media (max-width: 440px) {
  .brand { gap: 7px; font-size: 15px; }
  .site-header nav { gap: 11px; }
  .nav-cta { font-size: 11px; }
  .hero-description { font-size: 14px; }
  .calculator-page, .result-page { padding-top: 43px; }
  .calculator-card, .result-card { padding: 24px 20px; }
  .page-intro h1 { letter-spacing: -1.7px; }
  .result-page { width: calc(100% - 28px); }
  .bmi-value { font-size: 45px; }
  .category-pill { padding: 7px 9px; font-size: 10px; }
  .scale-labels { font-size: 8px; }
  .site-footer { flex-direction: column; align-items: flex-start; justify-content: center; gap: 5px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
}
```
# OUTPUT : 
![alt text](<Screenshot 2026-12-05 140450.png>)
![alt text](<Screenshot 2026-12-05 134426.png>)
![alt text](<Screenshot 2026-12-05 134512.png>)
![alt text](<Screenshot 2026-12-05 134522.png>)

# RESULT : 
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
