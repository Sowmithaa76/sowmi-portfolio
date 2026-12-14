import { Outlet } from "react-router";
import Navbar from "./navbar";

export default function Layout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-navy text-cream/85">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 size-[34rem] rounded-full bg-gold/[0.06] blur-3xl" />
        <div className="absolute right-0 bottom-0 size-[32rem] rounded-full bg-wine/[0.12] blur-3xl" />
      </div>

      <Navbar />

      <main className="relative z-0 flex-1">
        <Outlet />
      </main>

      <footer className="relative z-0 border-t border-gold/15 bg-navy/60 px-[8%] py-6 text-center text-xs tracking-wide text-blush/60 backdrop-blur-sm md:px-[10%]">
        <p>
          Crafted with care by <span className="text-gold">Sowmithaa</span> ·{" "}
          {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
