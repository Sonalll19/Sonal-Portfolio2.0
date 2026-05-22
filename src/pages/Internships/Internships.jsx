import React from 'react'
import itnet from "../../assets/itnet.png"
import kavin from "../../assets/kavin.png"

import itnet_certificate from "../../assets/itcertificate.pdf"
import itnet_complete from "../../assets/sonalitcomplete.pdf"
import itnet_lor from "../../assets/sonalitlor.pdf"
import itnet_confrim from "../../assets/sonalitconfrim.pdf"

import kavin_certificate from '../../assets/kavincertificate.pdf'
import kavin_confirm from '../../assets/kavinconfirm.pdf'
import kavin_complete from '../../assets/kavincomplete.pdf'
import kavin_lor from '../../assets/kavinlor.pdf'
import { useNavigate } from 'react-router-dom'


const Internships = () => {
  const navigate= useNavigate();
  return (
    <div className="page">
    
          <button className="back-btn" onClick={() => navigate(-1)}>
            ⬅ Back
          </button>
    
          <h1 className="page-title">Internships</h1>
    
          <div className="wrapper">
            <div className="container">
    
              {/* Certificate 1 */}
              <div className="card">
                <img src={itnet} alt="certificate" />
                <h3>IT-NetworkZ</h3>
                <p>Confirmation Letter For IT Internship</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(itnet_confrim)}>
                    View
                  </button>
    
                  <a href={itnet_confrim} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
              {/* Certificate 2 */}
              <div className="card">
                <img src={itnet} alt="" />
                <h3>IT-NetworkZ</h3>
                <p>Completion Letter of Intenship</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(itnet_complete)}>
                    View
                  </button>
    
                  <a href={itnet_complete} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
                        {/* Certificate 3 */}
              <div className="card">
                <img src={itnet} alt="" />
                <h3>IT-NetworkZ</h3>
                <p>Letter Of Recommendation</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(itnet_lor)}>
                    View
                  </button>
    
                  <a href={itnet_lor} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
                        {/* Certificate 4 */}
              <div className="card">
                <img src={itnet} alt="" />
                <h3>IT-NetworkZ</h3>
                <p>Certificate Of Achievement</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(itnet_certificate)}>
                    View
                  </button>
    
                  <a href={itnet_certificate} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
                        {/* Certificate 6 */}

                        <div className="card">
                <img src={kavin} alt="certificate" />
                <h3>Kavin India</h3>
                <p>Confirmation Letter For IT Internship</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(kavin_confirm)}>
                    View
                  </button>
    
                  <a href={kavin_confirm} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>

               {/* Certificate 6 */}

                        <div className="card">
                <img src={kavin} alt="certificate" />
                <h3>Kavin India</h3>
                <p>Completion Letter For IT Internship</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(kavin_complete)}>
                    View
                  </button>
    
                  <a href={kavin_complete} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>

               {/* Certificate 7 */}

                        <div className="card">
                <img src={kavin} alt="certificate" />
                <h3>Kavin India</h3>
                <p>Letter Of Recommendation</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(kavin_lor)}>
                    View
                  </button>
    
                  <a href={kavin_lor} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>

               {/* Certificate 8 */}

                        <div className="card">
                <img src={kavin} alt="certificate" />
                <h3>Kavin India</h3>
                <p>Certificate Of Achievement</p>
    
                <div className="btn-group">
                  <button onClick={() => window.open(kavin_certificate)}>
                    View
                  </button>
    
                  <a href={kavin_certificate} download>
                    <button>Download</button>
                  </a>
                </div>
              </div>
    
        
    
            </div>
          </div>
    
        </div>
  )
}

export default Internships