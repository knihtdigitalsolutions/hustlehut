import React from 'react';
import { motion } from 'framer-motion';
import CourseCard from '../components/ui/CourseCard';
import CourseFilter from '../components/ui/CourseFilter';
import type { Course } from '../types/learning';

const HUSTLE_COURSES: Course[] = [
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

const LearningPortal: React.FC = () => {
  return (
    <div className="py-32 px-6 max-w-7xl mx-auto relative z-10">
      <header className="mb-12">
        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
          LEARNING <span className="text-amber-500">PORTAL</span>
        </h1>
        <p className="text-neutral-500 max-w-2xl font-medium">
          Premium hustle intelligence. All foundational courses are priced at a flat 
          <span className="text-amber-500 font-bold"> 5,000</span> to ensure everyone has a seat at the table.
        </p>
      </header>

      <CourseFilter />

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {HUSTLE_COURSES.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </motion.div>
    </div>
  );
};

export default LearningPortal;