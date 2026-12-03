
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PhotoboothHero from "../../components/photobooth/PhotoboothHero";
import PhotoboothStudio from "../../components/photobooth/PhotoboothStudio";

export const metadata = {
  title: "Photobooth | COERVERSE",
  description:
    "Create your own editorial four-cut photostrip with CORTIS.",
};

export default function PhotoboothPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#E9E9E9] text-[#111111]">
        <PhotoboothHero />
        <PhotoboothStudio />
      </main>

      <Footer />
    </>
  );
}
