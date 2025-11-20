import React from "react";
import { useForm } from "react-hook-form";

const CourseForm = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log("Course Data Submitted:", data);
    alert("Course details submitted successfully!");
    reset();
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2> Course Regestratio</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <label>Course ID:</label>
        <input type="text" {...register("courseId", { required: true })} />

        <label>Course Name:</label>
        <input type="text" {...register("courseName", { required: true })} />

        <label>Description:</label>
        <textarea {...register("description")} />

        <label>Course Duration:</label>
        <input type="text" {...register("duration")} />

        <label>Min Enrollment:</label>
        <input type="number" {...register("minEnrollment")} />

        <label>Max Enrollment:</label>
        <input type="number" {...register("maxEnrollment")} />

        <br /><br />
        <button type="submit">Create / Update</button>
      </form>
    </div>
  );
};

export default CourseForm;
