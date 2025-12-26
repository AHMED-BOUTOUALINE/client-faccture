import './LoadingAnimation.css'

function LoadingAnimation() {
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="logo-container">
          <div className="logo-circle">
            <div className="logo-inner"></div>
          </div>
          <div className="logo-text">
            <span className="text-main">Gestion</span>
            <span className="text-sub">Clients & Factures</span>
          </div>
        </div>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  )
}

export default LoadingAnimation

