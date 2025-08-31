import React from 'react'
import {Element} from 'react-scroll'
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import './Contact.css'

const Contact = () => {
    return (
        
    <Element className='contact' id='contact'>
        <h1>CONTACT</h1>
        <div className='contact_'>
            <p>
                Email : <span>punidhasreesekar@gmail.com</span>
            </p>
            <p>
                GitHub Username : <span>@Punidhasree</span>
            </p>
            <div className='icons'>

                <a href='https://www.instagram.com/_punidha_sree_/'>
                <InstagramIcon />
                </a>
                <a href='https://www.linkedin.com/in/punidha-sree-1503952a8/'>
                <LinkedInIcon />
                </a>
            </div>
            </div>
    </Element>
    )
}

export default Contact