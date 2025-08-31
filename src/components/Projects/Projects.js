import React from 'react';
import { Element } from 'react-scroll';
import Proj from '../Proj/Proj';
import "./Projects.css"

const Projects = () => {
  const project = [
    {
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0lwWYH6WBBHndbViMyDTNrowcBVzok7g6QA&s",
        title:"PCOS DETECTION FROM ULTRASOUND IMAGES USING MACHINE LEARNING AND PERSONALIZED DIET RECOMMENDATION ",
        desc:"Built a PCOS detection model (93% accuracy) using ultrasound images with integrated diet recommendations.",
        link:"https://drive.google.com/file/d/1qtnRBwJhUq9cClz9ZPUUdB3n_PPdT2FG/view?usp=drive_link"
    },
    {
        img:"https://pub.mdpi-res.com/electronics/electronics-12-01520/article_deploy/html/images/electronics-12-01520-ag.png?1679572006",
        title:"ELECTROMYOGRAPHIC PATTERNS OF MUSCLE ACTIVATION: A COMPREHENSIVE REVIEW OF ATHLETIC AND NON-ATHLETIC ADAPTATIONS",
        desc:"Reviewed EMG patterns to compare athlete and non-athlete muscle adaptations for training optimization and injury prevention.",
        link:"https://docs.google.com/document/d/15hst6PdzPchDuUyWhV-4615bxPpmqbqC/edit?usp=sharing&ouid=107486722307252593927&rtpof=true&sd=true"
    },
    {
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSMVn4p439snFuJnXJ5k4JRZXrd5GLdZI1tA&s",
        title:"EFFECT OF SMOKING ON PERIPHERAL VASCULATURE BASED ON INFRARED IMAGING",
        desc:"Used infrared imaging to compare smokers and non-smokers, showing higher extremity temperatures in short-term smokers.",
        link:"https://drive.google.com/file/d/1smg4HpxGBdhz-CbanjEb0ih91DpNv4R8/view?usp=drive_link"
    },
    
    ];

    return (
    <Element className='projects' id='projects'>
        <h1>PROJECTS</h1>
        <p>Here are some of my projects</p>
        <div className='projects_'>
        {project.map((proj, index) => {
            return (
            <Proj
                key={index}
                img={proj.img}
                title={proj.title}
                desc={proj.desc}
                link={proj.link}
            />
        );
    })}
    </div>
    </Element>
    );
};

export default Projects;
