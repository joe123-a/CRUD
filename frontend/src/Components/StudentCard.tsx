import React from 'react';
import './StudentCard.css';

const StudentCard = ({ student, onEdit, onDelete }) => {
    return (
        <div className="student-card">
            <div className="student-header">
                <h3>{student.name}</h3>
                <div className="student-actions">
                    <button
                        className="edit-btn"
                        onClick={() => onEdit(student)}
                    >
                        Edit
                    </button>
                    <button
                        className="delete-btn"
                        onClick={() => onDelete(student.id)}
                    >
                        Delete
                    </button>
                </div>
            </div>

            <div className="student-info">
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>Course:</strong> {student.course}</p>
                <p><strong>Age:</strong> {student.age}</p>
            </div>
        </div>
    );
};

export default StudentCard;