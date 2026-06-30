import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2 } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Let the onAuthStateChanged in App.tsx handle the navigation
      navigate('/admin');
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        setError('Invalid email or password.');
      } else {
        setError('Failed to log in. Check your connection or Firebase config.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '16px'}}>
           <div className="logo-icon-small" style={{width: 48, height: 48, fontSize: 24}}>V</div>
        </div>
        <h2>Admin Login</h2>
        <p>Vivekananda International School</p>
        
        {error && <div style={{color: 'red', marginBottom: '16px', fontSize: '0.85rem'}}>{error}</div>}
        
        <form onSubmit={handleLogin} style={{textAlign: 'left'}}>
          <div className="admin-form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@vis.edu"
              required 
            />
          </div>
          <div className="admin-form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Enter password"
              required 
            />
          </div>
          <button type="submit" className="admin-btn" style={{width: '100%', justifyContent: 'center', marginTop: '8px'}} disabled={loading}>
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />} 
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
