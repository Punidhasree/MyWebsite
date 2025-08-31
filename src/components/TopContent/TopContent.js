import React from 'react'
import {Link} from 'react-scroll'
import "./TopContent.css"

const TopContent = () => {
  return (
    <div className='topcontent'>
        <div className='topcontent_container'>
            <h1>Punidha Sree S</h1>
            <p>I’m a passionate Engineer turned IT enthusiast, intersted in Cloud </p>
            <p> and Data-driven solutions. I enjoy solving real-world problems with technology and </p>
            <p> continuous learning. My goal is to build impactful solutions that bridge innovation and human needs.</p>
            <a href='https://drive.google.com/file/d/1k6Ctq33x7hICI9xiBgW_fOL6uo8rRm0l/view?usp=drive_link'>
                <button className='downloadbutton'>Download Resume</button>
            </a>
            <Link to='projects' smooth={true} duration={500}>
                <button className='workbutton'>My Work</button>
            </Link>

        </div>

    </div>
  )
}

export default TopContent