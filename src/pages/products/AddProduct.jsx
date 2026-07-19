import ProductForm from "@/components/products/form/ProductForm";

export default function AddProduct() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Add Product</h1>

      <ProductForm />
    </div>
  );
}
