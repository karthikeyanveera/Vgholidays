"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useTravel } from "@/context/TravelContext";
import { useAuth } from "@/context/AuthContext";

const LoginSheetModal = dynamic(
  () => import("@/components/auth/LoginSheetModal"),
  { ssr: false }
);

const WishlistDrawer = dynamic(() => import("@/components/Wishlist"), {
  ssr: false,
});

const PackageComparisonModal = dynamic(
  () => import("@/components/PackageComparison"),
  { ssr: false }
);

const PwaInstallPrompt = dynamic(
  () => import("@/components/PwaInstallPrompt"),
  { ssr: false }
);

const OfflineBanner = dynamic(() => import("@/components/OfflineBanner"), {
  ssr: false,
});

const AnnouncementBar = dynamic(() => import("@/components/AnnouncementBar"), {
  ssr: false,
});

const PwaRegister = dynamic(() => import("@/components/PwaRegister"), {
  ssr: false,
});

export function LazyLayoutOverlays() {
  const { isWishlistOpen, isCompareOpen } = useTravel();
  const { isLoginPromptOpen } = useAuth();
  const [loadPwa, setLoadPwa] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoadPwa(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <OfflineBanner />
      {isLoginPromptOpen && <LoginSheetModal />}
      {isWishlistOpen && <WishlistDrawer />}
      {isCompareOpen && <PackageComparisonModal />}
      {loadPwa && (
        <>
          <AnnouncementBar />
          <PwaInstallPrompt />
          <PwaRegister />
        </>
      )}
    </>
  );
}
