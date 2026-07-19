import ProductNameField from "./fields/ProductNameField";
import BrandField from "./fields/BrandField";
import CategoryField from "./fields/CategoryField";
import SubCategoryField from "./fields/SubCategoryField";
import PriceField from "./fields/PriceField";
import CurrencyField from "./fields/CurrencyField";
import InStockField from "./fields/InStockField";
import StockQuantityField from "./fields/StockQuantityField";
import WarrantyField from "./fields/WarrantyField";
import ColourField from "./fields/ColourField";
import EnergyRatingField from "./fields/EnergyRatingField";

export default function BasicInfoSection() {
  return (
    <div className="space-y-6">
      <ProductNameField />

      <BrandField />

      <CategoryField />

      <SubCategoryField />

      <PriceField />

      <CurrencyField />

      <InStockField />

      <StockQuantityField />

      <WarrantyField />

      <ColourField />

      <EnergyRatingField />
    </div>
  );
}
