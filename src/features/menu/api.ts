import { supabase } from "@/lib/supabase";
import type { QueryData } from "@supabase/supabase-js";

const productFeatured = (tenantId: string, categoryKey: string) => {
  let q = supabase
    .from("products")
    .select("*,categories!inner(*),extras(*)", { count: "estimated" })
    .eq("tenant_id", tenantId)
    .eq("categories.is_available", true);
  if (categoryKey && categoryKey !== "all") {
    q = q.eq("category_id", categoryKey);
  }
  return q
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(8);
};

const menu = (tenantId: string) =>
  supabase
    .from("products")
    .select("*,categories(*),extras(*)")
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: true });

const productsPage = (
  tenantId: string,
  page: number,
  pageSize: number,
  categoryKey: string,
) => {
  const from = page * pageSize;
  const to = from + pageSize - 1;
  let q = supabase
    .from("products")
    .select("*,categories!inner(*),extras(*)", { count: "estimated" })
    .eq("tenant_id", tenantId)
    .eq("categories.is_available", true);

  if (categoryKey && categoryKey !== "all") {
    q = q.eq("category_id", categoryKey);
  }

  return q
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, to);
};

export async function fetchProductFeatured(
  tenantId: string,
  categoryId: string,
) {
  const { data, count, error } = await productFeatured(tenantId, categoryId);
  if (error) throw error;
  return { data, count };
}
export async function fetchMenu(tenantId: string) {
  const { data, error } = await menu(tenantId);
  if (error) throw error;
  return data;
}
export async function fetchProducts(
  tenantId: string,
  categoryKey: string = "all",
  page: number = 0,
  pageSize: number = 8,
) {
  const { data, count, error } = await productsPage(
    tenantId,
    page,
    pageSize,
    categoryKey,
  );
  if (error) throw error;
  return { data, count: count ?? 0, page, pageSize };
}

export async function getProductsWithIds(...ids: number[]) {
  const { data, error } = await supabase
    .from("products")
    .select("*,categories(*),extras(*)")
    .in("id", ids);
  if (error) throw error;
  return data;
}

const categories = (tenantId: string) =>
  supabase
    .from("categories")
    .select("*,products!inner(id)")
    .eq("tenant_id", tenantId)
    .eq("is_available", true)
    .order("sort_order", { ascending: true })
    .order("id", { ascending: true });

export type ProductWithCategories = QueryData<ReturnType<typeof menu>>[number];
export type TypeCategories = QueryData<ReturnType<typeof categories>>[number];
export async function fetchCategories(tenantId: string) {
  const { data, error } = await categories(tenantId);
  if (error) throw error;
  return data;
}

// offer
const offers = (tenantId: string) =>
  supabase
    .from("offers")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("id", { ascending: true });
export type OffersTypeApi = QueryData<ReturnType<typeof offers>>[number];

export async function fetchOffers(tenantId: string) {
  const { data, error } = await offers(tenantId);
  if (error) throw error;
  return data;
}

// extras
const extras = (tenantId: string) =>
  supabase
    .from("extras")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("id", { ascending: true });

export type ExtrasTypeApi = QueryData<ReturnType<typeof extras>>[number];

export async function fetchExtras(tenantId: string) {
  const { data, error } = await extras(tenantId);
  if (error) throw error;
  return data;
}

export async function fetchTenantExists(tenantId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("id")
    .eq("id", tenantId)
    .maybeSingle();

  if (error) throw error;
  return data !== null;
}

export async function fetchProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  if (error) throw error;
  return data;
}

// export async function createOrder(data: CreateOrderArgs) {
//   const { data:order, error } = await supabase.rpc("create_order", data);
//   if (error) throw error;
//   return order;
// }
