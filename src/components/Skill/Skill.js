import React from 'react'
import { Element } from 'react-scroll'
import skill from "../../assets/skill.jpg"
import "./Skill.css"
import LinearProgress from '@mui/material/LinearProgress';


const Skill = () => {
  return (
    <div>
        <Element className='skill' name='skills'>
            <div className='skill_img'>
                <img src={skill} alt='' />
            </div>
            <div className='skill_text'>
                <h2>SKILLSET</h2>
                <div className='skill_skillset'>
  <h5>Amazon Web Services</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={75} />
  </div>
</div>


<div className='skill_skillset'>
  <h5>Python</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={70} />
  </div>
</div>

<div className='skill_skillset'>
  <h5>HTML, CSS</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={60} />
  </div>
</div>

<div className='skill_skillset'>
  <h5>PowerBI</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={65} />
  </div>
</div>


<div className='skill_skillset'>
  <h5>Git , GitHub actions , Linux</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={70} />
  </div>
</div>

<div className='skill_skillset'>
  <h5>Networking</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={65} />
  </div>
</div>

<div className='skill_skillset'>
  <h5>SQL</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={70} />
  </div>
</div>

<div className='skill_skillset'>
  <h5>Machine Learning</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={60} />
  </div>
</div>

<div className='skill_skillset'>
  <h5>React</h5>
  <div className='skill_slider skill_slider1'>
    <LinearProgress variant="determinate" value={30} />
  </div>
</div>


            </div>

        </Element>
    </div>
  )
}

export default Skill