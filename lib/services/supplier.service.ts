import { SupplierDB } from "../dummyDB";

export interface Supplier {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export class SupplierService {
  static async GetAllSuppliers(): Promise<Supplier[]> {
    return SupplierDB;
  }

  static async GetSupplierById(id: string): Promise<Supplier | undefined> {
    return SupplierDB.find((supplier) => supplier.id === id);
  }

  static async CreateSupplier(
    supplier: Omit<Supplier, "id">
  ): Promise<Supplier> {
    const newSupplier: Supplier = {
      ...supplier,
      id: (SupplierDB.length + 1).toString(),
    };
    SupplierDB.push(newSupplier);
    return newSupplier;
  }
}
