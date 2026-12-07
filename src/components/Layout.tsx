import { Outlet } from "react-router-dom";
import { ShopProvider } from "@/context/ShopContext";
import { HeaderNav } from "@/components/HeaderNav";
import { FooterNav } from "@/components/FooterNav";
import { ShopModals } from "@/components/ShopModals";

export default function Layout() {
  return (
    <ShopProvider>
      <div className="relative isolate min-h-svh flex flex-col bg-[#08090A] text-[#F5F5F7] selection:bg-[#ACFFAC] selection:text-[#08090A]">
        <HeaderNav />
        <main className="flex-grow pt-20">
          <Outlet />
        </main>
        <ShopModals />
        <FooterNav />
      </div>
    </ShopProvider>
  );
}
