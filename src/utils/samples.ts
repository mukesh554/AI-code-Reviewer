import type { CodeSnippet } from '../types'

export const SAMPLE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'ts-fetch',
    label: 'TypeScript: Async Fetch',
    language: 'typescript',
    code: `async function fetchUserData(userId: string) {
  const response = await fetch(\`/api/users/\${userId}\`)
  const data = await response.json()
  return data
}

// Usage
const users = []
for (let i = 0; i < 100; i++) {
  const user = await fetchUserData(i.toString())
  users.push(user)
}
console.log(users)`,
  },
  {
    id: 'react-component',
    label: 'React: Component',
    language: 'typescript',
    code: `import React, { useState, useEffect } from 'react'

const UserList = ({ role }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/users')
      .then(r => r.json())
      .then(data => setUsers(data))
  }, [role])

  return (
    <div>
      {users.map(user => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

export default UserList`,
  },
  {
    id: 'python-api',
    label: 'Python: FastAPI Route',
    language: 'python',
    code: `from fastapi import FastAPI
import sqlite3

app = FastAPI()

@app.get("/users/{user_id}")
def get_user(user_id: str, password: str):
    conn = sqlite3.connect("users.db")
    cursor = conn.cursor()
    query = f"SELECT * FROM users WHERE id = '{user_id}' AND password = '{password}'"
    cursor.execute(query)
    result = cursor.fetchone()
    conn.close()
    return {"user": result}`,
  },
]
