import { Outlet } from "react-router-dom";
import { StyleProvider } from "@/components/ui/StyleProvider";
import DeadlockNavbar from "@/components/ui/DeadlockNavbar";
import DeadlockFooter from "@/components/sections/footer/DeadlockFooter";
import LiquidSmokeBackground from "@/components/ui/LiquidSmokeBackground";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <LiquidSmokeBackground className="z-0" />
      <DeadlockNavbar />
      <main className="relative z-10 flex-grow">
        <Outlet />
      </main>
      <div className="relative z-10">
        <DeadlockFooter />
      </div>
    </StyleProvider>
  );
}
