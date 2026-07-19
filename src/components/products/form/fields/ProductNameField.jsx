import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ProductNameField() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label htmlFor="name">Product Name</Label>

      <Input id="name" placeholder="Enter product name" {...register("name")} />

      {errors.name && (
        <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
      )}
    </div>
  );
}
