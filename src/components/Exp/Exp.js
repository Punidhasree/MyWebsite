import React from 'react'
import { Element } from 'react-scroll'
import ExpB from '../ExpB/ExpB'
import './Exp.css'
const Exp = () => {
  return (
    <Element className='exp' id='exp'>
        <h1>EXPERIENCE</h1>
        <div className='exp_info'>
            <ExpB number="Embedded Intern" title="Gained hands-on experience in embedded systems with a focus on C programming in CodeBind Technologies." style={{backgroundColor:"rgb(0, 255, 89)"}}/>
            <ExpB number="Biomed Intern" title="Learned workflow optimization and teamwork in a hospital environment in Saveetha Hospital" style={{backgroundColor:"#BCD004"}}/>
            <ExpB number="AWS re/start Program" title="Gaining hands-on experience in cloud computing, networking, security, and AWS services." style={{backgroundColor:"rgb(0, 255, 89)"}}/>            
        </div>
    </Element>
  )
}

export default Exp