export type NavItem = {
  label: string;
  href: string;
  enabled: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/home", enabled: true },
  { label: "Dashboard", href: "/dashboard", enabled: true },
  { label: "Writing", href: "/writing", enabled: true },
  { label: "Reading", href: "/reading", enabled: false },
  { label: "Listening", href: "/listening", enabled: false },
  { label: "Speaking", href: "/speaking", enabled: false },
];
