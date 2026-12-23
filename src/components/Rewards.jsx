
const Rewards = () => {
  return (
    <>
    <div className="container">
      <div className="row">
        <div className="col-md-5">
          <div className="hotels text-center pt-5 pb-3  ">
        <h2 className="" style={{ color: "#4d555c", fontSize: "37px" }}>
          Loyalty & Rewards

        </h2>
      </div>
      <div className="devider text-center ">
        <img src="./divider-img.svg" width={450} alt="" />
      </div>
      <p className="para mt-4" style={{ color: "#6c757d"}}>TElevating relationships with extraordinary benefits. As a Leela DISCOVERY member, enjoy up to 20% savings, complimentary breakfast, and DISCOVERY Dollars Rewards.</p>
      <div className="btn rounded-0 px-5 py-2 mt-4 rm-btn me-4 " style={{borderColor:"#d5c28a",}}>
        Sign In
      </div>
      <div className="btn rounded-0 px-5 py-2 mt-4 rm-btn " style={{borderColor:"#d5c28a",}}>
        Enroll Now
      </div>
        </div>
        <div className="col-md-7 ">
          <img className="mt-5 ms-3 " src="./loyalty-program-leela-hotels-edea179c8b2691d1.webp" height={480} width={760} alt="" />
        </div>
      </div>
    </div>
    </>
  )
}

export default Rewards;