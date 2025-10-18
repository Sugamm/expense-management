import { useForm } from 'react-hook-form'
import api from '../lib/api'
import { useState } from 'react'
import Alert from '../components/Alert'
import { Link } from 'react-router-dom'

export default function Register() {
  const { register, handleSubmit } = useForm()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<React.ReactNode | null>(null)

  return (
    <div className="container min-h-screen flex items-center justify-center">
      <div className="card w-full max-w-md">
        <h2 className="mb-4">Register</h2>
        <form onSubmit={handleSubmit(async (d: any) => {
          setError(null); setSuccess(null)
          try {
            await api.post('/api/auth/register', d)
            setSuccess(<>
              Registered successfully, now you can <Link to="/login" className="text-blue-600 underline">login</Link>.
            </>)
          } catch (e: any) {
            setError(e?.message || 'Registration failed')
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
            <button type="submit" className="btn btn-primary">Create account</button>
            <button type="button" className="btn">Help</button>
          </div>
        </form>
      </div>
    </div>
  )
}
