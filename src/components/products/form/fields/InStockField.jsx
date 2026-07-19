import { useFormContext } from "react-hook-form";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function InStockField() {
  const { watch, setValue } = useFormContext();

  return (
    <div className="flex items-center gap-2">
      <Switch
        id="inStock"
        checked={watch("inStock")}
        onCheckedChange={(checked) =>
          setValue("inStock", checked, {
            shouldValidate: true,
          })
        }
      />

      <Label htmlFor="inStock">In Stock</Label>
    </div>
  );
}
