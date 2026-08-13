import "../../styles/Dashboard.css";

export default function ManageStudents() {
    return (
        <div className="dashboard-page">

            <div className="dashboard-content">

                <div className="page-header">
                    <div>
                        <h1>Manage Students</h1>

                        <p>
                            View and manage all registered students
                        </p>
                    </div>

                    <button className="primary-button">
                        + Add Student
                    </button>
                </div>


                <div className="filter-section">

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search students..."
                        />
                    </div>

                    <select className="filter-select">
                        <option>All Courses</option>
                        <option>Computer Science</option>
                        <option>Information Technology</option>
                    </select>

                    <select className="filter-select">
                        <option>All Semesters</option>
                        <option>1</option>
                        <option>2</option>
                        <option>3</option>
                        <option>4</option>
                    </select>

                </div>


                <div className="table-container">

                    <table className="data-table">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th>Semester</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>1</td>
                                <td>student0112</td>
                                <td>student0112@example.com</td>
                                <td>Computer Science</td>
                                <td>3</td>
                                <td>
                                    <span className="badge badge-success">
                                        Active
                                    </span>
                                </td>
                            </tr>

                            <tr>
                                <td>2</td>
                                <td>student0113</td>
                                <td>student0113@example.com</td>
                                <td>Information Technology</td>
                                <td>2</td>
                                <td>
                                    <span className="badge badge-success">
                                        Active
                                    </span>
                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}