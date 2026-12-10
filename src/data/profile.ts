// Content for the Profile page. Edit freely — the page layout reads from here.

export const profile = {
  name: "Jethruel Aguilar",
  photo: "/me.png",
  email: "jethruel@gmail.com",

  socials: [
    { label: "github", href: "https://github.com/Truuuuuuuu" },
    { label: "facebook", href: "https://www.facebook.com/Truuu04" },
    { label: "email", href: "mailto:jethruel@gmail.com" },
  ],

  // Row of three under the intro: name + small uppercase caption
  credentials: [
    { title: "SAFADECO", caption: "Host company" },
    { title: "IT Intern", caption: "Aug – Dec 2026" },
    { title: "@Truuuuuuuu", caption: "GitHub" },
  ],

  stats: [
    { value: "488", label: "Hours rendered" },
    { value: "61", label: "Days on site" },
    { value: "12", label: "Weeks" },
  ],

  experience: [
    {
      year: "2026",
      role: "IT Intern (On-the-Job Training)",
      org: "SAFADECO",
    },
  ],

  stack: [
    "TypeScript",
    "React",
    "Tailwind CSS",
    "Vite",
    "Git",
    "CCTV setup",
    "Printer troubleshooting",
  ],
}
