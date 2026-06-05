import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StudentForm from './StudentForm';
import StudentCard from './StudentCard';
import './StudentList.css';

const API_URL = 'http://localhost:8080/students';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editingStudent, setEditingStudent] = useState(null);
    const [showForm, setShowForm] = useState(false);

    // Fetch all students
    const fetchStudents = async () => {
        setLoading(true);
        try {
            const response = await axios.get(API_URL);
            setStudents(response.data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch students');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Create new student
    const createStudent = async (studentData) => {
        try {
            const response = await axios.post(API_URL, studentData);
            setStudents([...students, response.data]);
            setShowForm(false);
            setError(null);
        } catch (err) {
            setError('Failed to create student');
            console.error(err);
        }
    };

    // Update student
    const updateStudent = async (id, studentData) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, studentData);
            setStudents(students.map(student =>
                student.id === id ? response.data : student
            ));
            setEditingStudent(null);
            setShowForm(false);
            setError(null);
        } catch (err) {
            setError('Failed to update student');
            console.error(err);
        }
    };

    // Delete student
    const deleteStudent = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                setStudents(students.filter(student => student.id !== id));
                setError(null);
            } catch (err) {
                setError('Failed to delete student');
                console.error(err);
            }
        }
    };

    // Handle edit
    const handleEdit = (student) => {
        setEditingStudent(student);
        setShowForm(true);
    };

    // Handle form submit
    const handleFormSubmit = (studentData) => {
        if (editingStudent) {
            updateStudent(editingStudent.id, studentData);
        } else {
            createStudent(studentData);
        }
    };

    return (
        <div className="student-list-container">
            <h1>Student Management System</h1>

            <button
                className="add-student-btn"
                onClick={() => {
                    setEditingStudent(null);
                    setShowForm(true);
                }}
            >
                Add New Student
            </button>

            {error && <div className="error-message">{error}</div>}

            {showForm && (
                <StudentForm
                    student={editingStudent}
                    onSubmit={handleFormSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingStudent(null);
                    }}
                />
            )}

            {loading ? (
                <div className="loading">Loading...</div>
            ) : (
                <div className="students-grid">
                    {students.length === 0 ? (
                        <p className="no-students">No students found. Add your first student!</p>
                    ) : (
                        students.map(student => (
                            <StudentCard
                                key={student.id}
                                student={student}
                                onEdit={handleEdit}
                                onDelete={deleteStudent}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default StudentList;