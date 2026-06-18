import { Subject } from "@/types";

export const API_URL = "https://api.fake-rest.refine.dev";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS-101",
    name: "Introduction to Computer Science",
    department: "Computer Science & Engineering",
    description:
      "An introduction to the fundamental concepts of computer science and programming. Topics include algorithms, data structures, problem-solving, and basic Python syntax.",
    createdAt: "2026-01-15T09:00:00Z",
  },
  {
    id: 2,
    code: "MATH-210",
    name: "Linear Algebra",
    department: "Mathematics",
    description:
      "Systems of linear equations, matrices, determinants, vector spaces, linear transformations, eigenvalues, and eigenvectors with applications to data science and graphics.",
    createdAt: "2026-01-15T10:30:00Z",
  },
  {
    id: 3,
    code: "LIT-302",
    name: "Shakespeare and Contemporary Culture",
    department: "English & Literature",
    description:
      "An analytical study of Shakespeare's major plays, exploring their historical contexts and how they continue to shape modern media, theater, and storytelling.",
    createdAt: "2026-01-16T14:15:00Z",
  },
  {
    id: 4,
    code: "BIO-105",
    name: "General Biology I",
    department: "Biological Sciences",
    description:
      "A foundational course covering cellular structure, metabolic pathways, genetics, and molecular biology. Includes a weekly laboratory component.",
    createdAt: "2026-01-18T08:45:00Z",
  },
  {
    id: 5,
    code: "ECON-401",
    name: "Advanced Microeconomic Theory",
    department: "Economics",
    description:
      "Rigorous analysis of consumer behavior, firm production decisions, market structures, game theory, and general equilibrium models using mathematical optimization.",
    createdAt: "2026-01-20T11:20:00Z",
  },
  {
    id: 6,
    code: "PSY-250",
    name: "Cognitive Psychology",
    department: "Psychology",
    description:
      "Examination of human mental processes, including perception, attention, memory, language, problem-solving, and decision-making from a theoretical and experimental perspective.",
    createdAt: "2026-01-22T16:05:00Z",
  },
  {
    id: 7,
    code: "CHEM-312",
    name: "Organic Chemistry II",
    department: "Chemistry",
    description:
      "A continuation of the study of carbon compounds, focusing on the synthesis, reaction mechanisms, and spectroscopic identification of functional groups like carbonyls and aromatics.",
    createdAt: "2026-01-25T13:10:00Z",
  },
];
