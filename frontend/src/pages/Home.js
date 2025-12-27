import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/Home.css";

function Home() {
 
  const navigate = useNavigate();
  return (
  <>
  
      <div className="heading">
        <h1>FARMER INFORMATION SYSTEM</h1>
      </div>
      <p className="discription1">
        The Farmer Information System is a digital platform designed to provide farmers with easy
        access to <br/>essential information and services related to agriculture. The system aims to
        improve productivity, reduce<br/> losses, and enhance decision-making by delivering timely
        and accurate data about crops, weather, market<br/> prices, government schemes, and expert advice.
      </p>
      <button className="btn1"onClick={()=>navigate("/login")} >
        <b>View</b>
      </button>
   </>
  );
}

export default Home;
