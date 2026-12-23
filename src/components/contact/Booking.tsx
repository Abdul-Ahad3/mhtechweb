import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHead";

// Paste your Microsoft Bookings page link here.
const BOOKING_URL = "https://bookings.cloud.microsoft/book/MHTechFusion1@mhtechfusion.com/";

export default function ConsultancyBooking() {
  return (
    <div className="mt-12 lg:mt-16">
      <div
        aria-hidden="true"
        className="mx-auto mb-12 flex max-w-2xl items-center gap-4"
      >
        <span className="h-px flex-1 bg-border" />
        <span className="text-sm font-medium uppercase tracking-[0.12em] text-muted">
          or
        </span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <SectionHeading
        align="center"
        eyebrow="Consultancy"
        as="h2"
        title="Book a Consultancy Session with Our Team"
        description="Choose a time that suits you to discuss your project with the team."
        className="mb-10"
      />

      <div className="flex justify-center">
        <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book a Consultancy Session
          <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </Button>
      </div>
    </div>
  );
}