"use server";
import { revalidatePath } from "next/cache";
import { Supplier, SupplierService } from "../services/supplier.service";
import { SupplierDB } from "../dummyDB";

export type SupplierFormData = Omit<Supplier, "id">;

export async function GetAllSuppliers(): Promise<SupplierDB[]> {
 try {
  return await SupplierService.GetAllSuppliers();
 } catch (error) {
  console.error("Error fetching suppliers:", error);
  throw error;
 }
}

export async function GetSupplierById(id: string): promise<supplier