export const ALLOWED_COMPONENTS = [
  "Button",
  "Card",
  "Input",
  "Table",
  "Modal",
  "Sidebar",
  "Navbar",
  "Chart",
] as const;

export type AllowedComponent = (typeof ALLOWED_COMPONENTS)[number];

export function isAllowedComponent(component: string): boolean {
  return ALLOWED_COMPONENTS.includes(component as AllowedComponent);
}
