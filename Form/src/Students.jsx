import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function Students() {
    let [search, setsearch] = useState("")
    let [data, setdata] = useState(
        JSON.parse(localStorage.getItem("students")) || []
    )

    let [view, setview] = useState()
    let [edit, setedit] = useState()
    let navigate2 = useNavigate()

    let filtereddata = data.filter((item) => {
        return (
            item.fullname.toLowerCase().includes(search.toLowerCase()) ||
            item.email.toLowerCase().includes(search.toLowerCase()) ||
            item.mb.includes(search) ||
            item.dob.includes(search) ||
            item.course.toLowerCase().includes(search.toLowerCase()) ||
            item.address.toLowerCase().includes(search.toLowerCase())
        )
    })

    let deletestudent = (student) => {
        let newdata = data.filter((item) => {
            return item !== student
        })
        setdata(newdata)
        localStorage.setItem("students", JSON.stringify(newdata))
    }

    let viewstudent = (item) => {
        setview(item)
    }

    let editstudents = (item) => {
        localStorage.setItem("editstudent", JSON.stringify(item))
        navigate2("/")
    }


    return (
        <>
            <div className="table-container">
                <h1>Student Details</h1>
                <input type="text" placeholder="Search" onChange={(e) => setsearch(e.target.value)} />
                <button>Search</button>
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>S.No.</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>DOB</th>
                            <th>Course</th>
                            <th>Address</th>
                            <th>Action</th>

                        </tr>
                    </thead>
                    <tbody>
                        {filtereddata.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.fullname}</td>
                                <td>{item.email}</td>
                                <td>{item.mb}</td>
                                <td>{item.dob}</td>
                                <td>{item.course}</td>
                                <td>{item.address}</td>
                                <td className="action-buttons">
                                    <button className="view-btn" onClick={() => viewstudent(item)}>View</button>

                                    <button className="edit-btn" onClick={() => editstudents(item)}>Edit</button>

                                    <button className="delete-btn" onClick={() => deletestudent(item)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {view && (
                    <div>
                        <h2>student detail</h2>
                        <p> FullName:{view.fullname}</p>
                        <p> Email:{view.email}</p>
                        <p> MobileNumber:{view.mb}</p>
                        <p> DOB:{view.dob}</p>
                        <p> Course:{view.course}</p>
                        <p> Address:{view.address}</p>
                        <button onClick={() => setview()}>Close</button>

                    </div>
                )}
                <button onClick={() => navigate2("/")}>Back</button>
            </div>
        </>
    )
}
export { Students }