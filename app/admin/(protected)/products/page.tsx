import { redirect } from "next/navigation";
import { getVerifiedAdmin } from "@/lib/auth";
import { listAllProducts } from "@/services/product.service";
import { ProductManager } from "@/components/admin/ProductManager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const authResult = await getVerifiedAdmin("products:manage");
  if (!authResult.ok) {
    redirect("/admin/dashboard");
  }

  const products = await listAllProducts();
  return <ProductManager initialProducts={products} />;
}
