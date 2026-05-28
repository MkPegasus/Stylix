import { useOutletContext } from "react-router-dom";
import styles from "./Dashboard.module.css";
import { useEffect } from "react";
import type { OutletContextType } from "../../../types/header";
type Transaction = {
  client: string;
  service: string;
  barber: string;
  amount: number;
};
type Status = "En attente" | "En cours" | "Terminé";
type RendezVous = {
  client: string;
  service: string;
  status: Status;
  hour: string;
};
const date = new Date().toLocaleDateString("fr-FR", {
  weekday: "long",
  day: "2-digit",
  month: "long",
  year: "numeric",
});
const Dashboard = () => {
  //setting header parametres
  const { setHeaderProps }  = useOutletContext<OutletContextType>();
  useEffect(()=>{
    setHeaderProps({
      title : "Tableau de bord",
      subtitle : date,
      action : {
        label :"+ Nouvelle vente",
        colour: 'primary'
      }
    })
  }, [setHeaderProps]);
  //API call to collect infos
  const transactions: Transaction[] = [
    {
      client: "Amina K.",
      service: "Tresses",
      barber: "Solange",
      amount: 15000,
    },
    {
      client: "Jean P.",
      service: "Coupe homme",
      barber: "Blaise",
      amount: 3500,
    },
  ];
  const rendezVous: RendezVous[] = [
    {
      client: "Fatou M.",
      service: "Coupe + Soin",
      status: "En attente",
      hour: "10:00",
    },
    {
      client: "Fatou M.",
      service: "Coupe + Soin",
      status: "En attente",
      hour: "10:00",
    },
    {
      client: "Fatou M.",
      service: "Coupe + Soin",
      status: "En attente",
      hour: "10:00",
    },
  ];
  return (
    <div>
      {/* STATISTICS SECTION */}
      <section className={styles.statistics}>
        <div className={styles.statCard}>
          <h4 className={styles.statTitle}>CA DU JOUR</h4>
          <p className={styles.statValue}>87500</p>
          <span className={styles.info}></span>
        </div>
        <div className={styles.statCard}>
          <h4 className={styles.statTitle}>CLIENTS SERVIS</h4>
          <p className={styles.statValue}>13</p>
          <span className={styles.info}> 3 RDV Restants</span>
        </div>
        <div className={styles.statCard}>
          <h4 className={styles.statTitle}>COIFFEURS ACTIFS</h4>
          <p className={styles.statValue}>3/4</p>
          <span className={styles.info}>1 en pause</span>
        </div>
        <div className={styles.statCard}>
          <h4 className={styles.statTitle}>STOCK CRITIQUE</h4>
          <p className={styles.statValue}>2</p>
          <span className={styles.info}>⚠Réapprovisionnement</span>
        </div>
      </section>

      {/* LAST TRANSACTIONS AND RENDEZ-VOUS OF THE DAY */}
      <section className={styles.others}>
        <div className={` ${styles.tableContainer} ${styles.transactions}`}>
          <div className={`${styles.flex} ${styles.tableHeader}`}>
            <h3>Dernières transactions</h3>
            <span className="badge">Aujourd'hui</span>
          </div>
          <table>
            <thead>
              <tr>
                <td>CLIENT</td>
                <td>SERVICE</td>
                <td>COIFFEUR</td>
                <td>MONTANT</td>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transactions) => {
                return (
                  <tr>
                    <td>{transactions.client}</td>
                    <td>{transactions.service}</td>
                    <td>{transactions.barber}</td>
                    <td>{transactions.amount}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className={`${styles.tableContainer}`}>
          <div className={`${styles.flex} ${styles.tableHeader}`}>
            <h3> Rendez-vous du jour</h3>
            <span className="badge">5 RDV</span>
          </div>
          {rendezVous.map((item) => {
            return (
              <div className={styles.rendezVous}>
                <span className={styles.hour}>{item.hour}</span>
                <div className={styles.infoClient}>
                  <p className={styles.name}>{item.client}</p>
                  <p className={styles.service}>{item.service}</p>
                </div>
                <span className={styles.status}>{item.status}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
