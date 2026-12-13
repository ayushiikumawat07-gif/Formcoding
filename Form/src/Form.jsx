import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function Form() {
  let navigate = useNavigate()
  let oldstudent = JSON.parse(localStorage.getItem("editstudent"))
  let [form, setform] = useState(oldstudent || {
    fullname: "",
    email: "",
    mb: "",
    dob: "",
    course: "",
    address: ""
  })
  let changes = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    })
  }
  let storage = () => {
    let oldData = JSON.parse(localStorage.getItem("students")) || [];
     if (oldstudent) {
      let updatedData = oldData.map((item) => {
        if (item.email === oldstudent.email) {
          return form;
        }
        return item;
      });

      localStorage.setItem("students", JSON.stringify(updatedData));
      localStorage.removeItem("editstudent");
    }
    else {
      oldData.push(form);
      localStorage.setItem("students", JSON.stringify(oldData));
    }
   navigate("/Students");
  }
  return (
    <>
      <div className="form-container">
        <form className="student-form">
          <h2>Student Registration Form</h2>
          <label>Full Name</label>
          <input type="text" name="fullname" placeholder="Enter your full name" onChange={changes} value={form.fullname}/>
          <label>Email</label>
          <input type="email" name="email" placeholder="Enter your email" onChange={changes}  value={form.email}/>
          <label>Mobile Number</label>
          <input type="tel" name="mb" placeholder="Enter mobile number" onChange={changes} value={form.mb} />
          <label>Date of Birth</label>
          <input name="dob" type="date" onChange={changes}  value={form.dob}/>
          <label>Course</label>
          <input type="text" name="course" placeholder="Enter your course" onChange={changes}  value={form.course}/>
          <label>Address</label>
          <textarea name="address" placeholder="Enter your address" onChange={changes} value={form.address}></textarea>
          <button type="button" onClick={storage}>Click Me</button>
        </form>
      </div>
    </>
  )
}
export { Form }