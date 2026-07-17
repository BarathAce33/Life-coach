import type { Metadata } from "next";
import { BookingFlow } from "@/components/booking/booking-flow";

export const metadata: Metadata = {
  title: "Book Appointment — Schedule Your Session",
  description:
    "Schedule your alignment session with Thesapriyan. Select your session type, preferred date, and time. Receive a confirmation with preparation materials.",
};

export default function BookPage() {
  return <BookingFlow />;
}
