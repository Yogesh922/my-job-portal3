import React, { useState } from 'react';
import axios from 'axios';

const JobForm = () => {
  const [job, setJob] = useState({
    title: '',
    company: '',
    location: '',
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // This sends the data to your MySQL backend
      const response = await axios.post('http://localhost:5000/api/jobs', job);
      alert(response.data.message);
      setJob({ title: '', company: '', location: '', description: '' }); // Clear form
    } catch (err) {
      console.error("Error posting job:", err);
      alert("Failed to add job. Is your backend running?");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Post a New Job</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" placeholder="Job Title" 
          value={job.title} 
          onChange={(e) => setJob({...job, title: e.target.value})} 
          required 
          style={{ display: 'block', marginBottom: '10px', width: '100%' }}
        />
        <input 
          type="text" placeholder="Company" 
          value={job.company} 
          onChange={(e) => setJob({...job, company: e.target.value})} 
          required
          style={{ display: 'block', marginBottom: '10px', width: '100%' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Add Job
        </button>
      </form>
    </div>
  );
};

export default JobForm;