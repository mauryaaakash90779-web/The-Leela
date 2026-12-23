
const Hotels = () => {
  return (
    <>
      <div className="hotels text-center pt-5 pb-3  ">
        <h2 className="" style={{ color: "#6c757d", fontSize: "37px" }}>
          Luxury Palaces, Hotels & Resorts
        </h2>
      </div>
      <div className="devider text-center ">
        <img src="./divider-img.svg" width={400} alt="" />
      </div>
      <div className="container mt-3 ">
        <div className="row">
        <div className="col-md-4"></div>
        <div className="col-md-4">
          <ul className="list-unstyled d-flex justify-content-between  ">
            <li>
              <a className="nav-link active fs-5 border-bottom border-dark pb-1" href="#">
                All Hotels
              </a>
              {/* <hr className="mt-0 "/> */}
            </li>
            <li>
              <a className="nav-link active fs-5 " href="#">
                Palaces
              </a>
            </li>
            <li>
              <a className="nav-link active fs-5 " href="#">
                Hotels
              </a>
            </li>
            <li>
              <a className="nav-link active fs-5 " href="#">
                Resorts
              </a>
            </li>
          </ul>
        </div>
        <div className="col-md-4"></div>
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="hotel-slider d-flex flex-nowrap gap-4 overflow-auto">

   <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./the-leela-palace-bengaluru-dcaeaee25847.jpg" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title  w-50 mx-auto" style={{ color: "#6c757d", fontSize: "22px" }}>The Leela Palace
Bengaluru</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./the-leela-palace-chennai-v1-48cf8de6061d.jpg" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title  mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"160px" }}>The Leela Palace
Chennai</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./the-leela-palace-jaipur-v1-9eca94be676b.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title   mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"160px" }}>The Leela Palace
Jaipur</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./the-leela-palace-new-delhi-v1-578827a69c3a.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title   mx-auto" style={{ color: "#6c757d", fontSize: "22px" ,width:"160px"}}>The Leela Palace
New Delhi</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./udai-d347040f370e3c55.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title  mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"160px" }}>The Leela Palace
Udaipur</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./bharatiya-city-bengaluru-560x535-3c09030a8fc6f844.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title  mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"170px" }}>The Leela Bhartiya
City Bengaluru</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./convention-8fa88a33-fec499e849352454.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"220px" }}>The Leela Ambience
Convention Hotel Delhi</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./560-x-535-3-ef35eb6c86b092d2.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title  mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"160px" }}>The Leela
Gandhinagar</h5>
      </div>
    </div>
  </div>
  <div className="hotel-card">
    <div className="card rounded-0  " style={{borderColor:"rgb(224, 196, 116)",backgroundColor:"#fffcf6"}}>
      <img src="./gurugram-4e7a6d78-79b8f0f0012c3ccb.avif" className="card-img-top rounded-0" alt="..."/>
      <div className="card-body  text-center">
        <h5 className="card-title  mx-auto" style={{ color: "#6c757d", fontSize: "22px",width:"290px" }}>The Leela Ambience
Gurugram Hotel & Residences</h5>
      </div>
    </div>
  </div>
</div>
        </div>
      </div>
    </>
  );
};

export default Hotels;
