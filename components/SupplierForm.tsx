// components/SupplierForm.tsx

"use client"
import { useState, useEffect } from "react"
import { Supplier, SupplierService } from "@/lib/services/supplier.service";

interface SupplierFormProps {
    supplier: string;
    onSuccess?: () => void;
    onCancel?: () => void;
}

export default function SupplierForm({ supplierId, onSuccess, onCancel }: SupplierFormProps){
    const [isSubmitting, setIsSubmitting] = useState(false);



    useEffect(() => {
        if (supplier) {
            const loadSupplier = async () => {
                try {
                    const supplier = await SupplierService.GetAllSuppliers(supplierId)
                }
            }
        }
    })
}

