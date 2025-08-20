import React from 'react'
import Header from '../components/Header'
const BlogPage = () => {
  return (
        <>
        <Header/>
    <div>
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
          <h2 className="fw-bold text-dark">WORK IN PROGRESS</h2>
        </div>
      </div>
    </div>
    </div>
    </>
  )
}

export default BlogPage
