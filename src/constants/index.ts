export const DEPARTMENTS = ["Cs", "Math", "Med", "Arts"];
export const DEPARTMENTS_OPTIONS = DEPARTMENTS.map((department) => ({
  value: department,
  label: department,
}));

import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS-101",
    name: "Introduction to Computer Science",
    department: "Cs",
    description:
      "An introduction to the fundamental concepts of computer science and programming. Topics include algorithms, data structures, problem-solving, and basic Python syntax.",
    createdAt: "2026-01-15T09:00:00Z",
  },
  {
    id: 2,
    code: "MATH-210",
    name: "Linear Algebra",
    department: "Math",
    description:
      "Systems of linear equations, matrices, determinants, vector spaces, linear transformations, eigenvalues, and eigenvectors with applications to data science and graphics.",
    createdAt: "2026-01-15T10:30:00Z",
  },
  {
    id: 3,
    code: "LIT-302",
    name: "Shakespeare and Contemporary Culture",
    department: "Arts",
    description:
      "An analytical study of Shakespeare's major plays, exploring their historical contexts and how they continue to shape modern media, theater, and storytelling.",
    createdAt: "2026-01-16T14:15:00Z",
  },
  {
    id: 4,
    code: "MED-105",
    name: "Anatomy and Physiology I",
    department: "Med",
    description:
      "A foundational course covering cellular structure, metabolic pathways, and the macroscopic structure and function of the human musculoskeletal and nervous systems.",
    createdAt: "2026-01-18T08:45:00Z",
  },
  {
    id: 5,
    code: "CS-401",
    name: "Advanced Artificial Intelligence",
    department: "Cs",
    description:
      "Rigorous analysis of machine learning models, neural networks, computer vision, and natural language processing architectures using mathematical optimization.",
    createdAt: "2026-01-20T11:20:00Z",
  },
  {
    id: 6,
    code: "MATH-250",
    name: "Probability and Statistics",
    department: "Math",
    description:
      "Examination of human statistical analysis, including probability theory, random variables, hypothesis testing, confidence intervals, and regression analysis.",
    createdAt: "2026-01-22T16:05:00Z",
  },
  {
    id: 7,
    code: "ARTS-112",
    name: "Introduction to Digital Design",
    department: "Arts",
    description:
      "A continuation of the study of visual design principles, focusing on color theory, typography, and practical layout creation using industry-standard digital tools.",
    createdAt: "2026-01-25T13:10:00Z",
  },
];
