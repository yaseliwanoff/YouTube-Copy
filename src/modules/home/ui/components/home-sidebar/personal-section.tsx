"use client"

import Link from "next/link"
import { 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar"
import { HistoryIcon, ListVideoIcon, ThumbsUpIcon } from "lucide-react"

const menu = [
  {
    title: "History",
    link: "/playlists/history",
    icon: HistoryIcon,
  },
  {
    title: "Liked videos",
    link: "/playlists/liked",
    icon: ThumbsUpIcon,
    auth: true
  },
  {
    title: "All playlists",
    link: "/playlists",
    icon: ListVideoIcon,
    auth: true
  },
]

export function PersonalSection() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>You</SidebarGroupLabel>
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
