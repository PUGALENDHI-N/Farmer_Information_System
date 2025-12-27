import React from "react";
import "../css/info.css";

function Info() {
  return (
    <div className="info-container">
      <h2>Farmer Information System</h2>

      <div className="info-boxes">
       <div className="info-box">
  <h3>Crop Advisory</h3>
  <p>
    Crop advisory helps farmers select the right crops based on soil type,
    climatic conditions, and the season. It provides step-by-step guidance
    to improve crop yield and reduce losses. Farmers receive advice on:
  </p>
  <ul>
    <li><b>Crop Selection:</b> Choosing crops suitable for soil fertility, water availability, and local climate conditions.</li>
    <li><b>Sowing Techniques:</b> Best practices for seed depth, spacing, and planting time to ensure healthy growth.</li>
    <li><b>Irrigation Planning:</b> Guidelines for proper irrigation schedules based on crop type and seasonal rainfall.</li>
   
    <li><b>Storage and Post-Harvest Advice:</b> Proper storage techniques, drying, and transportation to reduce post-harvest losses.</li>
  </ul>
  <p>
    By following crop advisory recommendations, farmers can increase productivity,
    maintain soil health, and ensure sustainable farming practices. It also helps
    reduce financial risks and contributes to better market income.
  </p>
  <a href="https://icar.org.in/en/weather-based-crop-advisory">Learn More</a>
</div>


        <div className="info-box">
          <h3>Weather Updates</h3>
           <p>
    Weather plays a crucial role in farming. Accurate and timely weather updates 
    help farmers make informed decisions about crop management, irrigation, 
    and harvesting. The system provides information on:
  </p>
  <ul>
    <li><b>Rainfall Forecast:</b> Daily and weekly rainfall predictions to plan sowing and irrigation.</li>
    <li><b>Temperature:</b> Maximum and minimum temperatures to protect sensitive crops from heat stress or frost.</li>
    
    <li><b>Drought or Water Shortage Alerts:</b> Advanced notice to manage irrigation and water resources efficiently.</li>
    <li><b>Seasonal Climate Trends:</b> Long-term climate information to decide which crops are suitable for the upcoming season.</li>
  </ul>
  <p>
    By following these weather updates, farmers can reduce crop losses, optimize 
    water usage, and protect their yield from unexpected weather changes. 
    This improves productivity and ensures food security.
  </p>
           <a href="https://www.accuweather.com/en/in/coimbatore/206673/weather-forecast/206673">Learn More</a>
        </div>

        <div className="info-box">
          <h3>Market Prices</h3>
            <p>
    Market price information is essential for farmers to make informed decisions 
    about when and where to sell their produce. By knowing the current rates, 
    farmers can maximize their profits and reduce exploitation by middlemen. Key points include:
  </p>
  <ul>
    <li><b>Current Local Market Rates:</b> Daily updates on the prices of various crops in nearby markets.</li>
    <li><b>Comparison Across Markets:</b> Helps farmers choose the best market to sell their produce for higher returns.</li>
   
    <li><b>Wholesale vs Retail Prices:</b> Understanding the difference helps farmers negotiate better deals.</li>
   
    <li><b>Digital Market Platforms:</b> Guidance on online marketplaces or e-NAM (National Agriculture Market) to sell produce directly.</li>
  </ul>
  <p>
    By using market price information effectively, farmers can sell their crops 
    at the right time, avoid losses due to price drops, and achieve better income 
    and financial stability.
  </p>
           <a href="https://www.vfpck.org/market_price.asp">Lern More</a>
        </div>

        <div className="info-box">
          <h3>Government Schemes</h3>
          <p>
    The government offers a variety of programs and support systems to help farmers 
    improve productivity, reduce risks, and increase income. These schemes provide 
    financial, technical, and advisory support. Key aspects include:
  </p>
  <ul>
    
    <li><b>Subsidies:</b> Financial assistance on seeds, fertilizers, irrigation systems, and farming equipment to reduce costs.</li>
    <li><b>Low-Interest Loans:</b> Easy access to credit for purchasing seeds, equipment, or expanding farm operations.</li>
    
    <li><b>Special Schemes for Small & Marginal Farmers:</b> Targeted programs to support small landholders with additional benefits and resources.</li>
  </ul>
  <p>
    By staying informed about these schemes and applying for them, farmers can 
    minimize risks, increase productivity, reduce costs, and secure better income, 
    contributing to sustainable and profitable farming.
  </p>
           <a href="https://services.india.gov.in/service/detail/major-schemes-for-farmers-1">Learn More</a>
        </div>
      </div>
    </div>
  );
}

export default Info;
