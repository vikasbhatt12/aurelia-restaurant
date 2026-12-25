"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PhilosophySection from "@/components/PhilosophySection";
import HorizontalGallery from "@/components/HorizontalGallery";
import InteractiveMenu from "@/components/InteractiveMenu";
import ReservationBanner from "@/components/ReservationBanner";
import ReservationModal from "@/components/ReservationModal";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationNote, setReservationNote] = useState("");
  const [reservationSession, setReservationSession] = useState(0);

  const handleOpenReservation = (note = "") => {
    setReservationNote(note);
    setReservationSession((n) => n + 1);
    setReservationOpen(true);
  };

  return (
    <>
      <SmoothScroll />
      <Preloader />
      <CustomCursor />
      <div className="film-grain" aria-hidden="true" />

      <main id="top" className="min-h-screen bg-[#161513] text-[#F4F0E8]">
        <Navbar onOpenReservation={handleOpenReservation} />
        <Hero onOpenReservation={handleOpenReservation} />
        <PhilosophySection />
        <HorizontalGallery />
        <InteractiveMenu onOpenReservation={handleOpenReservation} />
        <ReservationBanner onOpenReservation={handleOpenReservation} />
        <Footer onOpenReservation={handleOpenReservation} />

        <ReservationModal
          key={reservationSession}
          isOpen={reservationOpen}
          initialNote={reservationNote}
          onClose={() => setReservationOpen(false)}
        />
      </main>
    </>
  );
}
