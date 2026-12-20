import React from 'react'
import StudentItem from './StudentItem'

const StudentList = ({ students, onEdit, onDelete }) => {
    return (
        <div>
            <h4>StudentList</h4>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.length > 0 ? (
                        students.map((student) => (
                            <StudentItem
                                key={student.id}
                                student={student}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No Students found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div >
    )
}

export default StudentList