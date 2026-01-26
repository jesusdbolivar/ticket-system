import { IconCheck, IconUserOff } from "@tabler/icons-react";

const users = [
    {
        name: "Alice Ling",
        job: "Software Engineer",
        isAvailable: false,
    },
    {
        name: "Carlos Mendoza",
        job: "Product Manager",
        isAvailable: true,
    },
    {
        name: "Sofia Rodriguez",
        job: "UX Designer",
        isAvailable: true,
    },
    {
        name: "Michael Chen",
        job: "DevOps Engineer",
        isAvailable: false,
    },
    {
        name: "Laura Martinez",
        job: "Data Analyst",
        isAvailable: true,
    },
    {
        name: "David Thompson",
        job: "Backend Developer",
        isAvailable: false,
    },
];
export default function UserList() {
    return (
        <>
            <table>
                <thead>
                    <tr>
                        <td>Name</td>
                        <td>Job</td>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.name}>
                            <td style={{ color: !user.isAvailable ? "red" : undefined }}>
                                {user.isAvailable ? <IconCheck /> : <IconUserOff />} {user.name}
                            </td>
                            <td>{user.job}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>

    );

}
