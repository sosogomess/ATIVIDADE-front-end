"use client";

import ProductCard from "../components/ProductCard/ProductCard";
import Header from "../components/Header/Header";
import products from "../data/products";
import styles from "../components/ProductCard/ProductCard.module.css";

export default function Home() {
  return (
    <div>
      <Header totalProdutos={products.length} />
      <div className={styles.products}>
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            title={product.title}
            price={product.price}
            description={product.description}
            rating={product.rating}
            category={product.category}
          />
        ))}
      </div>
    </div>
  );
}
