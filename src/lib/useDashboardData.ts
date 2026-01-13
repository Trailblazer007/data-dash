import { useEffect, useState } from "react"

export function useDashboardData() {
  const [users, setUsers] = useState<number>(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.length)
        setLoading(false)
      })
  }, [])

  return {
    users,
    revenue: users * 12,
    churn: Math.floor(users * 0.1),
    loading,
  }
}
