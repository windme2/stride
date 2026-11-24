"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { CartDrawer } from "../cart/cart-drawer";
import { CompareTray } from "../product/compare-tray";
import { QuickView } from "../product/quick-view";
import { Toaster } from "../ui/toaster";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CartDrawer />
      <QuickView />
      <CompareTray />
      <Toaster />
    </MotionConfig>
  );
}
