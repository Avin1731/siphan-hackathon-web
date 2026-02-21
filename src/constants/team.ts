/** Team contributor data — used by the Contributors page */

export type TeamMember = {
  id: number
  roleTitle: string
  /** Short label displayed as the avatar badge, e.g. "DEVOPS", "AI" */
  badge: string
  /** GitHub username — used for avatar URL and profile link */
  githubUsername: string
  tasks: string[]
}

export const TEAM_DATA: TeamMember[] = [
  {
    id: 1,
    roleTitle: "DevOps & Product Manager",
    badge: "DEVOPS",
    githubUsername: "NaelSucksAtCoding",
    tasks: [
      "Mengelola infrastruktur deployment dan CI/CD pipeline",
      "Memimpin perencanaan produk dan koordinasi tim",
    ],
  },
  {
    id: 2,
    roleTitle: "Extension & AI Engineer",
    badge: "AI",
    githubUsername: "Ahsanifadhli",
    tasks: [
      "Membangun ekstensi browser Chrome dan integrasi model AI",
      "Mengoptimalkan model NSFW detection untuk inferensi lokal",
    ],
  },
  {
    id: 3,
    roleTitle: "Frontend Engineer",
    badge: "FRONTEND",
    githubUsername: "Avin1731",
    tasks: [
      "Mengembangkan antarmuka dashboard dan halaman web",
      "Mengimplementasikan animasi dan pengalaman pengguna",
    ],
  },
  {
    id: 4,
    roleTitle: "Back-End & Data Engineer",
    badge: "BACKEND",
    githubUsername: "daffaadz",
    tasks: [
      "Membangun API backend dan skema database",
      "Mengelola pipeline data dan analitik",
    ],
  },
]
