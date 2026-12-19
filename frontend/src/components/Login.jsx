import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'
export default function Login() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

 async function handleLogin(event) {
  event.preventDefault()
  setError('')
  setLoading(true)

  const formData = new FormData(event.currentTarget)
  const email = formData.get('email').trim()
  const password = formData.get('password')

  try {
    const { data } = await API.post('/user/login', { email, password })

    if (!data?.token) {
      setError('The server did not return a login token.')
      return
    }

    const role = data.role?.trim().toLowerCase()

    localStorage.setItem('token', data.token)

    if (role) {
      localStorage.setItem('role', role)
    } else {
      localStorage.removeItem('role')
    }

    // navigate(role === 'admin' ? '/createProduct' : '/', { replace: true })
    if(role=='admin'){
      navigate('/createProduct')
    }else{
      navigate('/')
    }
  } catch (error) {
    setError(
      error.response?.data?.message || 'Unable to complete login. Please try again.'
    )
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Login Form
        </h1>

        {error && (
          <p role="alert" className="mb-4 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mb-5">
          <label htmlFor="email" className="block text-sm font-semibold mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="block text-sm font-semibold mb-2">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? 'Logging in…' : 'Login'}
        </button>
      </form>
    </div>
  )
}