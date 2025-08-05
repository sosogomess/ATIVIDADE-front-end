"use client";
import ProductCard from "../components/ProductCard/ProductCard";
import { useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([
    // {
    //   image:
    //     "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=300&h=200&fit=crop",
    //   title: "iPhone 15 Pro Max 256GB",
    //   price: "R$ 8.999,00",
    //   description: "O mais avançado iPhone já criado, com chip A17 Pro e sistema de câmeras profissional",
    //   rating: "⭐⭐⭐⭐⭐",
    //   category: "smartphones",
    // },
  ]);

  return (
    <>
      {/* {products.map((product, index) => (
        <ProductCard
          key={index}
          image={product.image}
          title={product.title}
          price={product.price}
          description={product.description}
          rating={product.rating}
          category={product.category}
        /> */}

        <ProductCard
          title="Produto Exemplo" />
    </>
  );
}
