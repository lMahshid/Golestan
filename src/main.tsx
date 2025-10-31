import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./main.css";
import Header from "./components/Header/Header";
import Center from "./components/Center/Center";
import Info from "./components/Info/Info";
import Products from "./components/Products/Products";
import Footer_top from "./components/Footer_top/Footer_top";
import Footer from "./components/Footer/Footer";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Header />
    <Center />
    <Info />
    <Products />
    <Footer_top />
    <Footer />
  </StrictMode>
);
