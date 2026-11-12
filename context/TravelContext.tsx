"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { TourPackage } from "@/data/types";
import { packages } from "@/data/packages";

interface TravelContextType {
  wishlist: string[]; // package ids
  toggleWishlist: (packageId: string) => void;
  isInWishlist: (packageId: string) => boolean;
  wishlistPackages: TourPackage[];

  compareList: string[]; // package ids (max 3)
  toggleCompare: (packageId: string) => void;
  removeFromCompare: (packageId: string) => void;
  clearCompare: () => void;
  isInCompare: (packageId: string) => boolean;
  comparePackages: TourPackage[];

  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  isCompareOpen: boolean;
  setIsCompareOpen: (open: boolean) => void;

  enquiryModalPackage: TourPackage | null;
  setEnquiryModalPackage: (pkg: TourPackage | null) => void;
}

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export function TravelProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [enquiryModalPackage, setEnquiryModalPackage] = useState<TourPackage | null>(null);

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem("vg_wishlist");
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
      const savedCompare = localStorage.getItem("vg_compare");
      if (savedCompare) {
        setCompareList(JSON.parse(savedCompare));
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleWishlist = (packageId: string) => {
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
  };

  const isInWishlist = (packageId: string) => wishlist.includes(packageId);

  const toggleCompare = (packageId: string) => {
    setCompareList((prev) => {
      let updated: string[];
      if (prev.includes(packageId)) {
        updated = prev.filter((id) => id !== packageId);
      } else {
        if (prev.length >= 3) {
          // Keep max 3, replace first or warn
          updated = [...prev.slice(1), packageId];
        } else {
          updated = [...prev, packageId];
        }
      }
      try {
        localStorage.setItem("vg_compare", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const removeFromCompare = (packageId: string) => {
    setCompareList((prev) => {
      const updated = prev.filter((id) => id !== packageId);
      try {
        localStorage.setItem("vg_compare", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const clearCompare = () => {
    setCompareList([]);
    try {
      localStorage.removeItem("vg_compare");
    } catch {
      // ignore
    }
  };

  const isInCompare = (packageId: string) => compareList.includes(packageId);

  const wishlistPackages = packages.filter((pkg) => wishlist.includes(pkg.id));
  const comparePackages = packages.filter((pkg) => compareList.includes(pkg.id));

  return (
    <TravelContext.Provider
      value={{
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

