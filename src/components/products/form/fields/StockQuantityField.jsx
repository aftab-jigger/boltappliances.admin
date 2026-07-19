import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function StockQuantityField() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();

  const inStock = watch("inStock");

  if (!inStock) return null;

  return (
    <div>
      <Label htmlFor="stockQty">Stock Quantity</Label>

      <Input
        id="stockQty"
        type="number"
        placeholder="0"
        {...register("stockQty")}
      />

      {errors.stockQty && (
        <p className="mt-1 text-sm text-red-500">{errors.stockQty.message}</p>
      )}
    </div>
  );
}
