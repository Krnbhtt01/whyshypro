import { useEffect, useState } from "react";
import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Services } from "./components/services";
import { Portfolio } from "./components/portfolio";
import { Clients } from "./components/clients";
import { Testimonials } from "./components/testimonials";
import { VideoGallery } from "./components/VideoGallery";
import { Contact } from "./components/contact";
import { Navigation } from "./components/navigation";
import { Footer } from "./components/footer";
import { Loader } from "./components/Loader";
import { Toaster } from "sonner";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (
        target.tagName === "A" &&
        target.getAttribute("href")?.startsWith("#")
      ) {
        e.preventDefault();
        const id = target.getAttribute("href")?.slice(1);
        if (id) {
          const element = document.getElementById(id);
          element?.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      {loading && <Loader />}

      <div
        className={`min-h-screen bg-gray-50 text-gray-900 transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Toaster position="top-right" theme="light" />

        <Navigation />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <VideoGallery />
        <Clients />
        <Testimonials />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;