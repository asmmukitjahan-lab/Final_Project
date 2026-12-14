import React from "react";
import Hero from "./components/home/Hero";
import Sales from "./sections/home/sales";
import Category from "./sections/home/category";
import Music from "./sections/home/music";
import ExploreProducts from "./sections/home/exploreproducts";
import Featured from "./sections/home/featured";
import Delivery from "./components/shared/delivery";
import Products from "./sections/home/products";
import { getProducts } from "./data/dummyjson";

const page = async () => {
  const products = await getProducts(36);
  const discountedProducts = products.filter((product) => product.discount);

  return (
    <div>
      <Hero />
      <Sales products={discountedProducts.slice(0, 8)} />
      <Category />
      <Products products={products.slice(0, 4)} />
      <Music />
      <ExploreProducts products={products.slice(4, 20)} />
      <Featured title="New Arrival" />
      <Delivery />
    </div>
  );
};

export default page;
