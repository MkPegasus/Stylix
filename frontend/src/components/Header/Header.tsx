import styles from "./Header.module.css";
import type { HeaderProps } from "../../types/header";

const Header = ({ title, subtitle, action }: HeaderProps) => {
  return (
    <header className={styles.header}>
      <div className={styles.flex}>
        <div className="flex-col">
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.subtitle}>{subtitle}</span>
        </div>
        <div className="flex-col">
          <button type="button" className={`${styles.btn} ${styles[action?.colour]}`}>
            {action?.label}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
