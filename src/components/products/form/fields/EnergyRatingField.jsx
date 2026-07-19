import { useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ENERGY_RATINGS } from "@/constants/energyRatings";

export default function EnergyRatingField() {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <Label>Energy Rating</Label>

      <Select
        value={watch("energyRating")}
        onValueChange={(value) =>
          setValue("energyRating", value, {
            shouldValidate: true,
          })
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select Energy Rating" />
        </SelectTrigger>

        <SelectContent>
          {ENERGY_RATINGS.map((rating) => (
            <SelectItem key={rating} value={rating}>
              {rating}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {errors.energyRating && (
        <p className="mt-1 text-sm text-red-500">
          {errors.energyRating.message}
        </p>
      )}
    </div>
  );
}
