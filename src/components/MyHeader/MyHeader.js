import styles from "./MyHeader.module.css";

const categories = ["PC", "Phones", "Headphones"];

const MyHeader = () => (
  <header className={styles.MyHeader}>
    <img id={styles.logo} src="logo.png" alt="" />
    <h1>Micro center</h1>
    <nav>
      {categories.map((category) => (
        <a className={styles.category}>{category}</a>
      ))}
    </nav>
  </header>
);

export default MyHeader;
