// src/App.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // When user clicks Sign In
  const handleSignIn = (e) => {
    e.preventDefault()

    // Simple front-end validation
    if (!email || !password) {
      setError('Please fill all fields')
      return
    }

    setError('')
    setLoading(true)

    // Small delay then go to real Netflix login page
    setTimeout(() => {
      setLoading(false)
      window.location.href = 'https://www.netflix.com/login'
    }, 500)
  }

  // When user clicks "Sign up now"
  const handleGoToSignUp = () => {
    // Go to your own Sign Up page in this project
    // (handled by <Route path="/signup" element={<SignUp />} /> in main.jsx)
    navigate('/signup')
  }

  return (
    <div className="page">
      <div className="card">
        {/* Logo + heading */}
        <div>
          <div className="logo">NETFLIX</div>
          <h2 className="heading">Sign In</h2>
        </div>

        {/* Error message */}
        {error && <div className="error">{error}</div>}

        {/* Sign In form */}
        <form onSubmit={handleSignIn}>
          <div className="field">
            <input
              type="email"
              placeholder="Email or phone number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        {/* Bottom text */}
        <p className="bottom-text">
          New to Netflix?{' '}
          <span
            style={{ cursor: 'pointer', fontWeight: 600 }}
            onClick={handleGoToSignUp}
          >
            Sign up now
          </span>
        </p>
        <p className="small">
          This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.
        </p>
      </div>
    </div>
  )
}

export default App
