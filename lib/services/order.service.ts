export interface Order {
  id: string;
  supplierId: string;
  productId: string;
  quantity: number;
  status: "pending" | "approved" | "rejected";
}
