"use client"

import Link from "next/link"
import { 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar"
import { FlameIcon, HomeIcon, PlaySquareIcon } from "lucide-react"

const menu = [
  {
    title: "Home",
    link: "/",
    icon: HomeIcon,
  },
  {
    title: "Subscriptions",
    link: "/feed/subscriptions",
    icon: PlaySquareIcon,
    auth: true
  },
  {
    title: "Trending",
    link: "/feed/trending",
    icon: FlameIcon,
  },
]

export function MainSection() {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          { menu.map((menu => (
            <SidebarMenuItem key={menu.title}>
              <SidebarMenuButton 
                tooltip={menu.title} 
                asChild 
                isActive={false}
                onClick={() => {}}
              >
                <Link href={menu.link}
                  className="flex items-center gap-4"
                >
                  <menu.icon/>
                  <span className="text-sm">
                    { menu.title }
                  </span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))) }
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
