import "./index.css";

import asad from "./assets/asad.png";
import qasim from "./assets/qasim.jpeg";
import uzair from "./assets/uzair.jpeg";

function App() {
  const developers = [
    {
      id: 1,
      image: asad,
      name: "Asad Ullah",
      profession: "Frontend Developer",
      experience: 2,
      bio: "Passionate React developer who loves building responsive websites.",
      skills: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      id: 2,
      image: qasim,
      name: "Qasim Khan",
      profession: "Full Stack Developer",
      experience: 3,
      bio: "Experienced MERN Stack developer with a passion for backend development.",
      skills: ["React", "Node.js", "Express", "MongoDB"],
    },
    {
      id: 3,
      image: uzair,
      name: "Uzair Khan",
      profession: "UI/UX Designer",
      experience: 4,
      bio: "Creative UI/UX designer focused on beautiful and user-friendly designs.",
      skills: ["Figma", "Adobe", "HTML", "CSS"],
    },
  ];

  return (
    <>
      <h1 style={{ color: "blue", textAlign: "center" }}>
        Developer Profiles
      </h1>

      <div className="container">
        {developers.map((developer) => (
          <div
            key={developer.id}
            className="profile-card"
            style={{ padding: "20px" }}
          >
            <img
              src={developer.image}
              alt={developer.name}
              className="profile-image"
            />

            <h2 className="profile-name">{developer.name}</h2>

            <h4>{developer.profession}</h4>

            <p>
              <strong>Experience:</strong> {developer.experience} Years
            </p>

            <p>{developer.bio}</p>

            <h3>Skills</h3>

            <ul className="skills-list">
              {developer.skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>

            <button className="contact-button">
              Contact
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;