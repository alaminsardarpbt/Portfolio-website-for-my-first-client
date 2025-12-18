import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
    return (
        <div id="about" className='about'>
            <div className="about-title">
                <h1>About Me</h1>
                <img src={theme_pattern} alt="theme pattern" />
            </div>

            <div className="about-section">
                <div className="about-left">
                    <img src={profile_img} alt="profile" />
                </div>

                <div className="about-right">
                    <div className="about-pera">
                        <p>I am a frontend developer passionate about buildingclean and responsive web interfaces.</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam, laboriosam quaerat ullam vero accusantium id repellendus dolorem perferendis, impedit rerum voluptate suscipit odit culpa ab corporis atque incidunt rem minus!</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill"><p>HTML & CSS</p><hr style={{ width: "50%" }} /></div>
                        <div className="about-skill"><p>React JS</p><hr style={{ width: "77%" }} /></div>
                        <div className="about-skill"><p>JavaScript</p><hr style={{ width: "90%" }} /></div>
                        <div className="about-skill"><p>Bootstrap 5</p><hr style={{ width: "50%" }} /></div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>10+</h1>
                    <p>YEARS OF EXPERIENCE</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>90+</h1>
                    <p>PROJECTS COMPLETED</p>
                </div>
                <hr />
                <div className="about-achievement">
                    <h1>15+</h1>
                    <p>HAPPY CLIENTS</p>
                </div>
            </div>
        </div>
    )
}

export default About
