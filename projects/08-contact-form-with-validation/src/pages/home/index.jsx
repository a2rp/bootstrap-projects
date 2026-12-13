import React from "react";
import { FiArrowUpRight, FiClock, FiMail, FiMapPin } from "react-icons/fi";
import styles from "./styles.module.css";

const Home = () => (
  <section className={styles.section} id="home" aria-labelledby="home-title">
    <div className={`container-fluid ${styles.container}`} id="contact">
      <div className="row align-items-center g-5">
        <div className={`col-lg-6 ${styles.intro}`}>
          <p className={styles.eyebrow}>A good place to begin</p>
          <h1 id="home-title">Big idea?<br /><span>Small first step.</span></h1>
          <p className={styles.lead}>
            Share a little about what you need. We will make the next step clear, practical, and easy to follow.
          </p>

          <div className={styles.contactDetails} aria-label="Contact details">
            <a href="mailto:hello@commonground.studio" className={styles.detail}>
              <span className={styles.icon}><FiMail aria-hidden="true" /></span>
              <span><small>Email</small><strong>hello@commonground.studio</strong></span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <div className={styles.detail}>
              <span className={styles.icon}><FiClock aria-hidden="true" /></span>
              <span><small>Response time</small><strong>Usually within two working days</strong></span>
            </div>
            <div className={styles.detail}>
              <span className={styles.icon}><FiMapPin aria-hidden="true" /></span>
              <span><small>Working from</small><strong>Bengaluru, India · working worldwide</strong></span>
            </div>
          </div>

          <div className={styles.profile}>
            <img src="/profile.png" alt="Ashish Ranjan" />
            <p><strong>Ashish Ranjan</strong><span>Developer and your first point of contact</span></p>
          </div>
        </div>

        <div className="col-lg-6">
          <div className={styles.formCard}>
            <div className={styles.formHeading}>
              <div><p className={styles.formEyebrow}>PROJECT ENQUIRY</p><h2>Let’s talk details.</h2></div>
              <span className={styles.stepMark}>01 <i /> 04</span>
            </div>
            <p className={styles.formIntro}>A few quick details help us give you a useful reply.</p>
            <form className={styles.form}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="name">Your name <span aria-hidden="true">*</span></label>
                  <input className="form-control" id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">Email address <span aria-hidden="true">*</span></label>
                  <input className="form-control" id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="topic">What would you like to discuss? <span aria-hidden="true">*</span></label>
                  <select className="form-select" id="topic" name="topic" defaultValue="" required>
                    <option value="" disabled>Choose a project type</option>
                    <option>Website design and development</option>
                    <option>Frontend development</option>
                    <option>Improve an existing product</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="message">A little about your idea <span aria-hidden="true">*</span></label>
                  <textarea className="form-control" id="message" name="message" rows="4" placeholder="What are you hoping to make or improve?" required />
                </div>
                <div className="col-12">
                  <button className={styles.submit} type="submit">Send your enquiry <FiArrowUpRight aria-hidden="true" /></button>
                  <p className={styles.privacy}>Your details stay in this demo. Nothing is sent to a server.</p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Home;
