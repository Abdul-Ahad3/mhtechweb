import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareerDetail from "@/components/careers/CareerDetail";
import { CAREERS } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Firmware Developer",
  description: "Apply for the entry-level Firmware Developer role at MHTechFusion.",
};

export default function FirmwareDeveloperPage() {
  const career = CAREERS.find((item) => item.slug === "firmware-developer");
  if (!career) notFound();
  return <CareerDetail career={career} />;
}
