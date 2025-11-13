import React from "react";

const About = () => {
  const skills = [
    {
      category: "Technical Skills",
      items: ["React", "JavaScript", "HTML/CSS", "Docker", "Git"],
    },
    {
      category: "Soft Skills",
      items: [
        "Team Player",
        "Problem Solving",
        "Communication",
        "Adaptability",
      ],
    },
    {
      category: "Tools & Technologies",
      items: ["VS Code", "Node.js", "Bootstrap", "React Router"],
    },
  ];

  return (
    <div className="about-container">
      <h2>Skills & Expertise</h2>
      <div className="skills-grid">
        {skills.map((skillGroup, index) => (
          <div key={index} className="skill-category">
            <h3>{skillGroup.category}</h3>
            <ul>
              {skillGroup.items.map((skill, skillIndex) => (
                <li key={skillIndex}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
