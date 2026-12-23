
const Footer = () => {
  return (
    <footer className="leela-footer mt-5">
      <section className="container-fluid px-5 py-5">
        <div className="row">
          <div className="col-md-3 mb-4 nav-link-effect">
            <p><a href="#">About Us</a></p>
            <p><a href="#">The Leela Magazine</a></p>
            <p><a href="#">Press Room</a></p>
            <p><a href="#">Gift Card</a></p>
            <p><a href="#">Connoisseur Club</a></p>
          </div>
          <div className="col-md-3 mb-4 nav-link-effect">
            <p><a href="#">Awards</a></p>
            <p><a href="#">Careers</a></p>
            <p><a href="#">Manage Reservations</a></p>
            <p><a href="#">Best Rate Guarantee</a></p>
            <p><a href="#">Mahatma Mandir Convention and Exhibition Centre</a></p>
          </div>
          <div className="col-md-3 mb-4 nav-link-effect">
            <p><a href="#">Sustainability</a></p>
            <p><a href="#">Travel Diaries</a></p>
            <p><a href="#">Loyalty</a></p>
            <p><a href="#">Contact Us</a></p>
          </div>

          <div className="col-md-3 mb-4">

            <h4>Subscribe to Newsletter</h4>

            <div className="newsletter d-flex mt-3">
              <input
                type="email"
                placeholder="Enter your email id"
                className="form-control"
              />

              <button className="btn text-dark subscribe-btn rounded-0 px-4">
                Subscribe
              </button>
            </div>

            <h4 className="mt-4">Follow Us</h4>

            <div className="social-icons d-flex gap-3 mt-3">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
              <a href="#"><i className="fab fa-facebook"></i></a>
              <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>

          </div>

        </div>

        <div className="investor-links mt-4 pt-4">
          <span>Investors: </span>
          <a href="#">Leela Palaces Hotels & Resorts Limited (Equity)</a>
          <a href="#">Moonburg Power Private Limited (Debt)</a>
          <a href="#">Tulsi Palace Resort Private Limited (Debt)</a>
          <a href="#">Investor Queries & Grievance</a>
        </div>
        <div className="footer-bottom d-flex justify-content-between flex-wrap mt-4 pt-3">

          <p>
            ©2026 The Leela Palaces, Hotels and Resorts. All Rights Reserved.
          </p>

          <div className="footer-legal nav-link-effect">
            <a href="#">Privacy Policy</a>
            <a href="#">Legal</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Change Cookie Preferences</a>
            <a href="#">Security Alert</a>
          </div>

        </div>

      </section>

    </footer>
  )
}

export default Footer