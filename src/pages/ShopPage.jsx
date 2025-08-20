import React from 'react'
import Header from '../components/Header'
const ShopPage = () => {
  return (
       <> 
       <Header/>
      <div className="container my-5">
      <div className="row align-items-center shadow p-4 rounded bg-light">
        {/* Left Side Image */}
        <div className="col-md-6 text-center">
          <img
            src="images.png"
            alt="Working"
            className="img-fluid rounded"
          />
        </div>

        {/* Right Side Text */}
        <div className="col-md-6 d-flex justify-content-center align-items-center">
          <h2 className="fw-bold text-dark">Currently Working On</h2>
        </div>
      </div>
    </div>
    </>
  )
}

export default ShopPage