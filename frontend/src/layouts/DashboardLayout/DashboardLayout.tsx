import styles from "./DashboardLayout.module.css";
import SideBar from "../../components/SideBar/SideBar";
import Header from "../../components/Header/Header";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import type { HeaderProps } from "../../types/header";
const DashboardLayout = () => {
  /* state hook to store the header page specific parametres */
  const [headerProps, setHeaderProps] = useState<HeaderProps>({
    title: "4",
    subtitle: "",
  });
  return (
    <div className={styles.dashboardGrid}>
      <SideBar />
      <div className={styles.mainContent}>
        <Header {...headerProps} />
        <Outlet context={{ setHeaderProps }} />
      </div>
    </div>
  );
};

export default DashboardLayout;
