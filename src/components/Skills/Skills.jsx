import React from 'react';
import './skills.css';
import UIDesign from '../../assets/ui-design.png';
import WebDesign from '../../assets/website-design.png';
import AppDesign from '../../assets/app-design.png';

const Skills = () => {
    return (
        <section id='skills'>
            <span className="skillTitle">What I do</span>
            <span className="skillDesc">BCA graduate with hands-on experience in web and application development, along with exposure to student training and administrative roles. Proficient in HTML, CSS, JavaScript, React.js, and Vite, with foundational backend knowledge in Java and Python. Familiar with CRUD operations, MVC architecture, APIs, and database management.Strong problem-solving, communication, and teamwork skills, seeking an entry-level software development role to contribute to real-world projects and grow professionally</span>
            <div className="skillBars">
                <div className="skillBar">
                    <img src={UIDesign} alt="UIDesign" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>FullStack Development</h2>
                        <p>Build scalable web applications using modern technologies like React,
    Node.js, and databases. Handle both frontend and backend efficiently.</p>
                    </div>
                </div>
                <div className="skillBar">
                    <img src={WebDesign} alt="WebDesign" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Website Design</h2>
                        <p> Create responsive and visually appealing websites with modern UI/UX
      principles, ensuring a smooth user experience across all devices.</p>
                    </div>
                </div>
                <div className="skillBar">
                    <img src="https://cdn-icons-png.flaticon.com/512/6997/6997662.png" alt="AppDesign" className="skillBarImg" />
                    <div className="skillBarText">
                        <h2>Communication Skills</h2>
                        <p>Strong verbal and interpersonal communication skills with the ability to collaborate effectively, present ideas clearly, and build meaningful professional relationships.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;