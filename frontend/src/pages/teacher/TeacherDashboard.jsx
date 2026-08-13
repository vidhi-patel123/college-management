import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import StatCard from "../../components/StatCard";

export default function TeacherDashboard() {

    const [dashboard, setDashboard] = useState({
        subjects: 0,
        students: 0,
        assignments: 0,
        notices: 0,
    });

    useEffect(() => {

        const loadDashboard = async () => {

            try {

                const response =
                    await api.get("/teachers/dashboard");

                setDashboard(response.data);

            } catch (error) {
                console.error(error);
            }

        };

        loadDashboard();

    }, []);

    return (
        <Layout>

            <h1>Teacher Dashboard</h1>

            <div className="stats-grid">

                <StatCard
                    title="My Subjects"
                    value={dashboard.subjects}
                />

                <StatCard
                    title="Students"
                    value={dashboard.students}
                />

                <StatCard
                    title="Assignments"
                    value={dashboard.assignments}
                />

                <StatCard
                    title="Notifications"
                    value={dashboard.notices}
                />

            </div>

        </Layout>
    );
}