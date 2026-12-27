import type { Metadata } from "next";
import ShagunClient from "@/components/ShagunClient";

export const metadata: Metadata = {
  title: "Shagun | Odyssey’27",
};

export default function ShagunPage() {
  return <ShagunClient />;
}
