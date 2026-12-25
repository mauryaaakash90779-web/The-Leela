
const FAQs = () => {
  return (
      <div className="container-fluid px-5 mt-5 mb-5">

        <h2 className="text-secondary fs-1" >
          FAQs
        </h2>

        <p className="text-secondary mb-4">
          Find answers to your frequently asked questions
        </p>

        <div className="d-flex flex-wrap gap-2 mb-4 faq-btn">

          <button className="btn btn-sm rounded-pill px-4  text-white">
            Stay
          </button>

          <button className="btn btn-sm rounded-pill px-4 border border-warning">
            Experiences & Wellness
          </button>

          <button className="btn btn-sm rounded-pill px-4 border border-warning">
            Dining
          </button>

          <button className="btn btn-sm rounded-pill px-4 text-dark border">
            Reservations & Support
          </button>

          <button className="btn btn-sm rounded-pill px-4 border border-warning">
            Events & Celebrations
          </button>

          <button className="btn btn-sm rounded-pill px-4 border border-warning">
            Offers & Loyalty
          </button>

          <button className="btn btn-sm rounded-pill px-4 border border-warning">
            Brand
          </button>

        </div>
    {/* FAQ Questions */}
<div className="d-flex flex-column gap-2">

  <div className="bg-light border shadow-sm p-3 d-flex justify-content-between align-items-center">
    <span>What sets a stay at The Leela Palaces, Hotels & Resorts apart from other luxury hotels?</span>
    <i className="fa-solid fa-chevron-down"></i>
  </div>

  <div className="bg-light border shadow-sm p-3 d-flex justify-content-between align-items-center">
    <span>Are The Leela hotels a good option for families travelling together?</span>
    <i className="fa-solid fa-chevron-down"></i>
  </div>

  <div className="bg-light border shadow-sm p-3 d-flex justify-content-between align-items-center">
    <span>What makes The Leela a special choice for a romantic getaway or honeymoon?</span>
    <i className="fa-solid fa-chevron-down"></i>
  </div>

  <div className="bg-light border shadow-sm p-3 d-flex justify-content-between align-items-center">
    <span>Does The Leela provide butler service for guests?</span>
    <i className="fa-solid fa-chevron-down"></i>
  </div>

  <div className="bg-light border shadow-sm p-3 d-flex justify-content-between align-items-center">
    <span>In which key destinations across India can I find a Leela property?</span>
    <i className="fa-solid fa-chevron-down"></i>
  </div>

</div>

      </div>
  )
}

export default FAQs