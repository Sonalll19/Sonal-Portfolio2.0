import React from 'react';
import './intro.css';
import bg from '../../assets/sonalprofile1.png';
import btnImg from '../../assets/hireme.png';
import { Link } from 'react-scroll';
import resume from "../../assets/Sonal_Resume.pdf"

const Intro = () => {
    return (
        <section id="intro">
            <div className="introContent">
                <span className="hello">Hello,</span>
                <span className="introText">I'm <span className="introName">Sonal</span> <br /> <span className="introName">Tech Enthusiast</span></span>
                <p className="introPara">
BCA Student with a passion for coding and software development.<br />
Seeking opportunities to apply my analytical and programming skills<br />
to build efficient and impactful solutions.
</p>
                <Link><button className="btn" onClick={() => window.open(resume)}><img src={btnImg} alt="Hire" className='btnImg'/> Hire Me</button></Link>
            </div>
            <img src={bg} alt="Profile" className="bg" />
        </section>
    );
}

export default Intro;