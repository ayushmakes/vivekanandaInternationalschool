import React, { useMemo } from 'react';
import { Users, FileText, BookOpen, Building, Clock, BarChart2 } from 'lucide-react';
import { useSiteContext } from '../../context/SiteContext';

const Dashboard: React.FC = () => {
  const { submissions, content } = useSiteContext();

  // Calculate live stats
  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const newToday = submissions.filter(sub => new Date(sub.date).toDateString() === today).length;
    
    // Calculate class distribution
    const distribution: Record<string, number> = {};
    submissions.forEach(sub => {
      const className = sub.classApplyingFor || 'Other';
      distribution[className] = (distribution[className] || 0) + 1;
    });

    // Sort distribution by count
    const topClasses = Object.entries(distribution)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return {
      newToday,
      totalSubmissions: submissions.length,
      activePrograms: content.programs?.length || 0,
      facilities: content.facilitiesCards?.length || 0,
      topClasses
    };
  }, [submissions, content]);

  return (
    <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
      {/* Live Overview Stats */}
      <div className="stats-grid mb-8">
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', border: '1px solid #bbf7d0' }}>
          <div className="stat-icon" style={{ background: '#16a34a', color: 'white' }}>
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h4 style={{ color: '#166534' }}>Total Applications</h4>
            <div className="stat-value" style={{ color: '#14532d' }}>{stats.totalSubmissions}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#E0F2FE', color: '#0284C7' }}>
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h4>New Today</h4>
            <div className="stat-value text-blue-600">{stats.newToday}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#FEF3C7', color: '#D97706' }}>
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <h4>Active Programs</h4>
            <div className="stat-value text-yellow-600">{stats.activePrograms}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#F3E8FF', color: '#9333EA' }}>
            <Building size={24} />
          </div>
          <div className="stat-info">
            <h4>Campus Facilities</h4>
            <div className="stat-value text-purple-600">{stats.facilities}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        {/* Recent Activity Feed */}
        <div className="admin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={20} className="text-green-dark" /> Recent Applications
            </h3>
            <span style={{ fontSize: '0.85rem', color: '#64748B', background: '#F1F5F9', padding: '4px 12px', borderRadius: '20px' }}>
              Live Data
            </span>
          </div>

          {submissions.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {submissions.slice(0, 5).map((sub, index) => (
                <div key={sub.id} style={{
                  padding: '16px', border: '1px solid #E2E8F0', borderRadius: '12px', 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  background: index === 0 ? '#F8FAFC' : 'white', transition: 'all 0.2s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '50%', 
                      background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 'bold', fontSize: '1.2rem'
                    }}>
                      {sub.studentName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong style={{ fontSize: '1rem', color: '#1E293B', display: 'block' }}>{sub.studentName}</strong>
                      <span style={{ color: '#64748B', fontSize: '0.85rem' }}>
                        Applying for <span style={{ fontWeight: 600, color: '#0369A1' }}>{sub.classApplyingFor.toUpperCase()}</span>
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#64748B', fontSize: '0.85rem', marginBottom: '4px' }}>
                      {new Date(sub.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div style={{ color: '#94A3B8', fontSize: '0.75rem' }}>
                      {new Date(sub.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94A3B8' }}>
              <FileText size={48} style={{ margin: '0 auto 12px', opacity: 0.2 }} />
              <p>No applications received yet.</p>
              <p style={{ fontSize: '0.85rem' }}>They will appear here in real-time.</p>
            </div>
          )}
        </div>

        {/* Analytics Sidebar */}
        <div className="admin-card" style={{ height: 'fit-content' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <BarChart2 size={20} className="text-blue-600" />
            <h3 style={{ fontSize: '1.1rem' }}>Application Insights</h3>
          </div>
          
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '16px' }}>Most popular programs by volume</p>
          
          {stats.topClasses.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {stats.topClasses.map(([className, count], idx) => {
                const percentage = Math.round((count / stats.totalSubmissions) * 100);
                return (
                  <div key={className}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.9rem' }}>
                      <span style={{ fontWeight: 500, color: '#334155' }}>{className.toUpperCase()}</span>
                      <span style={{ color: '#64748B' }}>{count} ({percentage}%)</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ 
                        width: `${percentage}%`, height: '100%', 
                        background: idx === 0 ? '#16A34A' : idx === 1 ? '#0284C7' : idx === 2 ? '#D97706' : '#9333EA',
                        borderRadius: '4px'
                      }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
             <p style={{ color: '#94A3B8', fontSize: '0.85rem', textAlign: 'center', padding: '20px 0' }}>Data will generate once forms are submitted.</p>
          )}

          <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ color: '#64748B', fontSize: '0.9rem' }}>Database Sync</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#16A34A', fontSize: '0.85rem', fontWeight: 600 }}>
                <span style={{ width: '8px', height: '8px', background: '#22C55E', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 0 2px #DCFCE7' }}></span>
                Connected
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#94A3B8', lineHeight: 1.5 }}>
              Dashboard is fully live-connected to Firestore. Statistics update automatically without refreshing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
