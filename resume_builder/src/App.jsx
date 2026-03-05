import { useState } from "react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    degree: "",
    college: "",
    year: "",
    cgpa: "",
    internship: "",
    projects: "",
    certifications: "",
    languages: ""
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const downloadPDF = () => {
    window.print()
  }

  return (

    <div className="container">

      <h1>Resume Builder</h1>

      <div className="layout">

        <div className="form-section">

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <textarea
            name="summary"
            placeholder="Professional Summary"
            value={formData.summary}
            onChange={handleChange}
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={formData.skills}
            onChange={handleChange}
          />

          <h3>Education</h3>

          <input
            type="text"
            name="degree"
            placeholder="Degree"
            value={formData.degree}
            onChange={handleChange}
          />

          <input
            type="text"
            name="college"
            placeholder="College"
            value={formData.college}
            onChange={handleChange}
          />

          <input
            type="text"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
          />

          <input
            type="text"
            name="cgpa"
            placeholder="CGPA"
            value={formData.cgpa}
            onChange={handleChange}
          />

          <h3>Internship</h3>

          <textarea
            name="internship"
            placeholder="Internship Details"
            value={formData.internship}
            onChange={handleChange}
          />

          <h3>Projects</h3>

          <textarea
            name="projects"
            placeholder="Project Details"
            value={formData.projects}
            onChange={handleChange}
          />

          <h3>Certifications</h3>

          <textarea
            name="certifications"
            placeholder="Certifications"
            value={formData.certifications}
            onChange={handleChange}
          />

          <h3>Languages</h3>

          <input
            type="text"
            name="languages"
            placeholder="Languages"
            value={formData.languages}
            onChange={handleChange}
          />

          <button onClick={downloadPDF}>
            Download Resume
          </button>

        </div>


        <div className="preview-section">

          <h2 className="name">{formData.name}</h2>

          <p className="contact">
            {formData.email} | {formData.phone}
          </p>

          <hr />

          <h3>PROFESSIONAL SUMMARY</h3>
          <p>{formData.summary}</p>

          <hr />

          <h3>SKILLS</h3>
          <ul>
            {formData.skills.split(",").map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <hr />

          <h3>EDUCATION</h3>

          <div className="edu-row">

            <div>
              <strong>{formData.degree}</strong>
              <p>{formData.college}</p>
            </div>

            <div className="right">
              <p>{formData.year}</p>
              <p>CGPA: {formData.cgpa}</p>
            </div>

          </div>

          <hr />

          <h3>INTERNSHIP</h3>
          <p>{formData.internship}</p>

          <hr />

          <h3>PROJECTS</h3>
          <p>{formData.projects}</p>

          <hr />

          <h3>CERTIFICATIONS</h3>
          <p>{formData.certifications}</p>

          <hr />

          <h3>LANGUAGES</h3>
          <p>{formData.languages}</p>

        </div>

      </div>

    </div>

  )

}

export default App