import mypic from './assets/mypic.png'
import linkedin from './assets/linkedin.png'
import github from './assets/github.png'
import insta from './assets/insta.png'
import './App.css'

function App() {


  return (
    <>
      <div className='content'>

      
        <div >
          <a target="_blank">
            <img src={mypic} className="logo react" alt="Muhammed Shebin" />
          </a>
        
        </div>
        
        
          <div className="intro" >
            <h1 ><i>ABOUT ME</i></h1>
            
            <h2><i>Muhammed Shebin</i></h2>
            
            <p> 
            A first-year Computer Science student at GEC Sreekrishnapuram with a passion for building solutions with code.
            <br></br>
            I'm currently exploring Python and the fundamentals of web development.
            </p>
          </div>
      </div>

      <div className="experience" >
        <h1 ><i>EXPERIENCE</i></h1>
        <div className="body">
          <p> 
            Currently building a web application using the Django framework to apply and expand my Python skills in a real-world context.
            <br></br>
            This project focuses on understanding backend development principles, including database management and server-side logic.
            <br></br>
            <b>Technologies: Python, Django, HTML, SQLite</b>
          </p>
        </div>
        <a href="https://github.com/eaglsa" target="_blank">
          <img src={github} className="logos" alt="github logo" />
        </a>
      </div>
      <div className="contact" >
        <h1 ><i>CONTACT ME </i></h1>
        <p> 
          Feel free to connect with me on.
        </p>
        <a href="https://www.linkedin.com/in/muhammed-shebin-14755436b/" target="_blank">
          <img src={linkedin} className="logos" alt="linkedin logo" />
        </a>
        <a href="https://www.instagram.com/_muhd.shxx_/" target="_blank">
          <img src={insta} className="logos" alt="instagram logo" />
        </a>
      </div>
      <div>
      <p className="read-the-docs">
       
      </p>
      </div>
    </>
  )
}

export default App
