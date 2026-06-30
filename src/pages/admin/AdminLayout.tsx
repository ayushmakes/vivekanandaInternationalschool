import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileEdit, Database, LogOut, Globe, Bell } from 'lucide-react';
import { auth } from '../../config/firebase';
import { signOut } from 'firebase/auth';
import './Admin.css';
import { useSiteContext } from '../../context/SiteContext';

const AdminLayout: React.FC = () => {
  const location = useLocation();
  const { submissions } = useSiteContext();
  const [notification, setNotification] = React.useState('');
  const isInitialLoad = React.useRef(true);
  const prevSubCount = React.useRef<number>(submissions.length);

  React.useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      prevSubCount.current = submissions.length;
      return;
    }

    if (submissions.length > prevSubCount.current) {
      setNotification('New admission application received!');
      setTimeout(() => setNotification(''), 5000);
    }
    prevSubCount.current = submissions.length;
  }, [submissions.length]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // App.tsx onAuthStateChanged will handle navigation
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="logo-icon-small">V</div>
          <h2>VIS Admin</h2>
        </div>
        
        <nav className="admin-nav">
          <Link to="/admin" className={`admin-nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          <Link to="/admin/content" className={`admin-nav-link ${location.pathname === '/admin/content' ? 'active' : ''}`}>
            <FileEdit size={20} /> Edit Content
          </Link>
          <Link to="/admin/submissions" className={`admin-nav-link ${location.pathname === '/admin/submissions' ? 'active' : ''}`}>
            <Database size={20} /> Submissions
          </Link>
          
          <div className="nav-divider"></div>
          
          <Link to="/" className="admin-nav-link" target="_blank">
            <Globe size={20} /> View Website
          </Link>
        </nav>
        
        <div className="admin-bottom-nav">
          <button onClick={handleLogout} className="admin-nav-link text-red">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-header">
          <h1 className="admin-page-title">
            {location.pathname === '/admin' && 'Dashboard'}
            {location.pathname === '/admin/content' && 'Content Editor'}
            {location.pathname === '/admin/submissions' && 'Form Submissions'}
          </h1>
          <div className="admin-user-profile">
            <span>Admin User</span>
            <div className="avatar">A</div>
          </div>
        </header>
        
        <div className="admin-content-wrapper">
          {notification && (
            <div style={{
              background: '#E0F2FE', color: '#0369A1', padding: '12px 16px', 
              borderRadius: '8px', marginBottom: '16px', display: 'flex', 
              alignItems: 'center', gap: '8px', border: '1px solid #BAE6FD',
              animation: 'fadeIn 0.3s ease-out'
            }}>
              <Bell size={18} /> {notification}
              <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            </div>
          )}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
