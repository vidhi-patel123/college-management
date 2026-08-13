import "../../styles/Dashboard.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";

export default function TeacherProfile() {

    const [teacher, setTeacher] = useState(null);

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const response =
                    await api.get("/teachers/me");

                setTeacher(response.data);

            } catch (error) {
                console.error(error);
            }

        };

        loadProfile();

    }, []);

    if (!teacher) {
        return (
            <Layout>
                <p>Loading...</p>
            </Layout>
        );
    }

    return (
        <Layout>

            <h1>Teacher Profile</h1>

            <div className="profile-card">

                <p>
                    <strong>Name:</strong>{" "}
                    {teacher.name}
                </p>

                <p>
                    <strong>Email:</strong>{" "}
                    {teacher.email}
                </p>

                <p>
                    <strong>Department:</strong>{" "}
                    {teacher.department}
                </p>

                <p>
                    <strong>Employee ID:</strong>{" "}
                    {teacher.employee_id}
                </p>

            </div>

        </Layout>
    );
}