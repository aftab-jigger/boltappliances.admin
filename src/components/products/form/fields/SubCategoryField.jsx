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

export default function SubCategoryField() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const selectedCategory = watch("category");

  const category = CATEGORIES.find((item) => item.value === selectedCategory);

  const subCategories = category?.subCategories ?? [];

  return (
    <div>
      <Label>Sub Category</Label>

      <Select
        value={watch("subCategory")}
        onValueChange={(value) =>
          setValue("subCategory", value, {
            shouldValidate: true,
          })
        }
        disabled={!selectedCategory}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Sub Category" />
        </SelectTrigger>

        <SelectContent>
          {subCategories.map((subCategory) => (
            <SelectItem key={subCategory.value} value={subCategory.value}>
              {subCategory.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors.subCategory && (
        <p className="mt-1 text-sm text-red-500">
          {errors.subCategory.message}
        </p>
      )}
    </div>
  );
}
