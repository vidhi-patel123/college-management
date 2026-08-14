import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import "./ManageStudents.css";

export default function ManageStudents() {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState("All Courses");
    const [semesterFilter, setSemesterFilter] = useState("All Semesters");

    const [actionLoading, setActionLoading] = useState(null);

    // ==========================================
    // LOAD STUDENTS
    // ==========================================

    const loadStudents = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/students/");

            console.log("Students API:", response.data);

            setStudents(response.data);

        } catch (err) {

            console.error("Student loading error:", err);

            if (err.response?.data?.message) {
                setError(err.response.data.message);
            } else {
                setError("Unable to load students.");
            }

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        loadStudents();
    }, []);


    // ==========================================
    // COURSES
    // ==========================================

    const courses = useMemo(() => {

        const uniqueCourses = [
            ...new Set(
                students
                    .map(student => student.course)
                    .filter(Boolean)
            )
        ];

        return uniqueCourses;

    }, [students]);


    // ==========================================
    // FILTER STUDENTS
    // ==========================================

    const filteredStudents = useMemo(() => {

        return students.filter(student => {

            const username =
                student.user?.username?.toLowerCase() || "";

            const email =
                student.user?.email?.toLowerCase() || "";

            const rollNumber =
                student.roll_number?.toLowerCase() || "";

            const course =
                student.course || "";

            const semester =
                String(student.semester || "");


            const searchMatch =
                username.includes(search.toLowerCase()) ||
                email.includes(search.toLowerCase()) ||
                rollNumber.includes(search.toLowerCase());


            const courseMatch =
                courseFilter === "All Courses" ||
                course === courseFilter;


            const semesterMatch =
                semesterFilter === "All Semesters" ||
                semester === semesterFilter;


            return (
                searchMatch &&
                courseMatch &&
                semesterMatch
            );

        });

    }, [
        students,
        search,
        courseFilter,
        semesterFilter
    ]);


    // ==========================================
    // ACTIVATE / DEACTIVATE
    // ==========================================

    const handleToggleActive = async (student) => {

        const userId = student.user?.id;

        if (!userId) {
            alert("Student user ID not found.");
            return;
        }

        const currentStatus =
            student.user?.is_active === true;

        const newStatus = !currentStatus;


        const actionText =
            newStatus ? "activate" : "deactivate";


        const confirmed = window.confirm(
            `Are you sure you want to ${actionText} ${student.user?.username}?`
        );

        if (!confirmed) {
            return;
        }


        try {

            setActionLoading(userId);

            /*
             * PATCH /api/v1/users/<user_id>
             *
             * Example:
             * {
             *     "is_active": false
             * }
             */

            await api.patch(
                `/users/${userId}`,
                {
                    is_active: newStatus
                }
            );


            // Update React state immediately
            setStudents(previousStudents =>
                previousStudents.map(item => {

                    if (item.user?.id === userId) {

                        return {
                            ...item,
                            user: {
                                ...item.user,
                                is_active: newStatus
                            }
                        };

                    }

                    return item;

                })
            );


        } catch (err) {

            console.error(
                "Activate/deactivate error:",
                err
            );

            if (err.response?.data?.message) {

                alert(
                    err.response.data.message
                );

            } else {

                alert(
                    `Unable to ${actionText} student.`
                );

            }

        } finally {

            setActionLoading(null);

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="manage-students-page">

                <div className="students-loading">

                    <div className="loading-spinner"></div>

                    <p>
                        Loading students...
                    </p>

                </div>

            </div>
        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="manage-students-page">

            <div className="manage-students-content">


                {/* ================= HEADER ================= */}

                <div className="students-page-header">

                    <div>

                        <div className="page-title-row">

                            <div className="title-icon">
                                🎓
                            </div>

                            <div>

                                <h1>
                                    Manage Students
                                </h1>

                                <p>
                                    View and manage all registered students
                                </p>

                            </div>

                        </div>

                    </div>


                    <div className="student-count">

                        <span>
                            Total Students
                        </span>

                        <strong>
                            {students.length}
                        </strong>

                    </div>

                </div>


                {/* ================= ERROR ================= */}

                {error && (

                    <div className="students-error">

                        ⚠️ {error}

                    </div>

                )}


                {/* ================= FILTERS ================= */}

                <div className="students-filter-section">

                    <div className="students-search-box">

                        <span className="search-icon">
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search by username, email or roll number..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    <div className="students-filter">

                        <select
                            className="students-filter-select"
                            value={courseFilter}
                            onChange={(e) =>
                                setCourseFilter(e.target.value)
                            }
                        >

                            <option>
                                All Courses
                            </option>

                            {courses.map(course => (

                                <option
                                    key={course}
                                    value={course}
                                >
                                    {course}
                                </option>

                            ))}

                        </select>

                    </div>


                    <div className="students-filter">

                        <select
                            className="students-filter-select"
                            value={semesterFilter}
                            onChange={(e) =>
                                setSemesterFilter(e.target.value)
                            }
                        >

                            <option>
                                All Semesters
                            </option>

                            {[1, 2, 3, 4, 5, 6, 7, 8].map(
                                semester => (

                                    <option
                                        key={semester}
                                        value={semester}
                                    >
                                        Semester {semester}
                                    </option>

                                )
                            )}

                        </select>

                    </div>

                </div>


                {/* ================= TABLE ================= */}

                <div className="students-table-container">

                    <table className="students-table">

                        <thead>

                            <tr>

                                <th>
                                    ID
                                </th>

                                <th>
                                    Student
                                </th>

                                <th>
                                    Email
                                </th>

                                <th>
                                    Roll Number
                                </th>

                                <th>
                                    Course
                                </th>

                                <th>
                                    Semester
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredStudents.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="students-empty"
                                    >

                                        <div className="empty-icon">
                                            🎓
                                        </div>

                                        <strong>
                                            No students found
                                        </strong>

                                        <p>
                                            Try changing your search
                                            or filters.
                                        </p>

                                    </td>

                                </tr>

                            ) : (

                                filteredStudents.map(student => {

                                    const user =
                                        student.user || {};

                                    const isActive =
                                        user.is_active === true;

                                    const isLoading =
                                        actionLoading === user.id;


                                    return (

                                        <tr
                                            key={student.id}
                                            className={
                                                !isActive
                                                    ? "student-inactive-row"
                                                    : ""
                                            }
                                        >

                                            {/* ID */}

                                            <td>
                                                <strong>
                                                    #{student.id}
                                                </strong>
                                            </td>


                                            {/* USERNAME */}

                                            <td>

                                                <div className="student-info">

                                                    <div className="student-avatar">

                                                        {(
                                                            user.username ||
                                                            "S"
                                                        )
                                                            .charAt(0)
                                                            .toUpperCase()}

                                                    </div>

                                                    <div>

                                                        <strong>
                                                            {
                                                                user.username ||
                                                                "N/A"
                                                            }
                                                        </strong>

                                                        <span>
                                                            Student
                                                        </span>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* EMAIL */}

                                            <td>

                                                <span className="student-email">

                                                    {
                                                        user.email ||
                                                        "N/A"
                                                    }

                                                </span>

                                            </td>


                                            {/* ROLL NUMBER */}

                                            <td>

                                                <span className="roll-badge">

                                                    {
                                                        student.roll_number ||
                                                        "N/A"
                                                    }

                                                </span>

                                            </td>


                                            {/* COURSE */}

                                            <td>

                                                <span className="course-name">

                                                    {
                                                        student.course ||
                                                        "N/A"
                                                    }

                                                </span>

                                            </td>


                                            {/* SEMESTER */}

                                            <td>

                                                <span className="semester-badge">

                                                    Semester{" "}

                                                    {
                                                        student.semester ||
                                                        "-"
                                                    }

                                                </span>

                                            </td>


                                            {/* STATUS */}

                                            <td>

                                                {isActive ? (

                                                    <span className="student-status active">

                                                        <span className="status-dot"></span>

                                                        Active

                                                    </span>

                                                ) : (

                                                    <span className="student-status inactive">

                                                        <span className="status-dot"></span>

                                                        Deactivated

                                                    </span>

                                                )}

                                            </td>


                                            {/* ACTION */}

                                            <td>

                                                <button
                                                    type="button"
                                                    className={
                                                        isActive
                                                            ? "student-action-button deactivate-button"
                                                            : "student-action-button activate-button"
                                                    }
                                                    disabled={isLoading}
                                                    onClick={() =>
                                                        handleToggleActive(
                                                            student
                                                        )
                                                    }
                                                >

                                                    {isLoading ? (

                                                        <>
                                                            <span className="button-spinner"></span>
                                                            Updating...
                                                        </>

                                                    ) : isActive ? (

                                                        <>
                                                            ⏸ Deactivate
                                                        </>

                                                    ) : (

                                                        <>
                                                            ▶ Activate
                                                        </>

                                                    )}

                                                </button>

                                            </td>

                                        </tr>

                                    );

                                })

                            )}

                        </tbody>

                    </table>

                </div>


                {/* ================= FOOTER ================= */}

                <div className="students-footer">

                    Showing{" "}

                    <strong>
                        {filteredStudents.length}
                    </strong>{" "}

                    of{" "}

                    <strong>
                        {students.length}
                    </strong>{" "}

                    students

                </div>

            </div>

        </div>

    );
}