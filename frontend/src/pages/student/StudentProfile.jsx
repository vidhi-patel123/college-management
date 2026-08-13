import "../../styles/Dashboard.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";

export default function StudentProfile() {

    const [student, setStudent] = useState(null);

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const response =
                    await api.get("/students/me");

                setStudent(response.data);

            } catch (error) {
                console.error(error);
            }

        };

        loadProfile();

    }, []);

    if (!student) {
        return (
            <Layout>
                <p>Loading...</p>
            </Layout>
        );
    }

    return (
        <Layout>

            <h1>My Profile</h1>

            <div className="profile-card">

                <p>
                    <strong>Name:</strong>{" "}
                    {student.name}
                </p>

                <p>
                    <strong>Roll Number:</strong>{" "}
                    {student.roll_number}
                </p>

                <p>
                    <strong>Course:</strong>{" "}
                    {student.course}
                </p>

                <p>
                    <strong>Semester:</strong>{" "}
                    {student.semester}
                </p>

                <p>
                    <strong>Email:</strong>{" "}
                    {student.email}
                </p>

            </div>

        </Layout>
    );
}