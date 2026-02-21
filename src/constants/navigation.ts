/** Guest navigation links — single source of truth for Header desktop & mobile nav */

export type NavLink = {
  label: string
  href: string
  /** "anchor" = scroll-spy /#section, "route" = Next.js page */
  type: "anchor" | "route"
  /** Only present for anchor-type links; matches the HTML element id */
  sectionId?: string
}

export const GUEST_NAV_LINKS: NavLink[] = [
  { label: "Home",        href: "/#home",         type: "anchor", sectionId: "home"     },
  { label: "Tentang",     href: "/#tentang",      type: "anchor", sectionId: "tentang"  },
  { label: "Fitur",       href: "/#fitur",        type: "anchor", sectionId: "fitur"    },
  { label: "FAQ",         href: "/#faq",          type: "anchor", sectionId: "faq"      },
  { label: "Unduhan",     href: "/install",       type: "route"                          },
  { label: "Kontributor", href: "/contributors",  type: "route"                          },
]

/** Section IDs watched by IntersectionObserver for scroll-spy */
export const SCROLL_SPY_SECTION_IDS = GUEST_NAV_LINKS
  .filter((l): l is NavLink & { sectionId: string } => l.type === "anchor" && !!l.sectionId)
  .map((l) => l.sectionId)
