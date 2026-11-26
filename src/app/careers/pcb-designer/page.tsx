import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CareerDetail from "@/components/careers/CareerDetail";
import { CAREERS } from "@/lib/careers";

export const metadata: Metadata = {
  title: "PCB Designer",
  description: "Apply for the entry-level PCB Designer role at MHTechFusion.",
};

export default function PCBDesignerPage() {
  const career = CAREERS.find((item) => item.slug === "pcb-designer");
  if (!career) notFound();
  return <CareerDetail career={career} />;
}
