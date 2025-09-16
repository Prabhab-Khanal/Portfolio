// src/data/awards.js
// Two items as requested: AAA Scholarship (award) and KUHakFest (achievement).
// Replace issuer/date/link if you have exact details. You can also swap the
// image URLs for local assets later (e.g., import aaaLogo from "@/assets/awards/AAA.png").
import aaa from "../assets/awards/AAA.png"
import ku from "../assets/awards/KU.png"
export const awards = [
  {
    id: "aaa-scholarship",
    category: "award",
    title: "AAA Scholarship",
    issuer: "AAA Scholarship Program",
    date: "", // e.g., "2024"
    description: "Awarded academic scholarship.",
    image: aaa,
    link: "" // verification or announcement URL (optional)
  },
  {
    id: "kuhackfest-participant",
    category: "achievement",
    title: "KUHackFest — Participant",
    issuer: "Kathmandu University",
    date: "Nov 2024", // e.g., "2024"
    description: "Participated in KUHackFest hackathon.",
    image: ku,
    link: "" // project/portfolio or event page (optional)
  }
];

export default awards;
