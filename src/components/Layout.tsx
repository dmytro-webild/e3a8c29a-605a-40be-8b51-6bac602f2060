import { Outlet } from "react-router-dom";
import { ShopProvider } from "@/context/ShopContext";
import { DemoThemeProvider } from "@/context/DemoThemeContext";
import { HeaderNav } from "@/components/HeaderNav";
import { FooterNav } from "@/components/FooterNav";
import { ShopModals } from "@/components/ShopModals";
import { DynamicThemeBackdrop } from "@/components/DynamicThemeBackdrop";
import { ThemeTransitionOverlay } from "@/components/ThemeTransitionOverlay";

export default function Layout() {
  return (
    <DemoThemeProvider>
      <ShopProvider>
        <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground transition-colors duration-700 selection:bg-primary selection:text-primary-foreground">
          <DynamicThemeBackdrop />
          <ThemeTransitionOverlay />
          <HeaderNav />
          <main className="flex-grow pt-20 relative z-10">
            <Outlet />
          </main>
          <ShopModals />
          <FooterNav />
        </div>
      </ShopProvider>
    </DemoThemeProvider>
  );
}
