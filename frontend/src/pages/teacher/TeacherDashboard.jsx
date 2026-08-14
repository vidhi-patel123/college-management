import "./TeacherDashboard.css";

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

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        const loadDashboard = async () => {

            try {

                setLoading(true);
                setError("");

                console.log(
                    "Loading teacher dashboard..."
                );

                const response = await api.get(
                    "/teachers/dashboard"
                );

                console.log(
                    "Teacher dashboard response:",
                    response.data
                );

                setDashboard({
                    subjects:
                        response.data?.subjects ?? 0,

                    students:
                        response.data?.students ?? 0,

                    assignments:
                        response.data?.assignments ?? 0,

                    notices:
                        response.data?.notices ?? 0,
                });

            } catch (error) {

                console.error(
                    "Teacher dashboard error:",
                    error
                );

                console.error(
                    "Status:",
                    error.response?.status
                );

                console.error(
                    "Response:",
                    error.response?.data
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to load dashboard data."
                );

            } finally {

                setLoading(false);

            }

        };


        loadDashboard();

    }, []);


    return (

        <Layout>

            <div className="teacher-dashboard">

                {/* HEADER */}

                <div className="teacher-dashboard-header">

                    <div className="teacher-header-content">

                        <span className="teacher-badge">
                            <span className="teacher-badge-dot"></span>
                            Teacher Portal
                        </span>

                        <h1>
                            Welcome back, Teacher 👋
                        </h1>

                        <p>
                            Manage your subjects, students,
                            assignments and important notices
                            from one place.
                        </p>

                    </div>

                    <div className="teacher-header-icon">
                        👨‍🏫
                    </div>

                </div>


                {/* ERROR */}

                {error && (

                    <div className="dashboard-error">

                        <div className="dashboard-error-icon">
                            ⚠️
                        </div>

                        <div>

                            <strong>
                                Something went wrong
                            </strong>

                            <p>
                                {error}
                            </p>

                        </div>

                    </div>

                )}


                {/* LOADING */}

                {loading ? (

                    <div className="dashboard-loading">

                        <div className="dashboard-spinner"></div>

                        <p>
                            Loading dashboard...
                        </p>

                    </div>

                ) : (

                    <>

                        {/* SECTION TITLE */}

                        <div className="dashboard-section-title">

                            <h2>
                                Overview
                            </h2>

                            <p>
                                Your teaching activity at a glance.
                            </p>

                        </div>


                        {/* STAT CARDS */}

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

                    </>

                )}

            </div>

        </Layout>

    );
}