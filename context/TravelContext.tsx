"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import type { TourPackage } from "@/data/types";
import type { PackageCardData } from "@/lib/packages-db";
import { useAuth } from "@/context/AuthContext";

interface TravelContextType {
  packages: PackageCardData[];

  wishlist: string[]; // package ids
  toggleWishlist: (packageId: string) => void;
  isInWishlist: (packageId: string) => boolean;
  wishlistPackages: PackageCardData[];

  compareList: string[]; // package ids (max 3)
  toggleCompare: (packageId: string) => void;
  removeFromCompare: (packageId: string) => void;
  clearCompare: () => void;
  isInCompare: (packageId: string) => boolean;
  comparePackages: PackageCardData[];

  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;

  enquiryModalPackage: PackageCardData | TourPackage | null;
  setEnquiryModalPackage: (pkg: PackageCardData | TourPackage | null) => void;
}

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export function TravelProvider({
  children,
  initialPackages,
}: {
  children: React.ReactNode;
  initialPackages: PackageCardData[];
}) {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [enquiryModalPackage, setEnquiryModalPackage] = useState<
    PackageCardData | TourPackage | null
  >(null);

  const syncedUserIdRef = useRef<string | null>(null);

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem("vg_wishlist");
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
      const savedCompare = localStorage.getItem("vg_compare");
      if (savedCompare) {
        const parsed = JSON.parse(savedCompare);
        if (Array.isArray(parsed)) setCompareList(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync wishlist with DB when logged in
  useEffect(() => {
    if (!user) {
      syncedUserIdRef.current = null;
      return;
    }
    if (syncedUserIdRef.current === user.id) return;
    syncedUserIdRef.current = user.id;

    let cancelled = false;
    (async () => {
      try {
        let localIds: string[] = [];
        try {
          const raw = localStorage.getItem("vg_wishlist");
          const parsed = raw ? JSON.parse(raw) : [];
          if (Array.isArray(parsed)) localIds = parsed;
        } catch {
          localIds = [];
        }

        const res =
          localIds.length > 0
            ? await fetch("/api/wishlist", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "sync", packageIds: localIds }),
              })
            : await fetch("/api/wishlist");

        if (!res.ok) return;
        const data = (await res.json()) as { packageIds?: string[] };
        if (!cancelled && Array.isArray(data.packageIds)) {
          setWishlist(data.packageIds);
          try {
            localStorage.setItem(
              "vg_wishlist",
              JSON.stringify(data.packageIds)
            );
          } catch {
            // ignore
          }
        }
      } catch {
        // Offline or transient failure: keep local list
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  const toggleWishlist = useCallback(
    (packageId: string) => {
      setWishlist((prev) => {
        const updated = prev.includes(packageId)
          ? prev.filter((id) => id !== packageId)
          : [...prev, packageId];
        try {
          localStorage.setItem("vg_wishlist", JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });

      if (user) {
        fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "toggle", packageId }),
        }).catch(() => {
          // ignore network errors silently
        });
      }
    },
    [user]
  );

  const isInWishlist = useCallback(
    (packageId: string) => wishlist.includes(packageId),
    [wishlist]
  );

  const toggleCompare = useCallback((packageId: string) => {
    setCompareList((prev) => {
      let updated: string[];
      if (prev.includes(packageId)) {
        updated = prev.filter((id) => id !== packageId);
      } else if (prev.length >= 3) {
        updated = [...prev.slice(1), packageId];
      } else {
        updated = [...prev, packageId];
      }
      try {
        localStorage.setItem("vg_compare", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const removeFromCompare = useCallback((packageId: string) => {
    setCompareList((prev) => {
      const updated = prev.filter((id) => id !== packageId);
      try {
        localStorage.setItem("vg_compare", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareList([]);
    try {
      localStorage.removeItem("vg_compare");
    } catch {
      // ignore
    }
  }, []);

  const isInCompare = useCallback(
    (packageId: string) => compareList.includes(packageId),
    [compareList]
  );

  const wishlistPackages = initialPackages.filter((pkg) =>
    wishlist.includes(pkg.id)
  );
  const comparePackages = initialPackages.filter((pkg) =>
    compareList.includes(pkg.id)
  );

  return (
    <TravelContext.Provider
      value={{
        packages: initialPackages,
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistPackages,

        compareList,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        comparePackages,

        isWishlistOpen,
        setIsWishlistOpen,

        isCompareOpen,
        setIsCompareOpen,

        enquiryModalPackage,
        setEnquiryModalPackage,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error("useTravel must be used within a TravelProvider");
  }
  return context;
}
