import React, { useState } from "react";
import { FiArrowRight, FiCheck, FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import styles from "./styles.module.css";

const Home = () => {
  const [mode, setMode] = useState("login");
  const [values, setValues] = useState({ name: "", email: "", password: "", confirmPassword: "", remember: false });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [resetNotice, setResetNotice] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const isRegister = mode === "register";
  const passwordChecks = [
    values.password.length >= 8,
    /[A-Z]/.test(values.password) && /[a-z]/.test(values.password),
    /\d/.test(values.password),
    /[^A-Za-z0-9]/.test(values.password),
  ];
  const passwordScore = passwordChecks.filter(Boolean).length;
  const strengthLabel = passwordScore < 2 ? "Needs more variety" : passwordScore < 4 ? "Getting stronger" : "Good mix";
  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSubmitted(null);
    setErrors({});
    setFeedback("");
    setResetNotice(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setValues((current) => ({ ...current, password: "", confirmPassword: "" }));
  };

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFeedback("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (isRegister && values.name.trim().length < 2) nextErrors.name = "Enter your name (at least 2 characters).";
    if (!emailPattern.test(values.email.trim())) nextErrors.email = "Enter a valid email address, such as you@example.com.";
    if (values.password.length < 8) nextErrors.password = "Use at least 8 characters for your password.";
    if (isRegister && values.confirmPassword !== values.password) nextErrors.confirmPassword = "The passwords do not match.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback("Please review the highlighted fields.");
      const firstInvalid = Object.keys(nextErrors)[0];
      const fieldId = firstInvalid === "name" ? "register-name" : firstInvalid === "confirmPassword" ? "confirm-password" : `login-${firstInvalid}`;
      window.requestAnimationFrame(() => document.getElementById(fieldId)?.focus());
      return;
    }

    setValues((current) => ({ ...current, password: "", confirmPassword: "" }));
    setSubmitted({ mode, name: values.name.trim(), email: values.email.trim() });
  };

  const fieldError = (name) => errors[name] && (
    <span className={styles.fieldError} id={`${name}-error`}>{errors[name]}</span>
  );

  return (
  <section className={styles.section} id="home" aria-labelledby="home-title">
    <div className={`container ${styles.layout}`}>
      <div className={`row align-items-center g-5 ${styles.row}`}>
        <div className={`col-lg-6 ${styles.story}`}>
          <p className={styles.eyebrow}><span /> Your space, ready when you are</p>
          <h1 id="home-title">Make room for what matters.</h1>
          <p className={styles.description}>
            A calm place to pick up where you left off. Sign in to continue, or
            make a new account in just a moment.
          </p>
          <div className={styles.trustNote}>
            <span className={styles.lock}><FiLock aria-hidden="true" /></span>
            <span><strong>Your details stay yours.</strong><br />This sample screen never sends or saves account data.</span>
          </div>
          <div className={styles.orbit} aria-hidden="true"><span /><i /></div>
        </div>

        <div className="col-lg-6">
          <div className={styles.card}>
            {submitted ? <div className={styles.successPanel} role="status" aria-live="polite">
              <span className={styles.successIcon}><FiCheck aria-hidden="true" /></span>
              <span className={styles.kicker}>{submitted.mode === "register" ? "FORM COMPLETE" : "CHECK COMPLETE"}</span>
              <h2>{submitted.mode === "register" ? `Thanks, ${submitted.name}.` : "You're ready to continue."}</h2>
              <p>{submitted.mode === "register" ? "Your registration details passed the browser checks." : "Your sign-in details passed the browser checks."}</p>
              <p className={styles.successDisclosure}>This is a frontend demo. No account or session was created, and no data was sent or saved.</p>
              <button className={styles.submit} type="button" onClick={() => setSubmitted(null)}>Review the form</button>
            </div> : <>
            <div className={styles.modeSwitch} role="group" aria-label="Choose account form">
              <button type="button" aria-pressed={!isRegister} onClick={() => switchMode("login")}>Sign in</button>
              <button type="button" aria-pressed={isRegister} onClick={() => switchMode("register")}>Create account</button>
            </div>
            <div className={styles.cardHeading}>
              <span className={styles.kicker}>{isRegister ? "GET STARTED" : "WELCOME BACK"}</span>
              <h2>{isRegister ? "Create your account" : "Sign in to Luma"}</h2>
              <p>{isRegister ? "A few details are all you need to begin." : "Use your email and password to continue."}</p>
            </div>
            <form className={styles.form} id="account-form" noValidate onSubmit={handleSubmit}>
              {isRegister && <>
                <label htmlFor="register-name">Your name</label>
                <div className={styles.inputWrap}>
                  <FiUser aria-hidden="true" />
                  <input id="register-name" name="name" type="text" autoComplete="name" placeholder="How should we address you?" value={values.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
                </div>
                {fieldError("name")}
              </>}
              <label htmlFor="login-email">Email address</label>
              <div className={styles.inputWrap}>
                <FiMail aria-hidden="true" />
                <input id="login-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
              </div>
              {fieldError("email")}
              <div className={styles.passwordLabel}>
                <label htmlFor="login-password">Password</label>
                {!isRegister && <button type="button" className={styles.textButton} onClick={() => setResetNotice(true)}>Forgot password?</button>}
              </div>
              <div className={styles.inputWrap}>
                <FiLock aria-hidden="true" />
                <input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} placeholder={isRegister ? "Create a password" : "Enter your password"} value={values.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "password-error" : isRegister ? "password-hint" : undefined} />
                <button className={styles.revealButton} type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
                  {showPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                </button>
              </div>
              {fieldError("password")}
              {resetNotice && <p className={styles.formFeedback} role="status">Password reset is a demo only. No email will be sent.</p>}
              {isRegister && <div className={styles.passwordGuide} id="password-hint">
                <div className={styles.strengthHeading}>
                  <span>Password check</span>
                  <span>{values.password ? strengthLabel : "At least 8 characters"}</span>
                </div>
                <div className={styles.strengthTrack} role="progressbar" aria-label="Password checklist progress" aria-valuemin="0" aria-valuemax="4" aria-valuenow={passwordScore}>
                  {passwordChecks.map((passed, index) => <span className={passed ? styles.strengthPassed : ""} key={index} />)}
                </div>
                <ul className={styles.passwordChecklist}>
                  <li className={values.password.length >= 8 ? styles.checkPassed : ""}>8 or more characters</li>
                  <li className={passwordChecks[1] ? styles.checkPassed : ""}>Uppercase and lowercase letters</li>
                  <li className={passwordChecks[2] ? styles.checkPassed : ""}>At least one number</li>
                  <li className={passwordChecks[3] ? styles.checkPassed : ""}>At least one symbol</li>
                </ul>
              </div>}
              {isRegister && <>
                <label htmlFor="confirm-password">Confirm password</label>
                <div className={styles.inputWrap}>
                  <FiLock aria-hidden="true" />
                  <input id="confirm-password" name="confirmPassword" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" placeholder="Enter the same password again" value={values.confirmPassword} onChange={handleChange} aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined} />
                  <button className={styles.revealButton} type="button" onClick={() => setShowConfirmPassword((shown) => !shown)} aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"} aria-pressed={showConfirmPassword}>
                    {showConfirmPassword ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
                  </button>
                </div>
                {fieldError("confirmPassword")}
              </>}
              {!isRegister && <label className={styles.remember}>
                <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} />
                <span>Keep me signed in</span>
              </label>}
              {feedback && <p className={Object.values(errors).some(Boolean) ? styles.formError : styles.formFeedback} role="status" aria-live="polite">{feedback}</p>}
              <button className={styles.submit} type="submit">
                {isRegister ? "Create account" : "Continue"} <FiArrowRight aria-hidden="true" />
              </button>
            </form>
            <p className={styles.switchPrompt}>{isRegister ? "Already have an account?" : "New to Luma?"} <button type="button" className={styles.textButton} onClick={() => switchMode(isRegister ? "login" : "register")}>{isRegister ? "Sign in" : "Create an account"}</button></p>
            <p className={styles.demoNote}>Demo only. No account or session is created.</p>
            </>}
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Home;
