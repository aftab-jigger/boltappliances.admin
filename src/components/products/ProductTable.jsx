import { Card, CardContent } from "@/components/ui/card";

import ProductRow from "./ProductRow";

export default function ProductTable({ products }) {
  return (
    <Card>
      <CardContent className="p-0">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Image</th>

              <th className="text-left">Name</th>

              <th className="text-left">Brand</th>

              <th className="text-left">Category</th>

              <th className="text-left">Price</th>

              <th className="text-left">Stock</th>

              <th className="text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <ProductRow key={product.id} product={product} />
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
