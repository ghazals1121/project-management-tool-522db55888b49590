import { useMemo, useState } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Separator } from "./ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from "./ui/sidebar";
import { Bell, FolderKanban, LayoutDashboard, MessageSquare, Settings } from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import Footer from "./Footer"
import Header from "./Header"
const navigationItems = [
  { label: "Dashboard", route: "/", icon: LayoutDashboard },
  { label: "Projects", route: "/projects", icon: FolderKanban },
  { label: "Notifications", route: "/notifications", icon: Bell },
  { label: "Settings", route: "/settings", icon: Settings },
  { label: "Feedback", route: "/feedback", icon: MessageSquare },
]

export default function Layout() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [searchValue, setSearchValue] = useState("")

  const crumbs = useMemo(() => {
    if (pathname === "/") {
      return []
    }

    const segments = pathname.split("/").filter(Boolean)
    return segments.map((segment, index) => {
      const path = `/${segments.slice(0, index + 1).join("/")}`
      return {
        path,
        label: segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase()),
        isLast: index === segments.length - 1,
      }
    })
  }, [pathname])

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset" className="border-r border-sidebar-border">
        <SidebarHeader className="px-3 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">PP</div>
            <div className="group-data-[collapsible=icon]:hidden">
              <p className="text-sm font-semibold text-sidebar-foreground">ProjectPulse</p>
              <p className="text-xs text-sidebar-foreground/70">Project Management Tool</p>
            </div>
          </Link>
        </SidebarHeader>
        <Separator className="bg-sidebar-border" />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.route}>
                    <SidebarMenuButton asChild tooltip={item.label} isActive={pathname === item.route || (item.route !== "/" && pathname.startsWith(item.route))}>
                      <NavLink to={item.route}>
                        <item.icon />
                        <span>{item.label}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-3">
          <div className="flex items-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/40 px-2 py-2 group-data-[collapsible=icon]:justify-center">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-xs">PM</AvatarFallback>
            </Avatar>
            <div className="group-data-[collapsible=icon]:hidden">
              <p className="text-xs font-medium text-sidebar-foreground">Priya M</p>
              <p className="text-[11px] text-sidebar-foreground/70">Project Owner</p>
            </div>
            <Badge variant="secondary" className="ml-auto group-data-[collapsible=icon]:hidden">Admin</Badge>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="w-full min-w-0 bg-muted/30">
        <div className="flex min-h-svh w-full min-w-0 flex-col">
          <div className="flex items-center border-b border-border bg-background/95 px-4 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:px-6">
            <SidebarTrigger className="mr-2" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">Project Management Tool</p>
            </div>
          </div>

          <Header searchValue={searchValue} onSearchChange={setSearchValue} onOpenNotifications={() => navigate("/notifications")} />

          <div className="px-4 pt-3 md:px-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Dashboard</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {crumbs.map((crumb) => (
                  <BreadcrumbItem key={crumb.path}>
                    <BreadcrumbSeparator />
                    {crumb.isLast ? (
                      <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink asChild>
                        <Link to={crumb.path}>{crumb.label}</Link>
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex-1 p-4 md:p-6">
            <Outlet />
          </div>
          <Footer />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}