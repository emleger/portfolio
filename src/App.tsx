import bikeImg from './assets/bike.jpg'
import './App.css'
import Resume from './Resume.tsx'


function App() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={bikeImg} className="base" alt="" />
        </div>
        <div>
          <p>
            This is where I will put interesting things, honest.
          </p>
          <br/>
          <p>
            For now, here's a resume.
          </p>
        </div>
      </section>
      <article id="resume">
        <div >
          <Resume />
        </div>
      </article>
    </>
  )
}

export default App
