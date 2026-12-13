import Box from "@mui/material/Box";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import RoomsSection from "@/components/landing/RoomsSection";
import Experience from "@/components/landing/Experience";
import { ROOMS } from "@/lib/rooms.data";

export default function Home() {
  return (
    <>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Hero />
        <RoomsSection rooms={ROOMS} />
        <Experience />
      </Box>
      <Footer />
    </>
  );
}
