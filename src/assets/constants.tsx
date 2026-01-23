import type { Course } from "../types/learning";

export const HUSTLE_COURSES: Course[] = [
  {
    id: "hh-s01",
    title: "Financial Survival Framework",
    description: "Learn to manage micro-budgets and build your first 3-month stability buffer.",
    thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=800",
    instructor: "Admin",
    level: "Survival",
    price: 5000,
    amberRating: 2,
    impactScore: 5,
    tags: ["Finance", "Stability"],
    modules: [],
    milestones: [{ id: "m1", label: "Build 3-month Buffer", achievementType: "Financial" }]
  },
  {
    id: "hh-g02",
    title: "High-Ticket Service Hustle",
    description: "Master the art of selling your skills to global clients for sustainable growth.",
    thumbnail: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=800",
    instructor: "Admin",
    level: "Growth",
    price: 5000,
    amberRating: 4,
    impactScore: 4,
    tags: ["Sales", "Growth"],
    modules: [],
    milestones: [{ id: "m2", label: "First High-Ticket Client", achievementType: "Skill" }]
  }
];