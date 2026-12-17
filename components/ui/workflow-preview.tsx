"use client";

import { useEffect, useRef, type CSSProperties } from "react";

function Assistant() {
  return <div className="chat-scene">
    <div className="sample-user">When does the office open?</div>
    <div className="sample-look">✦ &nbsp; Checking the handbook…</div>
    <div className="sample-answer">At 9 am, Monday to Friday.<small>Office handbook · Hours</small></div>
  </div>;
}

function Roster() {
  const rows = [
    ["Asha", "M", "M", "E", "E", "N", "–", "–"],
    ["Dev", "E", "–", "M", "M", "E", "N", "–"],
    ["Ira", "N", "–", "–", "N", "–", "M", "M"],
    ["Sam", "–", "N", "–", "–", "M", "E", "N"],
    ["Jay", "–", "E", "N", "–", "–", "–", "E"],
  ];
  return <div className="roster-scene">
    <div>{["Shift", "Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(day => <span key={day}>{day}</span>)}</div>
    {rows.map(([name, ...days], row) => <div key={name}><span>{name}</span>
      {days.map((shift, day) => <i key={day} data-shift={shift} style={{ animationDelay: `${day * .22 + row * .09}s` }}>{shift}</i>)}
    </div>)}
  </div>;
}

function Vision({ face = false }: { face?: boolean }) {
  return <div className="vision-scene">
    <div className={face ? "scan-face" : "scan-skin"}><i /></div>
    <div><small>{face ? "ORL dataset" : "Image classifier"}</small>
      <b>{face ? "40 people" : "23 classes"}</b>
      <strong>{face ? "98.75%" : "94.52%"}</strong>
      <small>{face ? "Test accuracy" : "Peak validation"}</small>
    </div>
  </div>;
}

function Questions() {
  return <div className="question-scene">
    <div className="paper"><b>PDF</b><i /><i /><i /><i /></div>
    <span>→</span>
    <div className="quiz">Which model groups similar points?
      <b>A &nbsp; Linear regression</b><b>B &nbsp; K-Means ✓</b>
    </div>
  </div>;
}

function Artwork() {
  return <div className="image-scene">
    <div className="landscape"><i /></div>
    <p>✦ &nbsp; Sunset over violet dunes</p>
  </div>;
}

function Forecast({ cash = false }: { cash?: boolean }) {
  const values = cash ? [24, 21, 15, 18, 16, 28, 32, 53, 67, 76, 65, 62, 84, 90, 75, 64, 61, 72, 78, 83, 64, 47, 33, 26]
    : [31, 43, 38, 51, 60, 78, 57, 52, 70, 64, 82, 95];
  return <div className="forecast-scene">
    <div><b>{cash ? "Cash demand" : "Item sales"}</b><span>● &nbsp;Forecast</span></div>
    <div>{values.map((height, i) =>
      <i key={i} className={i >= values.length * .66 ? "prediction" : ""} style={{ height: height + "%", animationDelay: i * .075 + "s" }} />)}
    </div>
    <div>{(cash ? ["00:00", "06:00", "12:00", "18:00"] : ["Jan", "Apr", "Jul", "Oct"]).map(label => <span key={label}>{label}</span>)}</div>
  </div>;
}

function Turnover() {
  return <div className="attrition-scene">
    <b>Attrition · Cross-validated F1</b>
    {([["Logistic regression", .787], ["Random forest", .984], ["Gradient boosting", .962]] as const).map(([title, value]) =>
      <div key={title}>{title}<span>{value}</span><i style={{ width: value * 100 + "%" }} /></div>)}
  </div>;
}

function Clusters() {
  return <div className="cluster-scene">
    {Array.from({ length: 72 }, (_, i) => {
      const group = i % 3;
      const distance = Math.sqrt(i / 72);
      const x = [23, 52, 78][group] + 15 * distance * Math.cos(i * 2.4);
      const y = [64, 27, 65][group] + 24 * distance * Math.sin(i * 2.4);
      return <i key={i} style={{
        left: x.toFixed(3) + "%", top: y.toFixed(3) + "%",
        "--x": ((i * 37 % 94 + 3 - x) * .72).toFixed(3) + "cqw",
        "--y": ((i * 19 % 90 + 5 - y) * .40).toFixed(3) + "cqw",
      } as CSSProperties} />;
    })}
  </div>;
}

function Loan() {
  return <div className="loan-scene">
    <div>Loan application<b>Income</b><i /><b>Loan term</b><i /></div>
    <div><i />Default risk<small>Sample score</small></div>
  </div>;
}

function Rental() {
  return <div className="rental-scene">
    <div className="road"><i /></div>
    <div><b>Daily rental</b><span>3 days × ₹1,200</span><strong>₹3,600</strong></div>
  </div>;
}

const scenes: Record<string, React.ReactNode> = {
  "enterprise-ai-assistant": <Assistant />,
  "ai-workforce-scheduler": <Roster />,
  "skin-care-assistant": <Vision />,
  "rag-mcq-generator": <Questions />,
  "ai-image-generation-platform": <Artwork />,
  "facial-recognition-cnn": <Vision face />,
  "sales-forecasting": <Forecast />,
  "atm-cash-demand-forecasting": <Forecast cash />,
  "employee-turnover-analytics": <Turnover />,
  "market-segmentation": <Clusters />,
  "home-loan-prediction": <Loan />,
  "car-rental-system": <Rental />,
};

export function WorkflowPreview({ slug }: { slug: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current!;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.classList.toggle("visible-preview", entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={host} className="scene" data-project={slug} aria-hidden="true">
    {scenes[slug]}
    <small className="sample-label">Illustration</small>
  </div>;
}
