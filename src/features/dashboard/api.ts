import { supabase } from "@/lib/supabase";
import type {
  TypeEditProfile,
  TypeInsertCategory,
  TypeInsertExtra,
  TypeInsertOffer,
  TypeInsertProduct,
} from "@/types/Products";
import type { QueryData } from "@supabase/supabase-js";
import { message } from "antd";

const products = (tenantId: string, from: number, to: number, q: string) => {
  let query = supabase
    .from("products")
    .select("*,categories(*),extras(*)", { count: "estimated" })
    .eq("tenant_id", tenantId)
    .order("id", { ascending: false })
    .range(from, to);
  if (q) query = query.ilike("name", `%${q}%`);

  return query;
};
const allProducts = (tenantId: string) => {
  const query = supabase
    .from("products")
    .select("*,categories(*),extras(*)")
    .eq("tenant_id", tenantId)
    .order("id", { ascending: false });

  return query;
};

const categories = (tenantId: string) =>
  supabase
    .from("categories")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("id", { ascending: true });

export type ProductWithCategories = QueryData<
  ReturnType<typeof products>
>[number];

export type TypeCategories = QueryData<ReturnType<typeof categories>>[number];

export async function fetchMenu(
  tenantId: string,
  page: number,
  pageSize: number = 8,
  search: string = "",
) {
  const q = search.trim().replace(/[%,()]/g, "");
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const { data, error, count } = await products(tenantId, from, to, q);
  if (error) throw error;
  return { data, count };
}
export async function fetchAllMenu(tenantId: string) {
  const { data, error } = await allProducts(tenantId);
  if (error) throw error;
  return data;
}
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

// const orders = (tenantId: string) =>
//   supabase
//     .from("orders")
//     .select("*")
//     .eq("tenant_id", tenantId)
//     .order("id", { ascending: true });

// export type OrdersTypeApi = QueryData<ReturnType<typeof orders>>[number];

// export async function fetchOrders(tenantId: string) {
//   const { data, error } = await orders(tenantId);
//   if (error) throw error;
//   return data;
// }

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

export async function fetchProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  if (error) throw error;
  return data;
}
export async function updateProfile(tenantId: string, data: TypeEditProfile) {
  const { error } = await supabase
    .from("profiles")
    .update({
      name: data.name,
      phone: data.phone,
      slogan: data.slogan,
      description: data.description,
    })
    .eq("id", tenantId);
  if (error) throw error;
  return;
}

export async function updateName(id: number, value: string) {
  const { error } = await supabase
    .from("products")
    .update({ name: value })
    .eq("id", id);
  if (error) throw error;
  return;
}
export async function updatePrice(id: number, value: string) {
  const { error } = await supabase
    .from("products")
    .update({ price: value })
    .eq("id", id);
  if (error) throw error;
  return;
}

type TypeEditExtra = {
  id: number;
  extras: { value: string }[];
};

export async function editExtras({ data }: { data: TypeEditExtra }) {
  const { error: error } = await supabase
    .from("product_extras")
    .delete()
    .eq("product_id", data.id);

  const insert = data.extras.map((e) => ({
    product_id: data.id,
    extra_id: Number(e.value),
  }));
  const { error: extraErr } = await supabase
    .from("product_extras")
    .insert(insert);

  if (error) message.error("خطا ف التعديل");
  if (extraErr) message.error("حصل خطا");

  if (error) throw error;
  return;
}
type TypeEditProduct = {
  id: number;
  name: string;
  price: string;
  image_url?: string;
  categoryId: string;
  extras: string[];
};
export async function editProduct({ data }: { data: TypeEditProduct }) {
  const { error: errorEdit } = await supabase
    .from("products")
    .update({
      name: data.name,
      category_id: data.categoryId,
      price: data.price,
      ...(data.image_url && { image_url: data.image_url }),
    })
    .eq("id", data.id);
  if (errorEdit) {
    message.error("حدث خطا في تعديل المنتج");
  }

  const { error: errorDelete } = await supabase
    .from("product_extras")
    .delete()
    .eq("product_id", data.id);

  if (errorDelete) {
    message.error("حدث خطا في مسح الأضافات القديمة");
  }

  const insert = data.extras.map((e) => ({
    product_id: data.id,
    extra_id: Number(e),
  }));
  const { error: extraErr } = await supabase
    .from("product_extras")
    .insert(insert);

  if (extraErr) throw extraErr;
  return;
}

export async function updateCategories(id: number, value: string) {
  const { error } = await supabase
    .from("products")
    .update({ category_id: value })
    .eq("id", id);
  if (error) throw error;
  return;
}

type keys = "offers" | "extras" | "products" | "categories";

export async function updateAvailable({
  table,
  bool,
  id,
}: {
  table: keys;
  bool: boolean;
  id: string | number;
}) {
  const { data, error } = await supabase
    .from(table)
    .update({ is_available: bool })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data;
}
export async function addProduct(
  data: TypeInsertProduct & { image_url: string|null },
) {
  const { data: res, error } = await supabase
    .from("products")
    .insert({
      name: data.name,
      price: data.price,
      category_id: data.category_id,
      image_url: data.image_url,
    })
    .select()
    .single();
  if (error) throw error;
  return res;
}
export async function removeProduct(id: number) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}
export async function getProductById(id: number) {
  const { data, error } = await supabase
    .from("products")
    .select("*,categories(*),extras(*)")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}
export async function addOffer(data: TypeInsertOffer) {
  const { error } = await supabase.from("offers").insert({
    title: data.title,
    description: data.description,
    price: data.price,
  });
  if (error) throw error;
}
export async function removeOffer(id: number) {
  const { error } = await supabase.from("offers").delete().eq("id", id);
  if (error) throw error;
}

export async function addCategory(data: TypeInsertCategory) {
  const { error } = await supabase.from("categories").insert({
    name: data.name,
    slug: data.slug,
  });
  if (error) throw error;
}
export async function removeCategory(id: string) {
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}

export async function addExtra(data: TypeInsertExtra) {
  const { error } = await supabase.from("extras").insert({
    name: data.name,
    price: data.price,
  });
  if (error) throw error;
}
export async function removeExtra(id: number) {
  const { error } = await supabase.from("extras").delete().eq("id", id);
  if (error) throw error;
}

export async function cloudinary_sign() {
  const { data, error } = await supabase.functions.invoke("cloudinary-sign");
  if (error) throw error;
  return data;
}

interface Sig {
  api_key: string;
  timestamp: string;
  signature: string;
  asset_folder: string;
  upload_preset: string;
  cloud_name: string;
}

export type CloudinaryUploadResponse = {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
};

export async function uploadCloudinary({
  file,
  sig,
  onProgress,
}: {
  file: File | null;
  sig: Sig;
  onProgress: (value: number) => void;
}) {
  if (!file) return;

  return new Promise((res, rej) => {
    // const sig = await cloudinary_sign();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", sig.api_key);
    formData.append("timestamp", sig.timestamp);
    formData.append("signature", sig.signature);
    formData.append("asset_folder", sig.asset_folder);
    formData.append("upload_preset", sig.upload_preset);

    const xhr = new XMLHttpRequest();
    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${sig.cloud_name}/image/upload`,
    );

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        onProgress(Math.round((e.loaded / e.total) * 100));
      }
    };

    xhr.onload = () => {
      let data;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        return rej(new Error("حصل خطأ"));
      }
      if (xhr.status >= 200 || xhr.status < 300) res(data);
      else rej(new Error(data.error?.message || "upload Error"));
    };

    xhr.onerror = () => rej(new Error("Network error"));

    xhr.send(formData);
  });

  // const res = await fetch(
  //   `https://api.cloudinary.com/v1_1/${sig.cloud_name}/image/upload`,
  //   { method: "POST", body: formData },
  // );
  // const data = await res.json();
  // if (!res.ok) throw new Error(data.error?.message || "Upload failed");

  // return data;
}
