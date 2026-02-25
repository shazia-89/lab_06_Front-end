import {
    useParams,
    useLoaderData,
} from "react-router-dom";
import type { Course } from "./data";

export default function CourseDetail() {
    const { id } = useParams();

    const { Course } = useLoaderData() as {
        course: Course;
    };

    return (
        <div>
            <h2>{course.title}</h2>
            <p>Instructor: {course.instructor}</p>
            <p>{course.description}</p>
            <p>Course ID: {id}</p>
        </div>
    );
}