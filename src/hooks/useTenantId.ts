import useAuth from "./useAuth";

export default function useTenantId():string {
  const { claims } = useAuth();
  return String(claims?.sub);
}
