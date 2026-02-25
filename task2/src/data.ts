export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "React Basics",
    instructor: "John Doe",
    description: "Learn React fundamentals",
  },
  {
    id: 2,
    title: "TypeScript",
    instructor: "Jane Smith",
    description: "Strong typing in JavaScript",
  },
  {
    id: 3,
    title: "Web Design",
    instructor: "Alex Brown",
    description: "UI and UX principles",
  },
  {
    id: 4,
    title: "Algorithms",
    instructor: "Emily White",
    description: "Problem solving skills",
  },
];

export function getCourseById(
  id: number
): Course | undefined {
  return courses.find((c) => c.id === id);
}