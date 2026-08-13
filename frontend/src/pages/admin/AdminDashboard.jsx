import "../../styles/Dashboard.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import StatCard from "../../components/StatCard";

export default function AdminDashboard() {

    const [stats, setStats] = useState({
        students: 0,
        teachers: 0,
        subjects: 0,
        courses: 0,
    });

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const response =
                    await api.get("/admin/dashboard");

                setStats(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        loadDashboard();
    }, []);

    return (
        <Layout>

            <h1>Admin Dashboard</h1>

            <div className="stats-grid">

                <StatCard
                    title="Students"
                    value={stats.students}
                />

                <StatCard
                    title="Teachers"
                    value={stats.teachers}
                />

                <StatCard
                    title="Subjects"
                    value={stats.subjects}
                />

                <StatCard
                    title="Courses"
                    value={stats.courses}
                />

            </div>

        </Layout>
    );
}