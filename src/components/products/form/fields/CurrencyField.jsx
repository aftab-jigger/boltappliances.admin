import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CurrencyField() {
  const { register } = useFormContext();

  return (
    <div>
      <Label htmlFor="currency">Currency</Label>

      <Input id="currency" readOnly {...register("currency")} />
    </div>
  );
}
