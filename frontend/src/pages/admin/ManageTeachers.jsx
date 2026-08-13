import "../../styles/Dashboard.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";

export default function ManageTeachers() {

    const [teachers, setTeachers] = useState([]);

    useEffect(() => {

        const loadTeachers = async () => {

            try {

                const response =
                    await api.get("/teachers/");

                setTeachers(response.data);

            } catch (error) {
                console.error(error);
            }

        };

        loadTeachers();

    }, []);

    return (
        <Layout>

            <h1>Manage Teachers</h1>

            <table>

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Department</th>
                    </tr>

                </thead>

                <tbody>

                    {teachers.map((teacher) => (

                        <tr key={teacher.id}>

                            <td>{teacher.id}</td>

                            <td>{teacher.username}</td>

                            <td>{teacher.email}</td>

                            <td>{teacher.department}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </Layout>
    );
}