import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function ProductToolbar() {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-2xl font-bold">Products</h2>

      <Link to="/products/new">
        <Button>Add Product</Button>
      </Link>
    </div>
  );
}
