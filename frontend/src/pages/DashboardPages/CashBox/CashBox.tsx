import { useOutletContext } from "react-router-dom";
import type { OutletContextType } from "../../../types/header";
import { useEffect, useMemo, useState } from "react";

import styles from "./CashBox.module.css";
import { X } from "lucide-react";
//Type declarations
type Filter = "Tous" | "Coupes" | "Soins" | "Coiffures" | "Produits";
type Article = {
  id: number;
  designation: string;
  price: number;
};
type BasketItem = Article & {
  quantity: number;
};
const CashBox = () => {
  //Headet setting
  const { setHeaderProps } = useOutletContext<OutletContextType>();
  //Filter state management
  const [filter, setFilter] = useState<Filter>("Tous");
  //Basket items
  const [basketItems, setBasketItems] = useState<BasketItem[]>([]);
  //discount value
  const [discount, setDiscount] = useState("");

  useEffect(() => {
    setHeaderProps({
      title: "Nouvelle vente",
      subtitle: "",
      action: {
        label: "Annuler",
        colour: "secondary",
      },
    });
  }, [setHeaderProps]);
  //Filter list
  const filtersList: Filter[] = [
    "Tous",
    "Coupes",
    "Soins",
    "Coiffures",
    "Produits",
  ];
  //Catalogue of services (might be collected from api)
  const catalogue: Article[] = [
    {
      id: 1,
      designation: "Coupe homme",
      price: 3500,
    },
    {
      id: 2,
      designation: "Coupe femme",
      price: 5000,
    },
    {
      id: 3,
      designation: "Coupe enfant",
      price: 2500,
    },
    {
      id: 4,
      designation: "Coupe + barbe",
      price: 5000,
    },
    {
      id: 5,
      designation: "Tresses",
      price: 15000,
    },
    {
      id: 6,
      designation: "Chignons",
      price: 10000,
    },
    {
      id: 7,
      designation: "Défrisage",
      price: 12000,
    },
    {
      id: 8,
      designation: "Coloration",
      price: 22000,
    },
    {
      id: 9,
      designation: "Soin kinétine",
      price: 35000,
    },
  ];
  //item click handler : add item to the basket and show form is not visible
  function addToBasket(id: number) {
    const article = catalogue.find((article) => article.id === id);
    //si l'article n'existe pas
    if (!article) return;

    setBasketItems((prev) => {
      //find article in basket if it exist
      const existingItem = prev.find((article) => article.id === id);
      //if exist increment quantity and return the rest of the list
      if (existingItem) {
        return prev.map((item) =>
          item.id === existingItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      //otherwise add a new item to the basketItem list
      /* const articleToAdd = {...article, quantity : 1} */
      return [...prev, { ...article, quantity: 1 }];
    });
  }
  //Handler method : remove an item from the basket on click of x button
  function removeBasketItem(id: number) {
    const filteredList = basketItems.filter((item) => item.id !== id);
    setBasketItems(filteredList);
  }
  //discount calculation
  const discountValue = useMemo(() => {
    const total = basketItems.reduce(
      (counter, currrentArticle) =>
        counter + currrentArticle.quantity * currrentArticle.price,
      0,
    );
    return total * (Number(discount) / 100);
  }, [basketItems, discount]);
  //determines if to form is visible or not depending on the existence of any basket element
  /* const isFormVisible: boolean = basketItems.length > 0; */

  return (
    <div className={styles.grid}>
      <section>
        <ul className={styles.filters}>
          {filtersList.map((filterItem) => (
            <li
              className={`${styles.filter} ${filter === filterItem ? styles.active : ""}`}
              onClick={() => setFilter(filterItem)}
            >
              {filterItem}
            </li>
          ))}
        </ul>
        <div className={styles.catalogue}>
          {catalogue.map((article) => (
            <div
              className={styles.item}
              key={article.id}
              onClick={() => addToBasket(article.id)}
            >
              <p className={styles.designation}>{article.designation}</p>
              <span className={styles.price}>{article.price} FCFA</span>
            </div>
          ))}
        </div>
      </section>
      {
        /* isFormVisible && */ <div className={styles.form}>
          <form action="">
            <label htmlFor="client">Client</label>
            <input type="text" name="client" id="client" />
            <label htmlFor="barber">Coiffeur assigné</label>
            <select name="barber" id="barber">
              <option value="">Bertrand françois</option>
              <option value="">Albert françois</option>
            </select>
            {/* ---PANIER */}
            <div className={styles.section}>
              <h3>
                Panier{" "}
                <span className={styles.subtitle}>
                  ({basketItems.length} article(s))
                </span>
              </h3>
              {basketItems.map((item) => (
                <div className={styles.article} key={item.id}>
                  <div className={styles.flex}>
                    <div className="flex-col">
                      <p>{item.designation}</p>
                      <span className={styles.subtitle}>
                        {item.quantity} ⅹ {item.price} FCFA
                      </span>
                    </div>
                    <div className={styles.flexCol}>
                      <p>
                        {item.price * item.quantity}
                        <button
                          type="button"
                          onClick={() => removeBasketItem(item.id)}
                        >
                          <X size={15} />
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div className={styles.sums}>
                <div className={`${styles.flex}`}>
                  <p className={styles.subtitle}>Sous-total</p>
                  <p className={styles.subtitle}>
                    {basketItems.reduce(
                      (counter, currrentArticle) =>
                        counter +
                        currrentArticle.quantity * currrentArticle.price,
                      0,
                    )}{" "}
                    FCFA
                  </p>
                </div>
                <div className={`${styles.flex}`}>
                  <label htmlFor="discount" className={styles.subtitle}>
                    Remise promo
                  </label>
                  <div className={styles.inputDiv}>
                    <input
                      type="text"
                      name="discount"
                      className={styles.smallInput}
                      value={discount}
                      onChange={(e) => setDiscount(e.target.value)}
                    />
                    <span className={styles.subtitle}>%</span>
                  </div>
                </div>
                <div className={`${styles.flex}`}>
                  <h3 className={styles.resultat}>Total</h3>
                  <p className={styles.resultat}>
                    {basketItems.reduce(
                      (counter, currrentArticle) =>
                        counter +
                        currrentArticle.quantity * currrentArticle.price,
                      0,
                    ) - discountValue}{" "}
                    FCFA
                  </p>
                </div>
                <div className={styles.payment}>
                  <label htmlFor="">Mode de paiement</label>
                  <div className={styles.flex}>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.secondary}`}
                    >
                      Espèces
                    </button>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.secondary}`}
                    >
                      Carte
                    </button>
                    <button
                      type="button"
                      className={`${styles.btn} ${styles.secondary}`}
                    >
                      Mobile
                    </button>
                  </div>
                </div>
                <button type="submit" className={styles.submitBtn}>
                  Valider l'encaissement
                </button>
              </div>
            </div>
          </form>
        </div>
      }
    </div>
  );
};

export default CashBox;
