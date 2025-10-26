import React, { useState } from "react";
import JobCard from "./components/JobCard";
import jobsData from "./data/jobsData";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortOption, setSortOption] = useState("None");
  const [darkMode, setDarkMode] = useState(true);

  const filteredJobs = jobsData
    .filter((job) => {
      return (
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (locationFilter === "All" || job.location === locationFilter) &&
        (typeFilter === "All" || job.type === typeFilter)
      );
    })
    .sort((a, b) => {
      if (sortOption === "Title") {
        return a.title.localeCompare(b.title);
      } else if (sortOption === "Salary") {
        // Convert salary string like "6 LPA" or "15,000 / month" to number
        const getSalaryValue = (s) => {
          const match = s.match(/\d+/g);
          if (!match) return 0;
          return Number(match.join(""));
        };
        return getSalaryValue(b.salary) - getSalaryValue(a.salary);
      } else {
        return 0;
      }
    });

  const locations = ["All", ...new Set(jobsData.map((job) => job.location))];
  const types = ["All", ...new Set(jobsData.map((job) => job.type))];

  return (
    
      <div className={`App ${darkMode ? "dark" : "light"}`}>

      <header>

        <div className="header-top">
  <h1>JobFinder – Modern Job Listings</h1>
  <button className="mode-toggle" onClick={() => setDarkMode(!darkMode)}>
    {darkMode ? "Light Mode" : "Dark Mode"}
  </button>
</div>

        <h1>JobFinder – Modern Job Listings</h1>
        <p>Explore jobs and find your next opportunity!</p>

        <input
          type="text"
          placeholder="Search jobs by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />

        <div className="filters">
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            {locations.map((loc, index) => (
              <option key={index} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            {types.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="None">SORT BY</option>
            <option value="Title">Title (A-Z)</option>
            <option value="Salary">Salary (High-Low)</option>
          </select>
        </div>
      </header>

      <div className="jobs-container">
        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default App;