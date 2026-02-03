import "./App.css";
import MyHeader from "./components/MyHeader/MyHeader";
import ProductCard from "./components/ProductCard/ProductCard";
import SideBarNav from "./components/SideBarNav/SideBarNav";
const products = [
  {
    img: "laptop1.jpg",
    name: "MacBook Air M1",
    price: 999,
    freeDelivery: "smartDelivery",
  },
  {
    img: "laptop2.jpg",
    name: "Dell XPS 13",
    price: 1199,
    freeDelivery: "smartDelivery",
  },
  {
    img: "laptop3.png",
    name: "HP Spectre x360",
    price: 1249,
    freeDelivery: "no",
  },
  {
    img: "laptop4.webp",
    name: "Lenovo ThinkPad X1 Carbon",
    price: 1399,
    freeDelivery: "smartDelivery",
  },
  {
    img: "laptop5.jpg",
    name: "Asus ZenBook 14",
    price: 899,
    freeDelivery: "no",
  },
  {
    img: "laptop6.jpg",
    name: "Acer Swift 3",
    price: 749,
    freeDelivery: "smartDelivery",
  },
  {
    img: "laptop7.webp",
    name: "Microsoft Surface Laptop 5",
    price: 1299,
    freeDelivery: "smartDelivery",
  },
  {
    img: "laptop8.webp",
    name: "Razer Blade 15",
    price: 1899,
    freeDelivery: "no",
  },
  {
    img: "laptop9.jpg",
    name: "Samsung Galaxy Book Pro",
    price: 1099,
    freeDelivery: "no",
  },
  {
    img: "laptop10.jpg",
    name: "MSI Prestige 14",
    price: 999,
    freeDelivery: "smartDelivery",
  },
];

function App() {
  return (
    <div className="App">
      <MyHeader />
      <div id="shopping">
        <SideBarNav />
        <div id="productsList">
          {products.map((product) => (
            <ProductCard
              img={product.img}
              name={product.name}
              price={product.price}
              freeDelivery={product.freeDelivery}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
