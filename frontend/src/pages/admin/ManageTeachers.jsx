import "./ManageTeachers.css";

import { useEffect, useMemo, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";

export default function ManageTeachers() {

    /* =====================================================
       STATE
    ===================================================== */

    const [teachers, setTeachers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    // Add Teacher Modal
    const [showAddModal, setShowAddModal] = useState(false);

    const [submitting, setSubmitting] = useState(false);

    // Activate / Deactivate loading
    const [statusLoading, setStatusLoading] = useState(null);

    // Form validation errors from backend
    const [fieldErrors, setFieldErrors] = useState({});

    // Add Teacher form
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        employee_id: "",
        department: ""
    });


    /* =====================================================
       LOAD TEACHERS
    ===================================================== */

    const loadTeachers = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/teachers/");

            const data = Array.isArray(response.data)
                ? response.data
                : response.data?.data || [];

            setTeachers(data);

        } catch (error) {

            console.error(
                "Failed to load teachers:",
                error
            );

            setError(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Unable to load teachers."
            );

        } finally {

            setLoading(false);

        }
    };


    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    useEffect(() => {

        loadTeachers();

    }, []);


    /* =====================================================
       SEARCH
    ===================================================== */

    const filteredTeachers = useMemo(() => {

        const searchText = search
            .trim()
            .toLowerCase();

        if (!searchText) {
            return teachers;
        }

        return teachers.filter((teacher) => {

            const username =
                teacher.username ||
                teacher.user?.username ||
                "";

            const email =
                teacher.email ||
                teacher.user?.email ||
                "";

            const department =
                teacher.department ||
                "";

            return (
                username
                    .toLowerCase()
                    .includes(searchText) ||

                email
                    .toLowerCase()
                    .includes(searchText) ||

                department
                    .toLowerCase()
                    .includes(searchText)
            );

        });

    }, [teachers, search]);


    /* =====================================================
       HELPERS
    ===================================================== */

    const getUser = (teacher) => {

        return teacher.user || teacher;

    };


    const getUserId = (teacher) => {

        const user = getUser(teacher);

        return (
            user?.id ||
            teacher.user_id ||
            teacher.id
        );

    };


    const getUsername = (teacher) => {

        return (
            teacher.username ||
            teacher.user?.username ||
            "Unknown"
        );

    };


    const getEmail = (teacher) => {

        return (
            teacher.email ||
            teacher.user?.email ||
            "No email"
        );

    };


    const getDepartment = (teacher) => {

        return (
            teacher.department ||
            "Not assigned"
        );

    };


    const getIsActive = (teacher) => {

        const user = getUser(teacher);

        return (
            user?.is_active ??
            teacher.is_active ??
            true
        );

    };


    const getInitial = (teacher) => {

        const username = getUsername(teacher);

        return username
            .charAt(0)
            .toUpperCase();

    };


    /* =====================================================
       FORM CHANGE
    ===================================================== */

    const handleFormChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        // Remove validation error when user edits field
        setFieldErrors((previous) => {

            const updated = {
                ...previous
            };

            delete updated[name];

            return updated;

        });

    };


    /* =====================================================
       OPEN ADD TEACHER MODAL
    ===================================================== */

    const openAddModal = () => {

        setError("");

        setFieldErrors({});

        setFormData({
            username: "",
            email: "",
            password: "",
            employee_id: "",
            department: ""
        });

        setShowAddModal(true);

    };


    /* =====================================================
       CLOSE ADD TEACHER MODAL
    ===================================================== */

    const closeModal = () => {

        if (submitting) {
            return;
        }

        setShowAddModal(false);

        setFieldErrors({});

        setFormData({
            username: "",
            email: "",
            password: "",
            employee_id: "",
            department: ""
        });

    };


    /* =====================================================
       ADD TEACHER
    ===================================================== */

    const handleAddTeacher = async (event) => {

        event.preventDefault();

        // Remove old errors
        setFieldErrors({});

        setError("");


        /* ---------------------------------------------
           FRONTEND VALIDATION
        --------------------------------------------- */

        if (!formData.username.trim()) {

            setFieldErrors({
                username: [
                    "Username is required."
                ]
            });

            return;
        }


        if (!formData.email.trim()) {

            setFieldErrors({
                email: [
                    "Email is required."
                ]
            });

            return;
        }


        if (formData.password.length < 6) {

            setFieldErrors({
                password: [
                    "Password must be at least 6 characters."
                ]
            });

            return;
        }


        if (!formData.employee_id.trim()) {

            setFieldErrors({
                employee_id: [
                    "Employee ID is required."
                ]
            });

            return;
        }


        if (!formData.department.trim()) {

            setFieldErrors({
                department: [
                    "Department is required."
                ]
            });

            return;
        }


        /* ---------------------------------------------
           API REQUEST
        --------------------------------------------- */

        try {

            setSubmitting(true);

            console.log(
                "Creating teacher:",
                {
                    ...formData,
                    password: "********"
                }
            );


            const response = await api.post(
                "/teachers/",
                {
                    username: formData.username.trim(),

                    email: formData.email.trim(),

                    password: formData.password,

                    employee_id:
                        formData.employee_id.trim(),

                    department:
                        formData.department.trim()
                }
            );


            console.log(
                "Teacher created:",
                response.data
            );


            /* -----------------------------------------
               SUCCESS
            ----------------------------------------- */

            setShowAddModal(false);

            setFieldErrors({});

            setFormData({
                username: "",
                email: "",
                password: "",
                employee_id: "",
                department: ""
            });

            // Reload teachers
            await loadTeachers();


        } catch (error) {

            console.error(
                "Add teacher error:",
                error
            );


            /* -----------------------------------------
               VALIDATION ERROR - 422
            ----------------------------------------- */

            if (error.response?.status === 422) {

                const backendErrors =
                    error.response?.data?.errors?.json ||
                    {};

                console.log(
                    "Validation errors:",
                    backendErrors
                );

                /*
                 * IMPORTANT:
                 *
                 * Keep popup open.
                 *
                 * Show errors inside fields.
                 *
                 * Do NOT set the main `error`
                 * notification here.
                 */

                setFieldErrors(
                    backendErrors
                );

                return;
            }


            /* -----------------------------------------
               DUPLICATE / CONFLICT - 409
            ----------------------------------------- */

            if (error.response?.status === 409) {

                const message =
                    error.response?.data?.message ||
                    "Teacher already exists.";

                setError(message);

                return;
            }


            /* -----------------------------------------
               UNAUTHORIZED - 401
            ----------------------------------------- */

            if (error.response?.status === 401) {

                setError(
                    "Your session has expired. Please login again."
                );

                return;
            }


            /* -----------------------------------------
               FORBIDDEN - 403
            ----------------------------------------- */

            if (error.response?.status === 403) {

                setError(
                    error.response?.data?.message ||
                    "You do not have permission to add a teacher."
                );

                return;
            }


            /* -----------------------------------------
               OTHER SERVER ERRORS
            ----------------------------------------- */

            setError(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Unable to add teacher."
            );

        } finally {

            setSubmitting(false);

        }

    };


    /* =====================================================
       ACTIVATE / DEACTIVATE TEACHER
    ===================================================== */

    const handleToggleStatus = async (teacher) => {

        const userId = getUserId(teacher);

        const currentStatus =
            getIsActive(teacher);


        if (!userId) {

            setError(
                "Teacher user ID was not found."
            );

            return;
        }


        try {

            setStatusLoading(userId);

            setError("");


            const response = await api.patch(
                `/users/${userId}/status`,
                {
                    is_active:
                        !currentStatus
                }
            );


            const updatedUser =
                response.data?.user ||
                response.data;


            /* -----------------------------------------
               UPDATE TABLE WITHOUT REFRESH
            ----------------------------------------- */

            setTeachers(
                (previousTeachers) => {

                    return previousTeachers.map(
                        (item) => {

                            const itemUserId =
                                getUserId(item);


                            if (
                                itemUserId !== userId
                            ) {

                                return item;

                            }


                            /* -------------------------
                               NESTED USER
                            ------------------------- */

                            if (item.user) {

                                return {

                                    ...item,

                                    user: {

                                        ...item.user,

                                        is_active:
                                            updatedUser?.is_active ??
                                            !currentStatus

                                    }

                                };

                            }


                            /* -------------------------
                               FLAT TEACHER
                            ------------------------- */

                            return {

                                ...item,

                                is_active:
                                    updatedUser?.is_active ??
                                    !currentStatus

                            };

                        }
                    );

                }
            );


        } catch (error) {

            console.error(
                "Failed to change teacher status:",
                error
            );


            setError(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Unable to change teacher status."
            );

        } finally {

            setStatusLoading(null);

        }

    };


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <Layout>

            <div className="teachers-page">


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="teachers-header">

                    <div className="teachers-title-row">

                        <div className="teachers-title-icon">
                            👨‍🏫
                        </div>

                        <div>

                            <h1>
                                Manage Teachers
                            </h1>

                            <p>
                                Add, manage and control
                                teacher accounts.
                            </p>

                        </div>

                    </div>


                    <div className="teacher-header-actions">

                        <div className="teacher-total">

                            <span>
                                Total Teachers
                            </span>

                            <strong>
                                {teachers.length}
                            </strong>

                        </div>


                        <button
                            type="button"
                            className="add-teacher-btn"
                            onClick={openAddModal}
                        >
                            + Add Teacher
                        </button>

                    </div>

                </div>


                {/* =================================================
                    SEARCH TOOLBAR
                ================================================= */}

                <div className="teachers-toolbar">

                    <div className="teacher-search">

                        <span className="search-icon">
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search teacher, email or department..."
                            value={search}
                            onChange={(event) =>
                                setSearch(
                                    event.target.value
                                )
                            }
                        />


                        {search && (

                            <button
                                type="button"
                                className="clear-search"
                                onClick={() =>
                                    setSearch("")
                                }
                            >
                                ×
                            </button>

                        )}

                    </div>


                    <div className="teacher-count">

                        Showing{" "}

                        <strong>
                            {filteredTeachers.length}
                        </strong>

                        {" "}of{" "}

                        <strong>
                            {teachers.length}
                        </strong>

                    </div>

                </div>


                {/* =================================================
                    GENERAL ERROR
                ================================================= */}

                {error && (

                    <div className="teachers-error">

                        <span className="error-icon">
                            ⚠️
                        </span>

                        <div>

                            <strong>
                                Something went wrong
                            </strong>

                            <p>
                                {error}
                            </p>

                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                setError("")
                            }
                        >
                            ×
                        </button>

                    </div>

                )}


                {/* =================================================
                    LOADING
                ================================================= */}

                {loading && (

                    <div className="teachers-card">

                        <div className="teachers-loading">

                            <div className="loading-spinner"></div>

                            <p>
                                Loading teachers...
                            </p>

                        </div>

                    </div>

                )}


                {/* =================================================
                    TABLE
                ================================================= */}

                {!loading && (

                    <div className="teachers-card">

                        {filteredTeachers.length > 0 ? (

                            <div className="teachers-table-wrapper">

                                <table className="teachers-table">

                                    <thead>

                                        <tr>

                                            <th>
                                                Teacher
                                            </th>

                                            <th>
                                                Email
                                            </th>

                                            <th>
                                                Department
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

                                        {filteredTeachers.map(
                                            (teacher, index) => {

                                                const username =
                                                    getUsername(
                                                        teacher
                                                    );

                                                const email =
                                                    getEmail(
                                                        teacher
                                                    );

                                                const department =
                                                    getDepartment(
                                                        teacher
                                                    );

                                                const isActive =
                                                    getIsActive(
                                                        teacher
                                                    );

                                                const userId =
                                                    getUserId(
                                                        teacher
                                                    );

                                                const changing =
                                                    statusLoading ===
                                                    userId;


                                                return (

                                                    <tr
                                                        key={
                                                            teacher.id ||
                                                            userId ||
                                                            index
                                                        }
                                                    >


                                                        {/* TEACHER */}

                                                        <td>

                                                            <div className="teacher-profile">

                                                                <div className="teacher-avatar">

                                                                    {getInitial(
                                                                        teacher
                                                                    )}

                                                                </div>


                                                                <div className="teacher-name">

                                                                    <strong>
                                                                        {username}
                                                                    </strong>

                                                                    <span>
                                                                        Teacher
                                                                    </span>

                                                                </div>

                                                            </div>

                                                        </td>


                                                        {/* EMAIL */}

                                                        <td>

                                                            <span className="teacher-email">

                                                                {email}

                                                            </span>

                                                        </td>


                                                        {/* DEPARTMENT */}

                                                        <td>

                                                            <span className="department-badge">

                                                                {department}

                                                            </span>

                                                        </td>


                                                        {/* STATUS */}

                                                        <td>

                                                            {isActive ? (

                                                                <span className="status-badge active">

                                                                    <span className="status-dot"></span>

                                                                    Active

                                                                </span>

                                                            ) : (

                                                                <span className="status-badge inactive">

                                                                    <span className="status-dot"></span>

                                                                    Inactive

                                                                </span>

                                                            )}

                                                        </td>


                                                        {/* ACTION */}

                                                        <td>

                                                            <button
                                                                type="button"
                                                                className={
                                                                    isActive
                                                                        ? "teacher-action-btn deactivate"
                                                                        : "teacher-action-btn activate"
                                                                }
                                                                disabled={
                                                                    changing
                                                                }
                                                                onClick={() =>
                                                                    handleToggleStatus(
                                                                        teacher
                                                                    )
                                                                }
                                                            >

                                                                {changing ? (

                                                                    <>

                                                                        <span className="button-spinner"></span>

                                                                        Updating...

                                                                    </>

                                                                ) : isActive ? (

                                                                    <>

                                                                        ⏸
                                                                        {" "}
                                                                        Deactivate

                                                                    </>

                                                                ) : (

                                                                    <>

                                                                        ✓
                                                                        {" "}
                                                                        Activate

                                                                    </>

                                                                )}

                                                            </button>

                                                        </td>

                                                    </tr>

                                                );

                                            }
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        ) : (

                            /* =================================================
                               EMPTY
                            ================================================= */

                            <div className="teachers-empty">

                                <div className="empty-icon">
                                    👨‍🏫
                                </div>

                                <h3>
                                    No teachers found
                                </h3>

                                <p>

                                    {search
                                        ? "Try changing your search."
                                        : "No teachers have been added yet."
                                    }

                                </p>


                                {!search && (

                                    <button
                                        type="button"
                                        className="reset-search-btn"
                                        onClick={openAddModal}
                                    >
                                        ＋ Add First Teacher
                                    </button>

                                )}

                            </div>

                        )}

                    </div>

                )}


                {/* =================================================
                    ADD TEACHER MODAL
                ================================================= */}

                {showAddModal && (

                    <div
                        className="teacher-modal-overlay"
                        onClick={closeModal}
                    >

                        <div
                            className="teacher-modal"
                            onClick={(event) =>
                                event.stopPropagation()
                            }
                        >


                            {/* -----------------------------------------
                               MODAL HEADER
                            ----------------------------------------- */}

                            <div className="teacher-modal-header">

                                <div>

                                    <h2>
                                        Add New Teacher
                                    </h2>

                                    <p>
                                        Create a new teacher account.
                                    </p>

                                </div>


                                <button
                                    type="button"
                                    className="modal-close"
                                    onClick={closeModal}
                                    disabled={submitting}
                                >
                                    ×
                                </button>

                            </div>


                            {/* -----------------------------------------
                               FORM
                            ----------------------------------------- */}

                            <form
                                onSubmit={
                                    handleAddTeacher
                                }
                                className="teacher-form"
                            >


                                {/* USERNAME */}

                                <div className="form-group">

                                    <label>
                                        Username
                                    </label>

                                    <input
                                        type="text"
                                        name="username"
                                        value={
                                            formData.username
                                        }
                                        onChange={
                                            handleFormChange
                                        }
                                        placeholder="Enter username"
                                        className={
                                            fieldErrors.username
                                                ? "input-error"
                                                : ""
                                        }
                                        required
                                    />


                                    {fieldErrors.username && (

                                        <div className="field-error">

                                            {fieldErrors.username[0]}

                                        </div>

                                    )}

                                </div>


                                {/* EMAIL */}

                                <div className="form-group">

                                    <label>
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={
                                            formData.email
                                        }
                                        onChange={
                                            handleFormChange
                                        }
                                        placeholder="teacher@example.com"
                                        className={
                                            fieldErrors.email
                                                ? "input-error"
                                                : ""
                                        }
                                        required
                                    />


                                    {fieldErrors.email && (

                                        <div className="field-error">

                                            {fieldErrors.email[0]}

                                        </div>

                                    )}

                                </div>


                                {/* PASSWORD */}

                                <div className="form-group">

                                    <label>
                                        Password
                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        value={
                                            formData.password
                                        }
                                        onChange={
                                            handleFormChange
                                        }
                                        placeholder="Minimum 6 characters"
                                        className={
                                            fieldErrors.password
                                                ? "input-error"
                                                : ""
                                        }
                                        required
                                    />


                                    {fieldErrors.password && (

                                        <div className="field-error">

                                            {fieldErrors.password[0]}

                                        </div>

                                    )}

                                </div>


                                {/* EMPLOYEE ID */}

                                <div className="form-group">

                                    <label>
                                        Employee ID
                                    </label>

                                    <input
                                        type="text"
                                        name="employee_id"
                                        value={
                                            formData.employee_id
                                        }
                                        onChange={
                                            handleFormChange
                                        }
                                        placeholder="e.g. T005"
                                        className={
                                            fieldErrors.employee_id
                                                ? "input-error"
                                                : ""
                                        }
                                        required
                                    />


                                    {fieldErrors.employee_id && (

                                        <div className="field-error">

                                            {fieldErrors.employee_id[0]}

                                        </div>

                                    )}

                                </div>


                                {/* DEPARTMENT */}

                                <div className="form-group">

                                    <label>
                                        Department
                                    </label>

                                    <input
                                        type="text"
                                        name="department"
                                        value={
                                            formData.department
                                        }
                                        onChange={
                                            handleFormChange
                                        }
                                        placeholder="e.g. DevOps"
                                        className={
                                            fieldErrors.department
                                                ? "input-error"
                                                : ""
                                        }
                                        required
                                    />


                                    {fieldErrors.department && (

                                        <div className="field-error">

                                            {fieldErrors.department[0]}

                                        </div>

                                    )}

                                </div>


                                {/* FORM BUTTONS */}

                                <div className="teacher-form-actions">

                                    <button
                                        type="button"
                                        className="cancel-btn"
                                        onClick={closeModal}
                                        disabled={
                                            submitting
                                        }
                                    >
                                        Cancel
                                    </button>


                                    <button
                                        type="submit"
                                        className="save-teacher-btn"
                                        disabled={
                                            submitting
                                        }
                                    >

                                        {submitting ? (

                                            <>
                                                <span className="button-spinner"></span>
                                                Creating...
                                            </>

                                        ) : (

                                            "Create Teacher"

                                        )}

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                )}

            </div>

        </Layout>

    );

}
