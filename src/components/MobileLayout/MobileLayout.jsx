import './MobileLayout.css'

function MobileLayout({ children }) {
  return (
    <div className="wrapper">
      <div className="phone">
        {children}
      </div>
    </div>
  )
}

export default MobileLayout
