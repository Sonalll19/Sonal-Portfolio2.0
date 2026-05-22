
import React from 'react'

import deloitee from "../../assets/deloitte.pdf"
import deloite from "../../assets/deloittee.png"
import javau from "../../assets/sonaljava.pdf"
import js from "../../assets/sonaljs.pdf"
import { useNavigate } from 'react-router-dom'

const Certi = () => {
    const navigate =useNavigate();
  return (
        <div className="page">
    
          <button className="back-btn" onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
    
          <h1 className="page-title">My Certificates</h1>
    
          <div className="wrapper">
            <div className="container">
    
              {/* Certificate 1 */}
              <div className="card">
                <img src={deloite} alt="certificate" />
                <h3>Deloitte</h3>
                <p>Technology Job Simulation</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(deloitee)}>
                    View
                  </button>
    
                  <a href={deloitee} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
              {/* Certificate 2 */}
              <div className="card">
                <img src="https://cdn-icons-png.flaticon.com/512/226/226777.png" alt="" />
                <h3>Java</h3>
                <p>Java Complete Course Using
    Visual Studio Code</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(javau)}>
                    View
                  </button>
    
                  <a href={javau} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
               
                        {/* Certificate 3 */}

                             <div className="card">
                <img src="https://cdn-icons-png.flaticon.com/512/5968/5968292.png" alt="" />
                <h3>JavaScript</h3>
                <p>JavaScript Course</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(js)}>
                    View
                  </button>
    
                  <a href={js} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
      
            </div>
          </div>
    
        </div>
  )
}

export default Certi