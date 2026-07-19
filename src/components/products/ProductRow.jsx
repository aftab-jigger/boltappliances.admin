import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import { useState } from "react";
import DeleteDialog from "./DeleteDialog";

export default function ProductRow({ product }) {
  const [openDelete, setOpenDelete] = useState(false);

  return (
    <>
      <tr className="border-b">
        <td className="p-3">
          <img
            src={product.image}
            className="h-14 w-14 rounded-lg object-cover"
          />
        </td>

        <td>{product.name}</td>

        <td>{product.brand}</td>

        <td>{product.category}</td>

        <td>£{product.price}</td>

        <td>
          {product.inStock ? (
            <Badge color="green">In Stock</Badge>
          ) : (
            <Badge color="red">Out of Stock</Badge>
          )}
        </td>

        <td>
          <div className="flex gap-2">
            <Link to={`/products/${product.id}/edit`}>
              <Button variant="secondary">Edit</Button>
            </Link>

            <Button variant="destructive" onClick={() => setOpenDelete(true)}>
              Delete
            </Button>
          </div>
        </td>
      </tr>

      <DeleteDialog
        open={openDelete}
        onOpenChange={setOpenDelete}
        onConfirm={() => {
          console.log("delete", product.id);
          setOpenDelete(false);
        }}
      />
    </>
  );
}
