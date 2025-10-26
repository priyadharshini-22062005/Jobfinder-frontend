import React from "react";
import "./JobCard.css"; // We will create this CSS file next

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      <p><strong>Type:</strong> {job.type}</p>
      <div className="skills">
        {job.skills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
      <button
        className="apply-btn"
        onClick={() => alert(`Applied for ${job.title} at ${job.company}`)}
      >
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;