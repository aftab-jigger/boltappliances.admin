import { useState } from "react";

import ProductToolbar from "../../components/products/ProductToolbar";
import ProductFilters from "../../components/products/ProductFilters";
import ProductTable from "../../components/products/ProductTable";

import { mockProducts } from "../../mock/products";

export default function ProductList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("");

  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = !category || product.category === category;

    const matchesBrand = !brand || product.brand === brand;

    const matchesStock =
      !stock ||
      (stock === "In Stock" && product.inStock) ||
      (stock === "Out of Stock" && !product.inStock);

    return matchesSearch && matchesCategory && matchesBrand && matchesStock;
  });

  return (
    <>
      <ProductToolbar />

      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        brand={brand}
        setBrand={setBrand}
        stock={stock}
        setStock={setStock}
      />

      <ProductTable products={filteredProducts} />
    </>
  );
}
