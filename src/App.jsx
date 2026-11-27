import './style.css'

function App() {
  return (
    <div className="overflow-x-hidden font-sans bg-gray-50 text-gray-800">
      {/* Header & Navbar */}
      <header className="hero-section relative bg-cover bg-center h-screen">
          <nav className="navbar navbar-expand-lg navbar-dark bg-transparent pt-4">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            
                  {/* Brand logo (mad.png) */}
                  <a className="text-center" href="#">
                      <img src="/assets/mad.png" alt="Logo" width="45" className="mb-1 mx-auto" />
                  </a>
            
                  {/* Nav links */}
                  <div className="hidden md:flex items-center justify-center space-x-6 font-bold">
                      <a className="text-white hover:text-green-300 transition mx-3" href="#">Home</a>
                      <a className="text-white hover:text-green-300 transition mx-3" href="#">About</a>
                      <a className="text-white hover:text-green-300 transition mx-3" href="#">Affairs</a>
                      <a className="text-white hover:text-green-300 transition mx-3" href="#">Subject</a>
                  </div>

                  {/* Logout btn */}
                  <a href="#" className="text-white font-weight-bold px-6 py-2 rounded-full font-bold shadow-md transition" style={{ backgroundColor: '#e76f51' }}>Log out</a>
              </div>
          </nav>

          {/* Hero text box */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="hero-text-box">
                  Always laugh when you can, it is free medicine
              </div>
          </div>
      </header>

      {/* Clinic Info Section */}
      <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-4">
              <h2 className="section-title text-green-600 font-bold text-3xl">School clinic</h2>
        
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left mt-12">
                  {/* Clinic composition image */}
                  <div className="mb-4 text-center">
                      <img src="/assets/compo.png" className="w-full rounded-lg shadow-md mx-auto" alt="School Clinic Services" />
                  </div>
            
                  {/* Clinic text content */}
                  <div>
                      <h4 className="text-green-600 font-bold text-2xl mb-4">The school clinic services</h4>
                      <p className="text-gray-500 leading-relaxed">
                          Conducting periodic checks for students. Implementing vaccination programs to prevent diseases, according to the instructions of the Ministry of Health. Follow-up of sick cases and contact with parents to attend if the case requires. Providing a healthy environment in the school community.
                      </p>
                  </div>
              </div>
          </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-16 text-white" style={{ backgroundColor: '#5ea992' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h3 className="text-3xl font-bold mb-12">Don't Hesitate to be in Touch</h3>
        
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Service Card 1 */}
                  <div className="card service-card bg-white text-gray-800 text-center p-4 rounded-2xl shadow-lg flex flex-col justify-between">
                      <img src="/assets/s1.png" className="card-img-top p-3 w-full h-48 object-contain mx-auto" alt="First Aids" />
                      <div className="card-body p-0 mt-4">
                          <h5 className="card-title text-lg font-bold" style={{ color: '#5ea992' }}>First Aids</h5>
                          <p className="card-text text-sm text-gray-500 mt-2 px-2">Providing general safety and first aid supplies. Conducting the necessary first aid and referring emergency cases.</p>
                      </div>
                  </div>

                  {/* Service Card 2 */}
                  <div className="card service-card bg-white text-gray-800 text-center p-4 rounded-2xl shadow-lg flex flex-col justify-between">
                      <img src="/assets/s2.png" className="card-img-top p-3 w-full h-48 object-contain mx-auto" alt="Health education" />
                      <div className="card-body p-0 mt-4">
                          <h5 className="card-title text-lg font-bold" style={{ color: '#5ea992' }}>Health education</h5>
                          <p className="card-text text-sm text-gray-500 mt-2 px-2">Conducting awareness and educational lectures on public health and the importance of eating healthy foods.</p>
                      </div>
                  </div>

                  {/* Service Card 3 */}
                  <div className="card service-card bg-white text-gray-800 text-center p-4 rounded-2xl shadow-lg flex flex-col justify-between">
                      <img src="/assets/s3.png" className="card-img-top p-3 w-full h-48 object-contain mx-auto" alt="Dental Health" />
                      <div className="card-body p-0 mt-4">
                          <h5 className="card-title text-lg font-bold" style={{ color: '#5ea992' }}>Dental Health and Safety</h5>
                          <p className="card-text text-sm text-gray-500 mt-2 px-2">Do a regular dental checkup. Spreading awareness and promoting healthy behavior among students.</p>
                      </div>
                  </div>

                  {/* Service Card 4 */}
                  <div className="card service-card bg-white text-gray-800 text-center p-4 rounded-2xl shadow-lg flex flex-col justify-between">
                      <img src="/assets/s4.png" className="card-img-top p-3 w-full h-48 object-contain mx-auto" alt="Student insurance" />
                      <div className="card-body p-0 mt-4">
                          <h5 className="card-title text-lg font-bold" style={{ color: '#5ea992' }}>Student insurance</h5>
                          <p className="card-text text-sm text-gray-500 mt-2 px-2">The doctor or nurse handles simple ambulance cases, while the student is transferred to the hospital if necessary.</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Doctors Team */}
      <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center text-center">
                  <div className="mx-auto mb-4">
                      <img src="/assets/Group 182.png" className="w-[180px] mx-auto" alt="Doctor" />
                  </div>
                  <div className="mx-auto mb-4">
                      <img src="/assets/Group 182.png" className="w-[180px] mx-auto" alt="Doctor" />
                  </div>
                  <div className="mx-auto mb-4">
                      <img src="/assets/Group 182.png" className="w-[180px] mx-auto" alt="Doctor" />
                  </div>
                  <div className="mx-auto mb-4">
                      <img src="/assets/Group 182.png" className="w-[180px] mx-auto" alt="Doctor" />
                  </div>
              </div>
          </div>
      </section>

      {/* Footer */}
      <footer className="custom-footer text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
                  {/* About widget */}
                  <div className="mb-4 text-center md:text-left">
                      <h5 className="font-bold text-lg mb-3">Madrasty</h5>
                      <p className="text-sm text-light leading-relaxed">The Best collection of international schools For All Student In All different Ages From six years to 15 years.</p>
                  </div>
            
                  {/* Links block 1 */}
                  <div className="mb-4">
                      <h6 className="text-yellow-400 font-semibold mb-3">Student</h6>
                      <a href="#" className="footer-link">Result</a>
                      <a href="#" className="footer-link">Exams</a>
                      <a href="#" className="footer-link">Quizzes</a>
                      <a href="#" className="footer-link">Courses</a>
                  </div>

                  {/* Links block 2 */}
                  <div className="mb-4">
                      <h6 className="text-yellow-400 font-semibold mb-3">News</h6>
                      <a href="#" className="footer-link">Uniform</a>
                      <a href="#" className="footer-link">Chapters</a>
                      <a href="#" className="footer-link">Tables</a>
                  </div>

                  {/* Contact info */}
                  <div className="mb-4">
                      <h6 className="text-yellow-400 font-semibold mb-3">Contact</h6>
                      <p className="text-sm mb-1">2033500394</p>
                      <p className="text-sm">Or32@Yahoo.com</p>
                  </div>
              </div>
          </div>
      </footer>
    </div>
  )
}

export default App
