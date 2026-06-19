import { User, useUsers } from "../hooks/useUsers"

export default function UsersList() {

    const { data, loading, error } = useUsers()

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            <h2>fetch async</h2>
            <ul>
                {data.map((user: User) => (
                    <li key={user.id}>
                        {user.name} — {user.email}
                    </li>
                ))}
            </ul>
        </>
    )
}