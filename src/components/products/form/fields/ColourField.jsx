import { useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const COLOUR_OPTIONS = [
  "White",
  "Black",
  "Silver",
  "Graphite",
  "Stainless Steel",
  "Integrated",
];

export default function ColourField() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label>Colour</Label>

      <Select
        value={watch("colour")}
        onValueChange={(value) =>
          setValue("colour", value, {
            shouldValidate: true,
          })
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Colour" />
        </SelectTrigger>

        <SelectContent>
          {COLOUR_OPTIONS.map((colour) => (
            <SelectItem key={colour} value={colour}>
              {colour}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors.colour && (
        <p className="mt-1 text-sm text-red-500">{errors.colour.message}</p>
      )}
    </div>
  );
}
