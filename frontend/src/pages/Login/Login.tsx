import { useState } from "react";
import styles from "./Login.module.css";
type Errors = {
  identifier?: string;
  password?: string;
  profil?: string;
};
const Login = () => {
  //Hooks
  const [profil, setProfil] = useState<"manager" | "employee" | "">("");
  const [errors, setErrors] = useState<Errors>({});

  //Form Submit Handler
  function submitHandler(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    //get input values
    const identifier = formData.get("identifier");
    const password = formData.get("password");
    const profil = formData.get("profil");
    const newErrors: Errors = {};

    //Fields input validation
    if (!identifier) {
      newErrors.identifier = "Identifiant requis!";
    }
    if (!password) {
      newErrors.password = "Mot de passe requis!";
    }

    if (!profil) {
      newErrors.profil = "Veuillez choisir un profil!";
    }

    //Stop if error found
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    //Otherwise send to api
    //TODO ::
    const data = {
      identifier,
      password,
      profil,
    };
    console.log(data);
  }
  return (
    <div>
      <form className={styles.form} onSubmit={(e) => submitHandler(e)}>
        <div className={styles.header}>
          <h1>Stylix</h1>
          <p>SALON DE COIFFURE DOUALA</p>
        </div>
        <label htmlFor="identifier">Identifiant</label>
        <input
          type="text"
          name="identifier"
          id="identifier"
          placeholder="Entrez votre identifiant"
        />
        <span className={styles.error}>{errors.identifier}</span>

        <label htmlFor="password">Mot de passe</label>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="******"
        />
        <span className={styles.error}>{errors.password}</span>

        <label>Profil</label>
        <p className={styles.hint}>Choisissez votre profile</p>
        {/* Hidden input to get the profil type */}
        <input type="hidden" value={profil} name="profil" id="profil" />
        <div className={styles.flex}>
          {/* Update the hidden input following the user's profil choice */}
          <button
            type="button"
            className={`${styles.btn} ${profil === "manager" ? styles.active : ""}`}
            onClick={() => setProfil("manager")}
          >
            Gérant
          </button>
          <button
            type="button"
            className={`${styles.btn} ${profil === "employee" ? styles.active : ""}`}
            onClick={() => setProfil("employee")}
          >
            Employé
          </button>
        </div>
        <span className={styles.error}>{errors.profil}</span>

        <button className={styles.submitBtn} type="submit">
          Se connecter
        </button>
        <p>Application web</p>
      </form>
    </div>
  );
};

export default Login;
