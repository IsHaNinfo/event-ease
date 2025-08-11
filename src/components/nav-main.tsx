"use client"

import { IconCirclePlusFilled, IconMail, type Icon } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
  selected,
  onSelect
}: {
  items: {
    title: string
    url: string
    icon?: Icon
  }[]
  selected: string
  onSelect: (title: string, url: string) => void
}) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <button
                  className={`flex items-center w-full px-4 py-2 rounded transition-colors ${
                    selected === item.title
                      ? "bg-primary text-white"
                      : "hover:bg-muted"
                  }`}
                  onClick={() => onSelect(item.title, item.url)}
                >
                  {item.icon && <item.icon className="mr-2" />}
                  {item.title}
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}