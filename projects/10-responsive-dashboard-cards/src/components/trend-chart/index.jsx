import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./styles.module.css";

const series = {
  Week: { amount: "84.6%", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], points: "0,114 92,88 184,102 276,58 368,72 460,32 552,48" },
  Month: { amount: "91.2%", labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7"], points: "0,128 92,108 184,82 276,96 368,55 460,62 552,22" },
};

const TrendChart = ({ range }) => {
  const data = series[range];
  return (
    <article className={styles.card} aria-labelledby="trend-title">
      <div className={styles.header}>
        <div><p className={styles.kicker}>PROJECT PULSE</p><h3 id="trend-title">Weekly momentum</h3></div>
        <span className={styles.percent}><FiArrowUpRight aria-hidden="true" /> {data.amount}</span>
      </div>
      <p className={styles.caption}>Tasks moving toward completion</p>
      <div className={styles.chart} role="img" aria-label={`${range} project momentum trend: ${data.amount} of planned work completed`}>
        <div className={styles.axis}><span>100%</span><span>75%</span><span>50%</span><span>25%</span></div>
        <svg viewBox="0 0 552 160" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="momentum-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#78b96e" stopOpacity="0.28" /><stop offset="100%" stopColor="#78b96e" stopOpacity="0" /></linearGradient></defs>
          <path className={styles.area} d={`M ${data.points.replaceAll(" ", " L ")} L 552 160 L 0 160 Z`} />
          <polyline className={styles.line} points={data.points} />
          {data.points.split(" ").map((point, index) => { const [cx, cy] = point.split(","); return <circle key={index} cx={cx} cy={cy} r="4.5" />; })}
        </svg>
      </div>
      <div className={styles.labels}>{data.labels.map((label) => <span key={label}>{label}</span>)}</div>
    </article>
  );
};

export default TrendChart;
