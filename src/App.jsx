import { useState, useEffect } from "react";
import CourseForm from "./Components/CourseForm";
import CourseList from "./Components/CourseList";

function App() {
  const [courses, setCourses] = useState([]);
  const [editCourse, setEditCourse] = useState(null);

  // Load courses from Local Storage
  useEffect(() => {
    const savedCourses = JSON.parse(localStorage.getItem("courses"));
    if (savedCourses) {
      setCourses(savedCourses);
    }
  }, []);

  // Save courses to Local Storage
  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  // Add course
  const addCourse = (course) => {
    setCourses([...courses, { ...course, id: Date.now() }]);
  };

  // Delete course
  const deleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  // Update course
  const updateCourse = (updatedCourse) => {
    setCourses(
      courses.map((course) =>
        course.id === updatedCourse.id ? updatedCourse : course
      )
    );
    setEditCourse(null);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold text-center mb-4">
        Course Registration System
      </h1>

      <CourseForm
        addCourse={addCourse}
        editCourse={editCourse}
        updateCourse={updateCourse}
      />

      <CourseList
        courses={courses}
        setEditCourse={setEditCourse}
        deleteCourse={deleteCourse}
      />
    </div>
  );
}

export default App;
