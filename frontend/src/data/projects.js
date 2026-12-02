import { Globe, ShoppingCart, Activity, Calculator, ListTodo } from "lucide-react";

export const projects = [
  {
    id: 1,
    title: "Zidio Development",
    category: "Company Website",
    description:
      "Developed the frontend of a company website with a focus on responsive layouts, clean design, and a user-friendly browsing experience.",
    icon: Globe,
    featured: true,
    technologies: [],
    liveLink: "",
    githubLink: "",
    image: "",
  },
  {
    id: 2,
    title: "Amazon Clone",
    category: "E-commerce Website",
    description:
      "Built an Amazon-inspired frontend to practice e-commerce layouts, product presentation, and website design.",
    icon: ShoppingCart,
    featured: false,
    technologies: [],
    liveLink: "",
    githubLink: "",
    image: "",
  },
  {
    id: 3,
    title: "BMI Calculator",
    category: "Utility Application",
    description:
      "A simple application that calculates Body Mass Index using height and weight, with an easy-to-use interface.",
    icon: Activity,
    featured: false,
    technologies: ["React", "Tailwind CSS", "Vite"],
    liveLink: "",
    githubLink: "",
    image: "",
  },
  {
    id: 4,
    title: "Calculator",
    category: "Utility Application",
    description:
      "A calculator built to practice programming logic, user input handling, and basic arithmetic operations.",
    icon: Calculator,
    featured: false,
    technologies: [],
    liveLink: "",
    githubLink: "",
    image: "",
  },
  {
    id: 5,
    title: "To-Do App",
    category: "Productivity Application",
    description:
      "A task management application designed to make organizing everyday tasks simple and convenient.",
    icon: ListTodo,
    featured: false,
    technologies: [],
    liveLink: "",
    githubLink: "",
    image: "",
  },
];
