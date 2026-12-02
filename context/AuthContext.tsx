"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { REQUIRE_LOGIN_FOR_PACKAGES } from "@/lib/config";

export interface AuthUserClient {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  role: "USER" | "ADMIN";
}

export interface PendingAuthAction {
  type:
    | "wishlist"
    | "compare"
    | "enquire"
    | "customizer"
    | "group_tour"
    | "plan_together"
    | "share_experience"
    | "whatsapp_pkg"
    | "custom";
  label: string;
  packageId?: string;
  slug?: string;
  href?: string;
}

export interface ToastItem {
  id: number;
  message: string;
  variant: "success" | "error" | "info";
}

interface AuthContextValue {
  user: AuthUserClient | null;
  isLoading: boolean;
  setUser: React.Dispatch<React.SetStateAction<AuthUserClient | null>>;
  refreshUser: () => Promise<AuthUserClient | null>;
  logout: () => Promise<void>;

  isLoginPromptOpen: boolean;
  openLoginPrompt: (action?: PendingAuthAction, callback?: () => void) => void;
  closeLoginPrompt: () => void;
  pendingAction: PendingAuthAction | null;
  completePendingAction: (loggedInUser: AuthUserClient) => void;

  requireAuth: (action: PendingAuthAction, callback: () => void) => boolean;

  showToast: (message: string, variant?: "success" | "error" | "info") => void;
}

const PENDING_ACTION_STORAGE_KEY = "vg_pending_auth_action";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUserClient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoginPromptOpen, setIsLoginPromptOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAuthAction | null>(
    null
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const pendingCallbackRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const showToast = useCallback(
    (message: string, variant: "success" | "error" | "info" = "info") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const refreshUser = useCallback(async (): Promise<AuthUserClient | null> => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const data = await res.json();
      setUser(data.user || null);
      return data.user || null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  // Restore pending action if user navigated through /signup or /login
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PENDING_ACTION_STORAGE_KEY);
      if (raw) {
        setPendingAction(JSON.parse(raw));
      }
    } catch {
      // ignore
    }
  }, []);

  const openLoginPrompt = useCallback(
    (action?: PendingAuthAction, callback?: () => void) => {
      if (action) {
        setPendingAction(action);
        try {
          sessionStorage.setItem(
            PENDING_ACTION_STORAGE_KEY,
            JSON.stringify(action)
          );
        } catch {
          // ignore
        }
      } else {
        setPendingAction(null);
      }
      pendingCallbackRef.current = callback || null;
      setIsLoginPromptOpen(true);
    },
    []
  );

  const closeLoginPrompt = useCallback(() => {
    setIsLoginPromptOpen(false);
  }, []);

  const completePendingAction = useCallback(
    (loggedInUser: AuthUserClient) => {
      setUser(loggedInUser);
      setIsLoginPromptOpen(false);

      const cb = pendingCallbackRef.current;
      pendingCallbackRef.current = null;

      let storedAction = pendingAction;
      if (!storedAction) {
        try {
          const raw = sessionStorage.getItem(PENDING_ACTION_STORAGE_KEY);
          if (raw) storedAction = JSON.parse(raw);
        } catch {
          // ignore
        }
      }

      try {
        sessionStorage.removeItem(PENDING_ACTION_STORAGE_KEY);
      } catch {
        // ignore
      }
      setPendingAction(null);

      if (cb) {
        setTimeout(() => {
          try {
            cb();
          } catch (err) {
            console.error("Error completing pending action:", err);
          }
        }, 50);
      }

      if (storedAction?.label) {
        showToast(
          `Welcome, ${loggedInUser.name}! Completed: ${storedAction.label}`,
          "success"
        );
      } else {
        showToast(`Welcome back, ${loggedInUser.name}!`, "success");
      }
    },
    [pendingAction, showToast]
  );

  const requireAuth = useCallback(
    (action: PendingAuthAction, callback: () => void): boolean => {
      if (!REQUIRE_LOGIN_FOR_PACKAGES || user) {
        callback();
        return true;
      }
      openLoginPrompt(action, callback);
      return false;
    },
    [user, openLoginPrompt]
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setUser(null);
    pendingCallbackRef.current = null;
    setPendingAction(null);
    try {
      sessionStorage.removeItem(PENDING_ACTION_STORAGE_KEY);
      if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "CLEAR_PACKAGE_CACHE" });
      }
    } catch {
      // ignore
    }
    showToast("You have been logged out.", "info");
  }, [showToast]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        setUser,
        refreshUser,
        logout,
        isLoginPromptOpen,
        openLoginPrompt,
        closeLoginPrompt,
        pendingAction,
        completePendingAction,
        requireAuth,
        showToast,
      }}
    >
      {children}

      {/* Global Accessible Toast Stack */}
      <LazyMotion features={domAnimation}>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="fixed top-20 right-3 left-3 sm:left-auto sm:right-6 z-[70] flex flex-col gap-2 pointer-events-none sm:max-w-sm"
        >
          <AnimatePresence>
            {toasts.map((toast) => (
              <m.div
                key={toast.id}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.96 }
                }
                animate={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
                }
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }
                }
                transition={{ duration: 0.2 }}
                className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-xs sm:text-sm font-semibold ${
                  toast.variant === "success"
                    ? "bg-[#2B2410] text-[#FFFDF5] border-[#F5B700]"
                    : toast.variant === "error"
                    ? "bg-rose-700 text-white border-rose-400"
                    : "bg-white text-[#2B2410] border-[#EADFC7]"
                }`}
                role="status"
              >
                {toast.variant === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#F5B700] shrink-0" />
                ) : toast.variant === "error" ? (
                  <AlertCircle className="w-4 h-4 text-rose-200 shrink-0" />
                ) : (
                  <Info className="w-4 h-4 text-[#F5B700] shrink-0" />
                )}
                <span className="flex-1">{toast.message}</span>
                <button
                  type="button"
                  onClick={() =>
                    setToasts((prev) => prev.filter((t) => t.id !== toast.id))
                  }
                  className="p-1 rounded-full opacity-70 hover:opacity-100"
                  aria-label="Dismiss notification"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      </LazyMotion>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
