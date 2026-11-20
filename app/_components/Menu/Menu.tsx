"use client";
import { useState } from "react";
import { HiOutlineMenu } from "react-icons/hi";
import { SlClose } from "react-icons/sl";
import styles from "./Menu.module.css";

export default function IconButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={styles.menuButton}
        onClick={() => setIsOpen(true)}
      >
        <HiOutlineMenu aria-hidden="true" />
        <span className={styles.menuLabel}>メニュー</span>
      </button>

      <div className={`${styles.menuLayer} ${isOpen ? styles.menuOpen : ""}`}>
        <div>
          <button
            type="button"
            className={styles.menuBackdrop}
            aria-label="メニューを閉じる"
            onClick={() => setIsOpen(false)}
          />
        </div>
        <div className={styles.menuPanel}>
          <div className={styles.menuPanelTop}>
            <button
              type="button"
              className={styles.menuButton}
              aria-label="メニューを閉じる"
              onClick={() => setIsOpen(false)}
            >
              <SlClose size={23} aria-hidden="true" />
              <span className={styles.menuCloseLabel}>閉じる</span>
            </button>
          </div>

          <div className={styles.menuPanelContent}>メニュー</div>
        </div>
      </div>
    </>
  );
}
