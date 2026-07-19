import { useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { CATEGORIES } from "@/constants";

export default function CategoryField() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label>Category</Label>

      <Select
        value={watch("category")}
        onValueChange={(value) => {
          setValue("category", value, {
            shouldValidate: true,
          });

          setValue("subCategory", "");
        }}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Category" />
        </SelectTrigger>

        <SelectContent>
          {CATEGORIES.map((category) => (
            <SelectItem key={category.value} value={category.value}>
              {category.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors.category && (
        <p className="mt-1 text-sm text-red-500">{errors.category.message}</p>
      )}
    </div>
  );
}
