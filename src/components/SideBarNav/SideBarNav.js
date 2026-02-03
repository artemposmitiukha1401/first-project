import styles from "./SideBarNav.module.css";
const categories = [
  "Laptops & Notebooks",
  "Desktop PCs",
  "Smartphones",
  "Tablets & E-readers",
  "Computer Components",
  "PC Peripherals",
  "Monitors & Displays",
  "Networking Equipment",
  "Smart Home Devices",
  "Wearables",
  "Audio Equipment",
  "Gaming Gear",
  "Storage & Memory",
  "Power & Chargers",
  "Accessories & Cables",
];
const SideBarNav = () => (
  <nav id={styles.sidebarNav}>
    {categories.map((category) => (
      <button className={styles.categorySwitch}>{category}</button>
    ))}
  </nav>
);

export default SideBarNav;
