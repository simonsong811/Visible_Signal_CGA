import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BookOpen,
  Brain,
  Check,
  ChevronRight,
  ClipboardCheck,
  Droplets,
  ExternalLink,
  FileText,
  Gauge,
  HeartPulse,
  Info,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

const symptomStates = {
  absent: {
    label: "Stable absence",
    observed: "36.0%",
    note: "Reference state; the dynamic risk window appears closed.",
  },
  onset: {
    label: "New onset",
    observed: "Elevated",
    note: "A new visible change should prompt review beyond the bowel or bladder complaint.",
  },
  remission: {
    label: "Remission",
    observed: "61.1%",
    note: "Risk cooled relative to persistence, but did not return to stable absence.",
  },
  relapse: {
    label: "Relapse",
    observed: "67.9%",
    note: "Recurrence suggests that the multidimensional risk window has reopened.",
  },
  persistent: {
    label: "Persistent",
    observed: "80.8%",
    note: "Persistence marked the highest observed dynamic risk in CHARLS.",
  },
};

const assessmentDomains = [
  ["cognition", "Cognitive concern", Brain],
  ["function", "ADL/IADL limitation", Activity],
  ["mobility", "Gait, mobility or falls", HeartPulse],
  ["nutrition", "Nutrition concern", Droplets],
  ["mood", "Mood or sleep concern", Activity],
  ["medication", "Medication burden", ClipboardCheck],
  ["caregiver", "Caregiver strain", Users],
];

const cohortRows = [
  {
    cohort: "CHARLS",
    role: "Primary evidence",
    finding: "Prediction gain, decision curves, dynamic symptom states and early-vulnerability strata.",
  },
  {
    cohort: "ELSA / SHARE",
    role: "Direction checks",
    finding: "Ageing-cohort consistency, with cohort-specific exposure definitions and effect sizes.",
  },
  {
    cohort: "HRS",
    role: "Functional boundary",
    finding: "Cognitive prediction gain attenuated after functional limitations entered the model.",
  },
  {
    cohort: "PPMI",
    role: "Neurodegenerative context",
    finding: "Bowel/autonomic information supported plausibility but is not directly generalisable to community ageing.",
  },
];

const figures = [
  {
    id: "clinical",
    label: "Clinical utility",
    title: "Prediction gain and CGA decision zone",
    src: "/evidence/Figure_1_clinical_translation.png",
    alt: "Clinical translation figure showing predicted risk, symptom burden and decision curve analysis.",
  },
  {
    id: "dynamic",
    label: "Dynamic states",
    title: "Remission, relapse and persistence",
    src: "/evidence/Figure_2_dynamic_transition.png",
    alt: "Dynamic symptom transition figure showing subsequent overall and non-cognitive adverse risk.",
  },
  {
    id: "boundary",
    label: "Clinical boundary",
    title: "Early visibility and phenotype specificity",
    src: "/evidence/Figure_3_early_visibility_phenotype.png",
    alt: "Figure showing vulnerability strata, cognitive domains and phenotype-specific analyses.",
  },
];

function getDecision({ riskAvailable, baseRisk, symptom, domains }) {
  const activeDomains = Object.values(domains).filter(Boolean).length;
  const dynamicConcern = symptom === "onset" || symptom === "relapse" || symptom === "persistent";

  if (!riskAvailable) {
    if (dynamicConcern && activeDomains >= 2) {
      return {
        level: "review",
        title: "Multidomain review is warranted",
        action: "Complete a structured geriatric screen and obtain a validated near-term risk estimate where available.",
        reason: "A new, recurrent or persistent symptom is present alongside multiple vulnerability domains.",
      };
    }
    if (symptom !== "absent" || activeDomains > 0) {
      return {
        level: "watch",
        title: "Broaden assessment and reassess",
        action: "Document the symptom change, review the affected domains and repeat risk estimation if the clinical state changes.",
        reason: "The manuscript supports symptom recognition as a prompt, but not a stand-alone diagnostic rule.",
      };
    }
    return {
      level: "routine",
      title: "Routine follow-up",
      action: "No study-defined CGA trigger is present. Continue usual clinical review.",
      reason: "Stable symptom absence is the reference trajectory in the dynamic analysis.",
    };
  }

  if (baseRisk > 50) {
    return {
      level: "review",
      title: "Prioritise CGA consideration",
      action: "The entered risk is above the candidate decision zone. Consider timely CGA if clinically appropriate.",
      reason: "The 0.35–0.50 range is a candidate action zone, not a diagnostic cutoff.",
    };
  }

  if (baseRisk >= 35) {
    return {
      level: "trigger",
      title: "CGA consideration supported",
      action: "The entered risk falls within the candidate 0.35–0.50 decision zone identified by CHARLS decision curves.",
      reason: symptom === "absent"
        ? "Confirm the current symptom state before using it as an escalation prompt."
        : "The visible symptom can add clinical value by making multidimensional risk easier to recognise.",
    };
  }

  if (dynamicConcern || activeDomains >= 3) {
    return {
      level: "watch",
      title: "Below zone, but repeat review",
      action: "The entered risk is below 0.35, but the dynamic symptom state or domain burden supports closer reassessment.",
      reason: "Relapse and persistence remained prognostically informative, and thresholds should not override clinical judgement.",
    };
  }

  return {
    level: "routine",
    title: "Below candidate trigger zone",
    action: "Continue usual care and reassess if toileting, continence, cognition or function changes.",
    reason: "The study did not support using the symptom as an isolated cognitive screen.",
  };
}

function fluidInterpretation(fluid) {
  if (fluid < 1000) {
    return "Low reported intake warrants hydration, renal, cardiac and bowel-management review; it is not part of the validated prediction model.";
  }
  if (fluid > 2500) {
    return "Higher intake requires interpretation in renal, cardiac and medication context; more fluid is not automatically safer.";
  }
  return "Reported intake is displayed as management context only and does not alter the CGA decision threshold.";
}

function App() {
  const [riskAvailable, setRiskAvailable] = useState(true);
  const [baseRisk, setBaseRisk] = useState(42);
  const [symptom, setSymptom] = useState("onset");
  const [vulnerability, setVulnerability] = useState("middle");
  const [fluid, setFluid] = useState(1400);
  const [domains, setDomains] = useState({
    cognition: true,
    function: true,
    mobility: false,
    nutrition: false,
    mood: false,
    medication: true,
    caregiver: false,
  });
  const [activeFigure, setActiveFigure] = useState("clinical");

  const decision = useMemo(
    () => getDecision({ riskAvailable, baseRisk, symptom, domains }),
    [riskAvailable, baseRisk, symptom, domains],
  );
  const selectedFigure = figures.find((figure) => figure.id === activeFigure);
  const activeDomainCount = Object.values(domains).filter(Boolean).length;

  const toggleDomain = (key) => {
    setDomains((current) => ({ ...current, [key]: !current[key] }));
  };

  const resetAssessment = () => {
    setRiskAvailable(true);
    setBaseRisk(42);
    setSymptom("onset");
    setVulnerability("middle");
    setFluid(1400);
    setDomains({
      cognition: true,
      function: true,
      mobility: false,
      nutrition: false,
      mood: false,
      medication: true,
      caregiver: false,
    });
  };

  return (
    <main>
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#assessment">
          <Stethoscope size={19} aria-hidden="true" />
          <span>Visible Signal</span>
          <small>Research prototype</small>
        </a>
        <div className="navlinks">
          <a href="#assessment">Assessment</a>
          <a href="#evidence">Evidence</a>
          <a href="#pathway">Clinical pathway</a>
          <a href="#limits">Limits</a>
        </div>
      </nav>

      <header className="study-header">
        <div>
          <p className="kicker">Cognitive and multidimensional vulnerability transition</p>
          <h1>Constipation-related toileting and continence difficulty as a prompt to look wider</h1>
        </div>
        <div className="header-statement">
          <ShieldCheck size={22} aria-hidden="true" />
          <p>Risk recognition and assessment escalation, not diagnosis, causation or treatment guidance.</p>
        </div>
      </header>

      <section className="assessment-section" id="assessment">
        <div className="section-title-row">
          <div>
            <p className="section-index">01 / Clinical decision support</p>
            <h2>Should this visible change prompt comprehensive geriatric assessment?</h2>
          </div>
          <button className="icon-button" type="button" onClick={resetAssessment} title="Reset assessment" aria-label="Reset assessment">
            <RefreshCw size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="assessment-grid">
          <div className="assessment-form">
            <fieldset>
              <legend>Current symptom state</legend>
              <div className="segmented symptom-segmented" role="radiogroup" aria-label="Current symptom state">
                {Object.entries(symptomStates).map(([key, state]) => (
                  <button
                    type="button"
                    key={key}
                    className={symptom === key ? "selected" : ""}
                    aria-pressed={symptom === key}
                    onClick={() => setSymptom(key)}
                  >
                    {state.label}
                  </button>
                ))}
              </div>
              <p className="field-note">{symptomStates[symptom].note}</p>
            </fieldset>

            <div className="form-columns">
              <fieldset>
                <legend>Baseline vulnerability</legend>
                <div className="segmented" role="radiogroup" aria-label="Baseline vulnerability">
                  {[["low", "Low"], ["middle", "Middle"], ["high", "High"]].map(([key, label]) => (
                    <button
                      type="button"
                      key={key}
                      className={vulnerability === key ? "selected" : ""}
                      aria-pressed={vulnerability === key}
                      onClick={() => setVulnerability(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <p className="field-note">
                  {vulnerability === "high"
                    ? "Interpret with a risk-ceiling effect: the incremental signal was smaller after vulnerability was already severe."
                    : "The symptom was most informative in low-to-middle vulnerability strata."}
                </p>
              </fieldset>

              <fieldset>
                <legend>Validated risk estimate available?</legend>
                <div className="segmented" role="radiogroup" aria-label="Validated risk estimate availability">
                  <button type="button" className={riskAvailable ? "selected" : ""} aria-pressed={riskAvailable} onClick={() => setRiskAvailable(true)}>Yes</button>
                  <button type="button" className={!riskAvailable ? "selected" : ""} aria-pressed={!riskAvailable} onClick={() => setRiskAvailable(false)}>No</button>
                </div>
              </fieldset>
            </div>

            {riskAvailable && (
              <fieldset className="risk-input-block">
                <div className="legend-line">
                  <legend>Existing near-term multidimensional risk</legend>
                  <output>{baseRisk}%</output>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="1"
                  value={baseRisk}
                  onChange={(event) => setBaseRisk(Number(event.target.value))}
                  aria-label="Existing predicted multidimensional risk"
                  aria-valuetext={`${baseRisk} percent`}
                />
                <div className="threshold-track" aria-hidden="true">
                  <span>Below 0.35</span>
                  <span className="trigger-zone">0.35–0.50 candidate zone</span>
                  <span>Above 0.50</span>
                </div>
                <p className="field-note"><Info size={15} aria-hidden="true" /> Enter a risk produced by an externally validated clinical model. This prototype does not calculate individual probability.</p>
              </fieldset>
            )}

            <fieldset>
              <div className="legend-line">
                <legend>Domains currently affected</legend>
                <span>{activeDomainCount} selected</span>
              </div>
              <div className="domain-grid">
                {assessmentDomains.map(([key, label, Icon]) => (
                  <button
                    type="button"
                    key={key}
                    className={domains[key] ? "domain-button selected" : "domain-button"}
                    aria-pressed={domains[key]}
                    onClick={() => toggleDomain(key)}
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span>{label}</span>
                    {domains[key] && <Check size={16} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="fluid-field">
              <div className="legend-line">
                <legend>Reported daily liquid intake</legend>
                <output>{fluid.toLocaleString()} mL/day</output>
              </div>
              <div className="fluid-control">
                <Droplets size={21} aria-hidden="true" />
                <input
                  type="range"
                  min="400"
                  max="3200"
                  step="50"
                  value={fluid}
                  onChange={(event) => setFluid(Number(event.target.value))}
                  aria-label="Reported daily liquid intake"
                  aria-valuetext={`${fluid} millilitres per day`}
                />
              </div>
              <p className="field-note">{fluidInterpretation(fluid)}</p>
            </fieldset>
          </div>

          <aside className={`decision-panel ${decision.level}`} aria-live="polite">
            <div className="decision-label">
              <Gauge size={20} aria-hidden="true" />
              Assessment escalation
            </div>
            <h3>{decision.title}</h3>
            <p className="decision-action">{decision.action}</p>

            <div className="decision-context">
              <div><span>Entered risk</span><b>{riskAvailable ? `${baseRisk}%` : "Not available"}</b></div>
              <div><span>Symptom state</span><b>{symptomStates[symptom].label}</b></div>
              <div><span>Observed t+2 risk*</span><b>{symptomStates[symptom].observed}</b></div>
            </div>

            <div className="reason-box"><Info size={18} aria-hidden="true" /><p>{decision.reason}</p></div>

            <div className="cga-list">
              <div className="cga-list-title"><ClipboardCheck size={18} aria-hidden="true" /><b>CGA domains</b></div>
              {[
                "Cognition and delirium risk",
                "ADL/IADL and mobility",
                "Gait, falls and safety",
                "Nutrition, bowel and bladder",
                "Mood, sleep and social support",
                "Multimorbidity and medication burden",
              ].map((item) => <span key={item}><Check size={14} aria-hidden="true" />{item}</span>)}
            </div>
            <small>*Observed CHARLS state-specific proportion, not an individual prediction.</small>
          </aside>
        </div>
      </section>

      <section className="evidence-section" id="evidence">
        <div className="section-title-row">
          <div>
            <p className="section-index">02 / Evidence aligned to the manuscript</p>
            <h2>The signal improves recognition of multidimensional prognosis, not low cognition alone</h2>
          </div>
        </div>

        <div className="key-results" aria-label="Primary prediction results">
          <article><span>High non-cognitive vulnerability</span><b>0.790 → 0.804</b><p>ΔAUC 0.0138 · Brier change −0.0048 · P&lt;0.001</p></article>
          <article><span>Overall adverse state</span><b>0.766 → 0.777</b><p>ΔAUC 0.0110 · Brier change −0.0040 · P&lt;0.001</p></article>
          <article className="neutral-result"><span>Low cognition alone</span><b>ΔAUC 0.0001</b><p>P=0.262 · not a cognition-only screening tool</p></article>
        </div>

        <div className="trajectory-panel">
          <div className="trajectory-copy">
            <p className="mini-label">Dynamic risk window</p>
            <h3>Remission lowers risk; relapse and persistence keep the window open</h3>
            <p>Subsequent overall adverse risk followed an ordered four-state gradient. These are observed group proportions, not treatment effects.</p>
          </div>
          <div className="trajectory-bars">
            {[["Stable absence", 36.0, "reference"], ["Remission", 61.1, "remission"], ["Relapse", 67.9, "relapse"], ["Persistent", 80.8, "persistent"]].map(([label, value, className]) => (
              <div className="trajectory-row" key={label}><span>{label}</span><div><i className={className} style={{ width: `${value}%` }} /></div><b>{value.toFixed(1)}%</b></div>
            ))}
          </div>
        </div>

        <div className="figure-browser">
          <div className="figure-tabs" role="tablist" aria-label="Main manuscript figures">
            {figures.map((figure) => (
              <button type="button" role="tab" key={figure.id} aria-selected={activeFigure === figure.id} className={activeFigure === figure.id ? "selected" : ""} onClick={() => setActiveFigure(figure.id)}>
                <BarChart3 size={17} aria-hidden="true" /><span>{figure.label}</span>
              </button>
            ))}
          </div>
          <figure>
            <div className="figure-heading">
              <div><span>Manuscript figure</span><h3>{selectedFigure.title}</h3></div>
              <a href={selectedFigure.src} target="_blank" rel="noreferrer" title="Open full-size figure" aria-label="Open full-size figure"><ExternalLink size={18} aria-hidden="true" /></a>
            </div>
            <img src={selectedFigure.src} alt={selectedFigure.alt} />
          </figure>
        </div>
      </section>

      <section className="pathway-section" id="pathway">
        <div className="section-title-row"><div><p className="section-index">03 / Clinical pathway</p><h2>A visible symptom becomes useful when it changes what clinicians assess next</h2></div></div>
        <ol className="pathway-list">
          {[
            ["Recognise change", "Document new, recurrent or persistent bowel, toileting or continence difficulty."],
            ["Estimate multidimensional risk", "Use a validated model based on routine age, cognition, function, chronic disease and lifestyle data."],
            ["Consider CGA", "At predicted risks around 0.35–0.50, use the symptom as an additional prompt for assessment escalation."],
            ["Assess connected domains", "Review cognition, ADL/IADL, gait, falls, nutrition, mood, sleep, medication and caregiver needs."],
            ["Monitor the state", "Track remission, relapse and persistence without treating symptom change as proof of cognitive recovery."],
          ].map(([title, body], index) => (
            <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{body}</p></div>{index < 4 && <ChevronRight size={20} aria-hidden="true" />}</li>
          ))}
        </ol>
      </section>

      <section className="limits-section" id="limits">
        <div className="section-title-row"><div><p className="section-index">04 / Transportability and limits</p><h2>Different cohorts support different parts of the clinical argument</h2></div></div>
        <div className="cohort-table" role="table" aria-label="Cross-cohort evidence hierarchy">
          <div className="cohort-head" role="row"><span role="columnheader">Cohort</span><span role="columnheader">Analytic role</span><span role="columnheader">Interpretation</span></div>
          {cohortRows.map((row) => (
            <div className="cohort-row" role="row" key={row.cohort}><b role="cell">{row.cohort}</b><span role="cell">{row.role}</span><p role="cell">{row.finding}</p></div>
          ))}
        </div>

        <div className="boundary-grid">
          <article><AlertTriangle size={21} aria-hidden="true" /><div><h3>Not a causal claim</h3><p>RI-CLPM, competing-risk and medication analyses do not establish a direct bowel-to-cognition pathway or treatment effect.</p></div></article>
          <article><Brain size={21} aria-hidden="true" /><div><h3>Not a cognitive screen</h3><p>Memory and attention/executive signals were modest, while cognition-only prediction gain was negligible.</p></div></article>
          <article><Stethoscope size={21} aria-hidden="true" /><div><h3>Assessment, not diagnosis</h3><p>The 0.35–0.50 range is a candidate CGA consideration zone and should not be used as a universal cutoff.</p></div></article>
        </div>
      </section>

      <footer>
        <div className="footer-title"><FileText size={20} aria-hidden="true" /><div><b>Manuscript-aligned research prototype</b><span>Content version 2026.07 · no personal health information is stored</span></div></div>
        <div className="footer-meta"><span>Yu Song, Zhen-hui Zhang, Ying-zi Hu, Shiyu Gao, Ying-chao Liu</span><span>The Second Affiliated Hospital of Zhejiang Chinese Medical University</span></div>
        <div className="footer-warning"><BookOpen size={18} aria-hidden="true" /><span>For research communication and clinician discussion only. Not for patient self-diagnosis or automated clinical decision-making.</span></div>
      </footer>
    </main>
  );
}

export default App;
