import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddProduct() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Add Product</h1>

      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>

        <CardContent>Product fields will come here.</CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Specifications</CardTitle>
        </CardHeader>

        <CardContent>Specification fields will come here.</CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Features</CardTitle>
        </CardHeader>

        <CardContent>Feature checkboxes will come here.</CardContent>
      </Card>
    </div>
  );
}
