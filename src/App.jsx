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
