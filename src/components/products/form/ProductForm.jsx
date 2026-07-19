import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
//
import { Button } from "@/components/ui/button";
import { productSchema } from "@/schema/product.schema";
import productService from "@/services/product.service";

import BasicInfoSection from "./BasicInfoSection";

export default function ProductForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      brand: "",
      category: "",
      subCategory: "",
      price: "",
      currency: "GBP",
      inStock: true,
      stockQty: 0,
      warranty: "",
      colour: "",
      energyRating: "",
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      await productService.createProduct(data);

      toast.success("Product saved successfully");

      navigate("/products");
    } catch {
      toast.error("Failed to save product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
        <BasicInfoSection />

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Product"}
        </Button>
      </form>
    </FormProvider>
  );
}
