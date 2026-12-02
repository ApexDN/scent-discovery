import type { Metadata } from "next";
import { SuccessClient } from "@/components/SuccessClient";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your Scent Scout discovery box is confirmed.",
};

export default function SuccessPage() {
  return <SuccessClient />;
}
