import { useState, useEffect } from "react";

function CourseForm({ addCourse, editCourse, updateCourse }) {
  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    if (editCourse) {
      setTitle(editCourse.title);
      setInstructor(editCourse.instructor);
      setDuration(editCourse.duration);
    }
  }, [editCourse]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const course = { title, instructor, duration };

    if (editCourse) {
      updateCourse({ ...editCourse, ...course });
    } else {
      addCourse(course);
    }

    setTitle("");
    setInstructor("");
    setDuration("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-gray-300 rounded p-4 mb-6 max-w-md mx-auto flex flex-col gap-3"
    >
      <h2 className="text-lg font-semibold text-center">
        {editCourse ? "Update Course" : "Add Course"}
      </h2>

      <input
        type="text"
        placeholder="Course Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="border border-gray-300 rounded px-2 py-1"
      />

      <input
        type="text"
        placeholder="Instructor"
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
        required
        className="border border-gray-300 rounded px-2 py-1"
      />

      <input
        type="text"
        placeholder="Duration (e.g., 3 months)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        required
        className="border border-gray-300 rounded px-2 py-1"
      />

      <button
        type="submit"
        className={`${
          editCourse ? "bg-yellow-500" : "bg-blue-500"
        } text-white py-1 rounded`}
      >
        {editCourse ? "Update Course" : "Add Course"}
      </button>
    </form>
  );
}

export default CourseForm;
