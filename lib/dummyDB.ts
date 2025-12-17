import { Supplier } from "./services/supplier.service";
import { Product } from "./services/product.service";
import { Order } from "./services/order.service";

export const SupplierDB: Supplier[] = [
  {
    id: "1",
    name: "PT Jaya Abadi",
    email: "contact@jayaabadi.com",
    phone: "021-12345678",
    address: "Jl. Merdeka No. 123, Jakarta",
  },
  {
    id: "2",
    name: "PT Abadi",
    email: "contact@abadi.com",
    phone: "021-222222",
    address: "Jl. Melati No. 123, Jakarta",
  },
];

export const productDB: Product[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
  },
  {
    id: "2",
    name: "Amoxicillin 250mg",
  },
];

export const orderDB: Order[] = [
  {
    id: "1",
    supplierId: "1",
    productId: "1",
    quantity: 100,
    status: "pending",
  },
  {
    id: "2",
    supplierId: "2",
    productId: "2",
    quantity: 50,
    status: "approved",
  },
];
