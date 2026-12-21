import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  fetchCategories,
  fetchExtras,
  fetchMenu,
  fetchOffers,
  fetchProductFeatured,
  fetchProducts,
  fetchProfile,
  fetchTenantExists,
  getProductsWithIds,
} from "./api";
import useTenantIdwithParams from "@/hooks/useTenantIdwithParams";
import useFavorite from "@/hooks/useFavorite";

export function useProductFeatured({
  categoryKey = "all",
}: {
  categoryKey: string;
}) {
  const tenantId = useTenantIdwithParams();

  return useQuery({
    queryKey: ["productFeatured", tenantId, categoryKey],
    queryFn: () => {
      return fetchProductFeatured(tenantId!, categoryKey);
    },
    staleTime: 60 * 60 * 1000, //cache 1 hour
    enabled: !!tenantId,
  });
}

export function useMenu() {
  const tenantId = useTenantIdwithParams();

  return useQuery({
    queryKey: ["menu", tenantId],
    queryFn: () => fetchMenu(tenantId!),
    staleTime: 60 * 60 * 1000, //cache 1 hour
    enabled: !!tenantId,
  });
}
export function useProductsScroll({
  categoryKey = "all",
}: {
  categoryKey: string;
}) {
  const tenantId = useTenantIdwithParams();

  return useInfiniteQuery({
    queryKey: ["products", tenantId, categoryKey],
    queryFn: ({ pageParam }) =>
      fetchProducts(tenantId!, categoryKey, pageParam),
    staleTime: 60 * 60 * 1000, //cache 1 hour
    enabled: !!tenantId,
    initialPageParam: 0,
    getNextPageParam: (last) =>
      (last.page + 1) * last.pageSize < last.count ? last.page + 1 : undefined,
  });
}

export function useGetProductsWithIds() {
  const tenantId = useTenantIdwithParams();
  const { favs, version } = useFavorite();
  return useQuery({
    queryKey: ["products", tenantId, version],
    queryFn: () => getProductsWithIds(...favs),
    staleTime: 60 * 60 * 1000,
    enabled: !!tenantId,
    select: (products) => products.filter((e) => favs.includes(e.id)),
  });
}

export function useCategories() {
  const tenantId = useTenantIdwithParams();
  return useQuery({
    queryKey: ["categories", tenantId],
    queryFn: () => fetchCategories(tenantId!),
    staleTime: 60 * 60 * 1000,
    enabled: !!tenantId,
  });
}

export function useOffer() {
  const tenantId = useTenantIdwithParams();

  return useQuery({
    queryKey: ["offers", tenantId],
    queryFn: () => fetchOffers(tenantId!),
    staleTime: 60 * 60 * 1000,
    enabled: !!tenantId,
  });
}

export function useExtras() {
  const tenantId = useTenantIdwithParams();
  return useQuery({
    queryKey: ["extras", tenantId],
    queryFn: () => fetchExtras(tenantId!),
    staleTime: 60 * 60 * 1000,
    enabled: !!tenantId,
  });
}

export function useExistTenant() {
  const tenantId = useTenantIdwithParams();
  return useQuery({
    queryKey: ["tenant", tenantId],
    queryFn: () => fetchTenantExists(tenantId!),
    staleTime: 60 * 60 * 1000,
    enabled: !!tenantId,
    retry: false,
  });
}

export function useProfile() {
  const tenantId = useTenantIdwithParams();
  return useQuery({
    queryKey: ["profile", tenantId],
    queryFn: () => fetchProfile(tenantId!),
    staleTime: 60 * 60 * 1000,
    enabled: !!tenantId,
  });
}
// export function useOrder() {
//   const tenantId = useTenantIdwithParams();
//   return useMutation({
//     mutationFn: (data: CreateOrderArgs) =>
//       createOrder({ ...data, p_tenant_id: tenantId! }),
//   });
// }
