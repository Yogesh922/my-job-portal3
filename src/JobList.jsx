import React, { useEffect, useState } from 'react';
import axios from 'axios';

const JobList = () => {
  const [jobs, setJobs] = useState([]);

  const fetchJobs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/jobs');
      setJobs(response.data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  // --- NEW: Function to delete a job ---
  const deleteJob = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`http://localhost:5000/api/jobs/${id}`);
        fetchJobs(); // This reloads the list automatically!
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Jobs</h2>
      // Find this section inside JobList.jsx and add the date line:
{jobs.map((job) => (
  <div key={job.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '8px' }}>
    <h3>{job.title}</h3>
    <p><strong>{job.company}</strong></p>
    
  {/* Replace your old date line with this safety check */}
<p style={{ fontSize: '0.8rem', color: 'gray' }}>
  Posted on: {job.date_posted 
    ? new Date(job.date_posted).toLocaleDateString() 
    : "Just now"}
</p>

    <button onClick={() => deleteJob(job.id)} style={{ /* your styles */ }}>
      Delete
    </button>
  </div>
))}
    </div>
  );
};

export default JobList;