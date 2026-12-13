import React, { useEffect, useState } from "react";
import { FiArrowUpRight, FiCheckCircle, FiClock, FiMail, FiMapPin, FiRotateCcw } from "react-icons/fi";
import styles from "./styles.module.css";

const initialValues = { name: "", email: "", topic: "", message: "" };

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email address in the format name@example.com.";
  }
  if (!values.topic) errors.topic = "Choose the topic that best fits your enquiry.";
  if (!values.message.trim()) errors.message = "Tell us a little about your idea.";
  else if (values.message.trim().length < 20) errors.message = "Add a little more detail (at least 20 characters).";
  return errors;
};

const Home = () => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [focusErrors, setFocusErrors] = useState(false);

  useEffect(() => {
    if (focusErrors && Object.keys(errors).length > 0) {
      document.querySelector('[aria-invalid="true"]')?.focus();
      setFocusErrors(false);
    }
  }, [errors, focusErrors]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    const nextErrors = validate(values);
    setErrors((current) => ({ ...current, [name]: nextErrors[name] || "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFocusErrors(Object.keys(nextErrors).length > 0);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  const fieldState = (name) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: handleChange,
    onBlur: handleBlur,
    value: values[name],
  });

  return (
  <section className={styles.section} id="home" aria-labelledby="home-title">
    <div className={`container-fluid ${styles.container}`}>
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
          <div className={styles.formCard} id="contact" tabIndex="-1">
            <div className={styles.formHeading}>
              <div><p className={styles.formEyebrow}>PROJECT ENQUIRY</p><h2>Let’s talk details.</h2></div>
              <span className={styles.stepMark}>2 MIN</span>
            </div>
            {submitted ? (
              <div className={styles.successPanel} role="status" aria-live="polite">
                <span className={styles.successIcon}><FiCheckCircle aria-hidden="true" /></span>
                <p className={styles.formEyebrow}>CHECK COMPLETE</p>
                <h3>Thanks, {values.name.trim()}.</h3>
                <p>Your enquiry about <strong>{values.topic}</strong> is ready in this demo.</p>
                <p className={styles.successNote}>Nothing was sent to a server or saved. Your entries only stayed in this browser session.</p>
                <button className={styles.resetButton} type="button" onClick={handleReset}>
                  <FiRotateCcw aria-hidden="true" /> Edit or start again
                </button>
              </div>
            ) : (
            <>
            <p className={styles.formIntro}>A few quick details help us give you a useful reply.</p>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              {Object.values(errors).some(Boolean) && (
                <div className={styles.errorSummary} role="alert">
                  Please review the highlighted fields and try again.
                </div>
              )}
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="name">Your name <span aria-hidden="true">*</span></label>
                  <input className={`form-control ${errors.name ? styles.invalid : ""}`} id="name" name="name" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" required {...fieldState("name")} />
                  {errors.name && <span className={styles.fieldError} id="name-error">{errors.name}</span>}
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">Email address <span aria-hidden="true">*</span></label>
                  <input className={`form-control ${errors.email ? styles.invalid : ""}`} id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required {...fieldState("email")} />
                  {errors.email && <span className={styles.fieldError} id="email-error">{errors.email}</span>}
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="topic">What would you like to discuss? <span aria-hidden="true">*</span></label>
                  <select className={`form-select ${errors.topic ? styles.invalid : ""}`} id="topic" name="topic" required {...fieldState("topic")}>
                    <option value="" disabled>Choose a project type</option>
                    <option>Website design and development</option>
                    <option>Frontend development</option>
                    <option>Improve an existing product</option>
                    <option>Something else</option>
                  </select>
                  {errors.topic && <span className={styles.fieldError} id="topic-error">{errors.topic}</span>}
                </div>
                <div className="col-12">
                  <label className="form-label" htmlFor="message">A little about your idea <span aria-hidden="true">*</span></label>
                  <textarea className={`form-control ${errors.message ? styles.invalid : ""}`} id="message" name="message" rows="4" placeholder="What are you hoping to make or improve?" required {...fieldState("message")} />
                  <div className={styles.messageMeta}>
                    {errors.message && <span className={styles.fieldError} id="message-error">{errors.message}</span>}
                    <span>{values.message.length} / 20 minimum characters</span>
                  </div>
                </div>
                <div className="col-12">
                  <button className={styles.submit} type="submit">{submitted ? "Enquiry checked" : "Send your enquiry"} <FiArrowUpRight aria-hidden="true" /></button>
                  <p className={styles.privacy}>Your details stay in this demo. Nothing is sent to a server.</p>
                </div>
              </div>
            </form>
            </>
            )}
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Home;
