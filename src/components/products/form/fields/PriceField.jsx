import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PriceField() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label htmlFor="price">Price (£)</Label>

      <Input
        id="price"
        type="number"
        placeholder="449"
        {...register("price")}
      />

      {errors.price && (
        <p className="mt-1 text-sm text-red-500">{errors.price.message}</p>
      )}
    </div>
  );
}
