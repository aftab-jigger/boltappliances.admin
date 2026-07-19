import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { BRANDS } from "../../constants/brands";
import { CATEGORIES } from "../../constants/categories";

export default function ProductFilters({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  stock,
  setStock,
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-4 rounded-lg border bg-white p-4">
      <Input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />

      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className="w-45">
          <SelectValue placeholder="Category" />
        </SelectTrigger>

        <SelectContent>
          {/* <SelectItem value="all">All Categories</SelectItem> */}

          {Object.values(CATEGORIES).map((item) => (
            <SelectItem key={item.label} value={item.label}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={brand} onValueChange={setBrand}>
        <SelectTrigger className="w-45">
          <SelectValue placeholder="Brand" />
        </SelectTrigger>

        <SelectContent>
          {/* <SelectItem value="all">All Brands</SelectItem> */}

          {BRANDS.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={stock} onValueChange={setStock}>
        <SelectTrigger className="w-45">
          <SelectValue placeholder="Stock Status" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="In Stock">In Stock</SelectItem>

          <SelectItem value="Out of Stock">Out of Stock</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
