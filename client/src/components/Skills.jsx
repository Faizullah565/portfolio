import React from 'react'

const Skills = () => {
  return (
    
    <div className="my-5" data-aos="fade-right">
  <h3 className="mb-4">My Skills</h3>

  {[
    { name: "React", percent: 90 },
    { name: "Node.js & Express", percent: 85 },
    { name: "MongoDB", percent: 80 },
    { name: "Bootstrap & CSS", percent: 95 },
    { name: "JavaScript", percent: 90 },
  ].map((skill, i) => (
    <div key={i} className="mb-3">
      <label>{skill.name}</label>
      <div className="progress">
        <div
          className="progress-bar progress-bar-striped progress-bar-animated bg-primary"
          role="progressbar"
          style={{ width: `${skill.percent}%` }}
        >
          {skill.percent}%
        </div>
      </div>
    </div>
  ))}
</div>

  )
}

export default Skills