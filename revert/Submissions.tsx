import React from 'react';
import { Download, Trash2, Search } from 'lucide-react';
import { useSiteContext } from '../context/SiteContext';

const Submissions: React.FC = () => {
  const { submissions, deleteSubmission } = useSiteContext();
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredSubmissions = submissions.filter(sub => 
    sub.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sub.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sub.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const downloadCSV = () => {
    if (submissions.length === 0) return;

    // Create CSV header
    const headers = ['Date', 'Student Name', 'Class Applying', 'Parent Name', 'Mobile', 'Email', 'City', 'Message'];
    
    // Create CSV rows
    const rows = submissions.map(sub => [
      new Date(sub.date).toLocaleDateString(),
      `"${sub.studentName}"`,
      `"${sub.classApplyingFor}"`,
      `"${sub.parentName}"`,
      `"${sub.mobileNumber}"`,
      `"${sub.email}"`,
      `"${sub.city}"`,
      `"${sub.message.replace(/"/g, '""')}"` // Escape quotes in message
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    // Create Blob and Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "vis_admissions_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-card">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px'}}>
        <div style={{position: 'relative', width: '300px'}}>
          <Search size={18} style={{position: 'absolute', left: '12px', top: '12px', color: '#94A3B8'}} />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{width: '100%', padding: '10px 12px 10px 40px', border: '1px solid #E2E8F0', borderRadius: '6px'}}
          />
        </div>
        
        <button onClick={downloadCSV} className="admin-btn" disabled={submissions.length === 0} style={{opacity: submissions.length === 0 ? 0.5 : 1}}>
          <Download size={18} /> Export to CSV (Sheet)
        </button>
      </div>

      <div style={{overflowX: 'auto'}}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Student</th>
              <th>Class</th>
              <th>Parent</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSubmissions.length > 0 ? (
              filteredSubmissions.map(sub => (
                <tr key={sub.id}>
                  <td>{new Date(sub.date).toLocaleDateString()}</td>
                  <td style={{fontWeight: 500}}>{sub.studentName}</td>
                  <td><span style={{background: '#E0F2FE', color: '#0369A1', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem'}}>{sub.classApplyingFor}</span></td>
                  <td>{sub.parentName}</td>
                  <td>
                    <div>{sub.mobileNumber}</div>
                    <div style={{fontSize: '0.8rem', color: '#64748B'}}>{sub.email}</div>
                  </td>
                  <td>
                    <button 
                      onClick={() => {if(window.confirm('Are you sure you want to delete this submission?')) deleteSubmission(sub.id)}}
                      style={{background: 'transparent', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '4px'}}
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>
                  <div className="empty-state">
                    No form submissions found.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Submissions;
