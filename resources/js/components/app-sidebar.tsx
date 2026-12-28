import { Link } from "@inertiajs/react";
import {
    GraduationCap,
    LayoutGrid,
    Shield,
    ShieldHalf,
    Users,
    UserCheck,
    Receipt,
    History,
} from "lucide-react";
import AppLogo from "@/components/app-logo";
import { NavFooter } from "@/components/nav-footer";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from "@/components/ui/sidebar";
import { dashboard } from "@/routes";
import type { NavItem } from "@/types";
import { useAuth } from "@/hooks/use-auth";

const gestionNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: LayoutGrid,
        permission: "ver dashboard",
    },
    {
        title: "Cadetes",
        href: "/cadetes",
        icon: GraduationCap,
        permission: "listar cadetes",
    },
    {
        title: "Tutores",
        href: "/tutores",
        icon: UserCheck,
        permission: "listar tutores",
    },
    {
        title: "Cuotas",
        href: "/cuotas",
        icon: Receipt,
        permission: "listar cuotas",
    },
];

const administracionNavItems: NavItem[] = [
    {
        title: "Usuarios",
        href: "/users",
        icon: Users,
        permission: "listar usuarios",
    },
    {
        title: "Roles",
        href: "/roles",
        icon: Shield,
        permission: "listar roles",
    },
    {
        title: "Auditoría Contable",
        href: "/auditoria",
        icon: History,
        permission: "ver auditoria contable",
    },
    {
        title: "Auditoría Seguridad",
        href: "/auditoria/seguridad",
        icon: History,
        permission: "ver auditoria seguridad",
    },
    {
        title: "Permisos",
        href: "/permissions",
        icon: ShieldHalf,
        permission: "listar permisos",
    },
];

const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    const { can } = useAuth();

    const filteredGestion = gestionNavItems.filter(
        (item) => !item.permission || can(item.permission),
    );
    const filteredAdministracion = administracionNavItems.filter(
        (item) => !item.permission || can(item.permission),
    );

    return (
        <Sidebar collapsible="icon" variant="inset" className="print:hidden">
            <SidebarHeader className="border-b border-sidebar-border/70 pb-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            className="hover:bg-sidebar-accent/70"
                        >
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="px-1 py-2">
                {filteredGestion.length > 0 && (
                    <NavMain groupLabel="Gestión" items={filteredGestion} />
                )}

                {filteredGestion.length > 0 &&
                    filteredAdministracion.length > 0 && (
                        <SidebarSeparator className="my-1" />
                    )}

                {filteredAdministracion.length > 0 && (
                    <NavMain
                        groupLabel="Administración"
                        items={filteredAdministracion}
                    />
                )}
            </SidebarContent>

            <SidebarFooter className="border-t border-sidebar-border/70 pt-2">
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
