import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import JobForm from './JobForm';
import JobList from './JobList';

function App() {
  const [jobTitle, setJobTitle] = useState("");
  const [jobs,setJobs] = useState([]);
  const addJob = () =>{
    if (jobTitle.trim() !==""){
      setJobs([...jobs,jobTitle]);
      setJobTitle("");
    }
  };
  const deleteJob = (index) => {
    setJobs(jobs.filter((_,i)=> i !== index) );
  };

  return (
    <div className="pagewrapper">
      <div className="card">
        <h1>Job Tracker</h1>
        <div className="input-group">
          <input type="text" className="job-input" value={jobTitle} placeholder='company Name' onChange={(e) => setJobTitle(e.target.value)}/>
          <button className="btn-add" onClick={addJob}>Add</button>
        </div>
        <div className="job-list">
          {jobs.map((job,index)=>(
            <div className="job-item" key={index}>
              <span>{job}</span>
              <button onClick={() => deleteJob(index)} style={{color:'red'}}>X</button>
            </div>
          ))}
        </div>
      </div>
      <JobForm />
      <hr />
      <JobList/>
    </div>
  )
}

export default App
