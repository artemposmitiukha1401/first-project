import styles from "./ProductCard.module.css";
const ProductCard = (props) => (
  <div className={styles.productCard}>
    <div className={styles.actions}>
      <img className={styles.like} src="heart_icon.png" alt="Heart" />
      <img className={styles.compare} src="scales_icon.png" alt="Scales" />
    </div>
    <img className={styles.sale} src="sale_icon.png" alt="Sale" />
    <img className={styles.productImg} src={props.img} alt={props.name} />
    <h3>{props.name}</h3>
    <div>
      <p>${props.price}</p>
      <img className={styles.icon} src="backet_icon.svg" alt="Add to cart" />
    </div>
    <div className={props.freeDelivery ? styles.smartDelivery : styles.no}>
      <p>Free delivery</p>
      <img
        className={styles.icon}
        src="free_delivery_icon.svg"
        alt="Free delivery"
      />
    </div>
  </div>
);

export default ProductCard;
