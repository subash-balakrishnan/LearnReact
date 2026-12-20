import React, { useState } from 'react'

const StudentForm = ({ onSubmit, selectedStudent, clearSelection }) => {
    console.log(onSubmit);
    console.log(selectedStudent);
    console.log(clearSelection);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [course, setCourse] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const student = {
            name, email, course
        };
        onSubmit(student);
        setName("");
        setEmail("");
        setCourse("");
    }

    return (
        <div>
            <h3>{selectedStudent ? "Update student" : "Add Student"}</h3>
            <form onSubmit={handleSubmit}>
                <input type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)} required />
                <br /><br />
                <input type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} required />
                <br /><br />
                <input type="text"
                    placeholder="Enter Course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)} required />
                <br /><br />
                {/* <button>Add student</button> */}
                <button>{selectedStudent ? "Update student" : "Add Student"}</button>
                {selectedStudent && (<button type='button' onClick={clearSelection}>Cancel</button>)}
            </form>
        </div>
    )
}

export default StudentForm