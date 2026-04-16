import { TooltipProvider } from "@/components/ui/tooltip"
import { SidebarProvider } from "@/components/ui/sidebar"
import { HomeNavbar } from "../components/home-navbar"
import { HomeSidebar } from "../components/home-sidebar"

interface HomeLayoutProps {
  children: React.ReactNode
}

export function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="navbar-home-layout w-full">
          <HomeNavbar />
          <div className="home-layout-wrapper flex min-h-screen pt-16">
            <HomeSidebar />
            <main className="flex-1 overflow-y-auto">
              { children }
            </main>
          </div>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  )
}
