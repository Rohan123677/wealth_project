import { Suspense } from "react";
import Link from "next/link";
import RoboAdvisorForm from "@/components/Questionnaire/robo-advisor-form";
import { BarLoader } from "react-spinners";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar";

export default function DashboardLayout({ children }) {

  return (
    <SidebarProvider>
      <Sidebar className="cool-sidebar">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel >Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
               <SidebarMenuItem>
                  <Link href="/dashboard/stock">
                    <SidebarMenuButton className="cool-button">Stock</SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
               <SidebarMenuItem>
                  <SidebarMenuButton className="cool-button">Prediction</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton className="cool-button">Goal Based Investment</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="px-5">
            <RoboAdvisorForm />
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="flex-col text-6xl font-bold tracking-tight gradient-title">
                {/* Dashboard */}
              </h1>
            </div>
          </div>
          <Suspense
            fallback={<BarLoader className="mt-4" width={"100%"} color="#9333ea" />}
          >
            {children}
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
