import React from 'react';
import { Users, FileText, Eye, Activity } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

const Dashboard: React.FC = () => {
  const { submissions } = useSiteContext();

  return (
    <div>
      <div className="stats-grid mb-8">
        <div className="stat-card">
          <div className="stat-icon">
            <Users size={24} />
          </div>
          <div className="stat-info">
            <h4>Total Visits</h4>
            <div className="stat-value">12,450</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h4>Form Submissions</h4>
            <div className="stat-value">{submissions.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Eye size={24} />
          </div>
          <div className="stat-info">
            <h4>Active Programs</h4>
            <div className="stat-value">4</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Activity size={24} />
          </div>
          <div className="stat-info">
            <h4>Conversion Rate</h4>
            <div className="stat-value">3.2%</div>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <h3 style={{marginBottom: '16px'}}>Recent Activity</h3>
        {submissions.length > 0 ? (
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            {submissions.slice(0, 3).map(sub => (
              <div key={sub.id} style={{padding: '12px', border: '1px solid #E2E8F0', borderRadius: '8px', display: 'flex', justifyContent: 'space-between'}}>
                <div>
                  <strong>{sub.studentName}</strong> applied for {sub.classApplyingFor}
                </div>
                <div style={{color: '#666', fontSize: '0.85rem'}}>
                  {new Date(sub.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{color: '#666'}}>No recent activity.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
