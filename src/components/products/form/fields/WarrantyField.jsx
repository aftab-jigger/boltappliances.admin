import { useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const WARRANTY_OPTIONS = [
  { value: "1-year", label: "1 Year" },
  { value: "2-years", label: "2 Years" },
  { value: "3-years", label: "3 Years" },
  { value: "5-years", label: "5 Years" },
];

export default function WarrantyField() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label>Warranty</Label>

      <Select
        value={watch("warranty")}
        onValueChange={(value) =>
          setValue("warranty", value, {
            shouldValidate: true,
          })
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Warranty" />
        </SelectTrigger>

        <SelectContent>
          {WARRANTY_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors.warranty && (
        <p className="mt-1 text-sm text-red-500">{errors.warranty.message}</p>
      )}
    </div>
  );
}
