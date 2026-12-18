"use client";

import { useState, type FormEvent } from "react";
import styles from "./Login.module.css";

export default function  LoginForm() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    event.currentTarget.reset();
    setPasswordVisible(false);
    setSubmitted(true);
  }

  return (
    <form
      className={styles.form}
      method="post"
      autoComplete="off"
      onSubmit={handleSubmit}
      onInput={() => submitted && setSubmitted(false)}
      aria-describedby="login-demo"
    >
      <div className={styles.field}>
        <label htmlFor="admin-email">Adres e-mail</label>
        <input
          id="admin-email"
          type="email"
          placeholder="admin@example.com"
          autoComplete="off"
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="admin-password">Hasło</label>
        <div className={styles.passwordField}>
          <input
            id="admin-password"
            type={passwordVisible ? "text" : "password"}
            placeholder="Wprowadź hasło"
            autoComplete="off"
            required
          />
          <button
            type="button"
            className={styles.visibilityToggle}
            aria-label={passwordVisible ? "Ukryj hasło" : "Pokaż hasło"}
            aria-pressed={passwordVisible}
            aria-controls="admin-password"
            onClick={() => setPasswordVisible((visible) => !visible)}
          >
            {passwordVisible ? "Ukryj" : "Pokaż"}
          </button>
        </div>
      </div>

      <button className={styles.submit} type="submit">
        Zaloguj się <span aria-hidden="true">→</span>
      </button>
      
      {submitted && (
        <p className={styles.feedback} role="status">
          Formularz jest gotowy, ale uwierzytelnianie nie zostało jeszcze podłączone.
          Żadne dane logowania nie zostały wysłane.
        </p>
      )}
    </form>
  );
}
