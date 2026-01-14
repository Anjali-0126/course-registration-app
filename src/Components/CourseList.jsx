function CourseList({ courses, setEditCourse, deleteCourse }) {
  if (courses.length === 0) {
    return (
      <p className="text-center">
        No courses added yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border border-gray-300">
        <thead>
          <tr className="border-b">
            <th className="border px-2 py-1 text-left">Course Title</th>
            <th className="border px-2 py-1 text-left">Instructor</th>
            <th className="border px-2 py-1 text-left">Duration</th>
            <th className="border px-2 py-1 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td className="border px-2 py-1">{course.title}</td>
              <td className="border px-2 py-1">{course.instructor}</td>
              <td className="border px-2 py-1">{course.duration}</td>
              <td className="border px-2 py-1 text-center">
                <button
                  onClick={() => setEditCourse(course)}
                  className="bg-yellow-500 text-white px-2 py-1 mr-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteCourse(course.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CourseList;
