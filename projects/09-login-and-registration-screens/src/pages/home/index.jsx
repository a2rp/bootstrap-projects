import React, { useState } from "react";
import { FiArrowRight, FiLock, FiMail, FiUser } from "react-icons/fi";
import styles from "./styles.module.css";

const Home = () => {
  const [mode, setMode] = useState("login");
  const isRegister = mode === "register";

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
            <div className={styles.modeSwitch} role="group" aria-label="Choose account form">
              <button type="button" aria-pressed={!isRegister} onClick={() => setMode("login")}>Sign in</button>
              <button type="button" aria-pressed={isRegister} onClick={() => setMode("register")}>Create account</button>
            </div>
            <div className={styles.cardHeading}>
              <span className={styles.kicker}>{isRegister ? "GET STARTED" : "WELCOME BACK"}</span>
              <h2>{isRegister ? "Create your account" : "Sign in to Luma"}</h2>
              <p>{isRegister ? "A few details are all you need to begin." : "Use your email and password to continue."}</p>
            </div>
            <form className={styles.form} id="account-form" onSubmit={(event) => event.preventDefault()}>
              {isRegister && <>
                <label htmlFor="register-name">Your name</label>
                <div className={styles.inputWrap}>
                  <FiUser aria-hidden="true" />
                  <input id="register-name" name="name" type="text" autoComplete="name" placeholder="How should we address you?" />
                </div>
              </>}
              <label htmlFor="login-email">Email address</label>
              <div className={styles.inputWrap}>
                <FiMail aria-hidden="true" />
                <input id="login-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
              </div>
              <div className={styles.passwordLabel}>
                <label htmlFor="login-password">Password</label>
                {!isRegister && <button type="button" className={styles.textButton}>Forgot password?</button>}
              </div>
              <div className={styles.inputWrap}>
                <FiLock aria-hidden="true" />
                <input id="login-password" name="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder={isRegister ? "Create a password" : "Enter your password"} />
              </div>
              {isRegister && <>
                <label htmlFor="confirm-password">Confirm password</label>
                <div className={styles.inputWrap}>
                  <FiLock aria-hidden="true" />
                  <input id="confirm-password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Enter the same password again" />
                </div>
              </>}
              {!isRegister && <label className={styles.remember}>
                <input type="checkbox" name="remember" />
                <span>Keep me signed in</span>
              </label>}
              <button className={styles.submit} type="submit">
                {isRegister ? "Create account" : "Continue"} <FiArrowRight aria-hidden="true" />
              </button>
            </form>
            <p className={styles.switchPrompt}>{isRegister ? "Already have an account?" : "New to Luma?"} <button type="button" className={styles.textButton} onClick={() => setMode(isRegister ? "login" : "register")}>{isRegister ? "Sign in" : "Create an account"}</button></p>
            <p className={styles.demoNote}>Demo only. No account or session is created.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Home;
