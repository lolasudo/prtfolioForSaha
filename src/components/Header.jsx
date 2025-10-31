import React from "react";
import styles from "../styles/Header.module.scss";
import HeartIcon from "../assets/HeartInfo.png";

export default function Header({ onInfoClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.welcomeBlock}>
        <h1 className={styles.title}>
          <span className={styles.line1}>WELCOME TO MY</span>
          <span className={styles.line2}>PORTFOLIO!</span>
        </h1>
        <img
          src={HeartIcon}
          alt="Heart"
          className={styles.logo}
          onClick={onInfoClick}
        />
      </div>
    </header>
  );
}
