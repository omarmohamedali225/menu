import React, { createContext, useContext, useEffect, useState } from "react";
import useTenantIdwithParams from "./useTenantIdwithParams";

type Fav = {
  toggleFav: (e: number) => void;
  favs: number[];
  version: number;
  hasFav: (e: number) => boolean;
  removeAll: () => void;
};
const cartKey = (tenantId: string) => `fav:${tenantId}`;

const FavContext = createContext<Fav | undefined>(undefined);

function loadFav(tenantId: string) {
  try {
    const res = localStorage.getItem(cartKey(tenantId));
    return res ? JSON.parse(res) : [];
  } catch {
    return [];
  }
}

export function FavProvider({ children }: { children: React.ReactNode }) {
  const tenantId = useTenantIdwithParams();
  const [data, setData] = useState(() => new Set<number>(loadFav(tenantId!)));
  const [version, setVersion] = useState(0);
  useEffect(() => {
    localStorage.setItem(cartKey(tenantId!), JSON.stringify([...data]));
  }, [data, tenantId]);

  function toggleFav(id: number) {
    if (data.has(id)) {
      setData((p) => {
        const s = new Set(p);
        s.delete(id);
        return s;
      });
    } else {
      setData((p) => {
        const s = new Set(p);
        s.add(id);
        return s;
      });
      setVersion((p) => p + 1);
    }
  }

  function hasFav(id: number) {
    return data.has(id);
  }

  function removeAll() {
    setData(new Set([]));
  }

  const favs = [...data];

  return (
    <FavContext.Provider
      value={{ toggleFav, removeAll, favs, version, hasFav }}
    >
      {children}
    </FavContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export default function useFavorite() {
  const data = useContext(FavContext);
  if (!data) {
    throw Error("error provider");
  }

  return data;
}
