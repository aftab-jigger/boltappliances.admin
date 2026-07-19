import { useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { BRANDS } from "@/constants";

export default function BrandField() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label>Brand</Label>

      <Select
        value={watch("brand")}
        onValueChange={(value) =>
          setValue("brand", value, {
            shouldValidate: true,
          })
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Brand" />
        </SelectTrigger>

        <SelectContent>
          {BRANDS.map((brand) => (
            <SelectItem key={brand.value} value={brand.value}>
              {brand.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors.brand && (
        <p className="mt-1 text-sm text-red-500">{errors.brand.message}</p>
      )}
    </div>
  );
}
