import { useForm } from 'react-hook-form'
import api from '../lib/api'
import { useState } from 'react'
import Alert from '../components/Alert'
import { useNavigate } from 'react-router-dom'
import { setToken } from '../stores/auth'

export default function Login() {
  const { register, handleSubmit } = useForm()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const navigate = useNavigate()

  return (
    <div className="container min-h-screen flex items-center justify-center">
      <div className="card w-full max-w-md">
        <h2 className="mb-4">Login</h2>
        <form onSubmit={handleSubmit(async (d: any) => {
          setError(null); setSuccess(null)
          try {
            const res = await api.post('/api/auth/login', d)
            localStorage.setItem('accessToken', res.data.accessToken)
            setToken(res.data.accessToken)
            setSuccess('Logged in successfully')
            navigate('/dashboard', { replace: true })
          } catch (e: any) {
            setError(e?.message || 'Login failed')
          }
        })} className="flex flex-col gap-3">
          {error && <Alert type="error">{error}</Alert>}
          {success && <Alert type="success">{success}</Alert>}
          <div className="field">
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="you@example.com" {...register('email', { required: true })} className="input" />
          </div>
          <div className="field">
            <label className="label" htmlFor="password">Password</label>
            <input id="password" placeholder="••••••••" type="password" {...register('password', { required: true, minLength: 6 })} className="input" />
          </div>
          <div className="flex items-center gap-2">
            <button type="submit" className="btn btn-primary">Login</button>
            <button type="button" className="btn">Forgot?</button>
          </div>
        </form>
      </div>
    </div>
  )
}
