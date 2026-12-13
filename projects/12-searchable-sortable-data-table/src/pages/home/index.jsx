import React from "react";
import DataTable from "../../components/data-table/index.jsx";
import styles from "./styles.module.css";

const Home = () => (
  <main id="home" className={`${styles.home} container-fluid`} aria-labelledby="page-title">
    <div className={styles.content}>
      <div className={styles.headingRow}>
        <div>
          <p className={styles.eyebrow}>Bootstrap / Data display</p>
          <h1 id="page-title">Searchable data table</h1>
          <p className={styles.description}>Find a project, compare its status, and sort the list in a few clicks.</p>
        </div>
        <span className={styles.sampleLabel}><span /> 18 sample projects</span>
      </div>
      <DataTable />
    </div>
  </main>
);

export default Home;