import colorSharp from "../assets/img/color-sharp.png";

// Tech logos
import reactLogo from "../assets/img/react-logo.svg";
import nodeLogo from "../assets/img/nodejs-logo.svg";
import cppLogo from "../assets/img/c++-logo.svg";
import javaLogo from "../assets/img/java-logo.svg";
import jsLogo from "../assets/img/javascript-logo.svg";
import mysqlLogo from "../assets/img/mysql-logo.svg";
import mongodbLogo from "../assets/img/mongodb-logo.svg";
import pythonLogo from "../assets/img/python-logo.svg";

export const Skills = () => {
  const skills = [
    { logo: reactLogo, label: "React.js – Proficient" },
    { logo: nodeLogo, label: "Node.js – Proficient" },
    { logo: cppLogo, label: "C++ – Proficient (DSA)" },
    { logo: javaLogo, label: "Java" },
    { logo: jsLogo, label: "JavaScript – Proficient" },
    { logo: mysqlLogo, label: "MySQL" },
    { logo: mongodbLogo, label: "MongoDB" },
    { logo: pythonLogo, label: "Python" },
  ];

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx">
              <h2>Skills</h2>
              <p>
                I specialize in building performant full-stack web apps using modern frameworks and databases.
                <br />
                I'm passionate about solving complex problems and writing clean, scalable code.
              </p>

              <div className="scrolling-wrapper">
                <div className="scrolling-track">
                  {[...skills, ...skills].map((item, index) => (
                    <div className="scrolling-item" key={index}>
                      <img src={item.logo} alt={`Logo-${index}`} />
                      <p className="skill-label">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
      {/* <img className="background-image-left" src={colorSharp} alt="Background" /> */}
    </section>
  );
};
