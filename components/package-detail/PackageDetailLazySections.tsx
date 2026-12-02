"use client";

import React from "react";
import dynamic from "next/dynamic";

export const LazyPackageCustomizer = dynamic(
  () => import("@/components/PackageCustomizer"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white rounded-3xl border border-[#EADFC7] p-6 sm:p-8 h-96 animate-pulse" />
    ),
  }
);

export const LazyPackageEnquiryForm = dynamic(
  () => import("@/components/EnquiryForm"),
  {
    ssr: false,
    loading: () => (
      <div className="bg-white rounded-3xl border border-[#EADFC7] p-8 h-[480px] animate-pulse" />
    ),
  }
);
