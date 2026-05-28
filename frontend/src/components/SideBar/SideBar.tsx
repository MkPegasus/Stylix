import styles from "./Sidebar.module.css";
import { StarsIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { Sidebar } from "lucide-react";
const SideBar = () => {
  return (
    <div className={styles.sideBar}>
      <div className={styles.header}>
        <h1>
          <span>
            <StarsIcon />
          </span>{" "}
          Stylix
        </h1>
        <Sidebar className={styles.toggleSideBar} size={15} />
      </div>
      <div className={styles.sideBarSection}>
        <h3>PRINCIPAL</h3>
        <ul>
          <NavLink
            to={"."}
            className={({isActive}) => (isActive ? `${styles.active}` : "")}
            end
          >
            Tableau de Bord
          </NavLink>
          <NavLink
            to={"cashbox"}
            className={({isActive}) => (isActive ? `${styles.active}` : "")}
            end
          >
            Caisse
          </NavLink>
          <NavLink
            to={"agenda"}
            className={({isActive}) => (isActive ? `${styles.active}` : "")}
          >
            Agenda
          </NavLink>
        </ul>
      </div>
      <div className={styles.sideBarSection}>
        <h3>GESTION</h3>
        <ul>
          <NavLink
            to={"stock"}
            className={({isActive}) => (isActive ? `${styles.active}` : "")}
            end
          >
            Stock
          </NavLink>
          <NavLink
            to={"personnel"}
            className={({isActive}) => (isActive ? `${styles.active}` : "")}
            end
          >
            Personnel
          </NavLink>
          <NavLink
            to={"reports"}
            className={({isActive}) => (isActive ? styles.active : "")}
            end
          >
            Rapports
          </NavLink>
        </ul>
      </div>
      <div className={styles.sideBarSection}>
        <h3>SYSTÈME</h3>
        <ul>
          <NavLink to={"services"}>Services</NavLink>
          <NavLink to={"parametres"}>Paramètres</NavLink>
        </ul>
      </div>
      <footer>
        <div className={styles.image}>
            <span>GM</span>
        </div>
        <div className={styles.infos}>
            <p className={styles.name}>Guy Manga</p>
            <p className={styles.role}>Gérant</p>
        </div>
      </footer>
    </div>
  );
};

export default SideBar;
