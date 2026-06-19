import { useEffect, useState } from "react";

export interface User {
    id: number;
    name: string;
    email: string;
}

interface UseUserResultsProps {
    data: User[];
    loading: boolean;
    error: string | null
}

export function useUsers(): UseUserResultsProps {
    const [data, setData] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function fetchUsers() {
            try {
                setLoading(true)
                setError(null)

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch')
                }

                const json: User[] = await response.json()
                setData(json)
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message)
                }
            } finally {
                setLoading(false)
            }
        }
        fetchUsers()
    }, []);

    return { data, loading, error }
}