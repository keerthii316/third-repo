import react from "react";
import "./Services.css"
import pic1 from "../assets/pic1.jpg"
import engagement from "../assets/engagement.jpg"
import pic3 from "../assets/pic3.jpg"
 function Services (){
    return(
    
<div className="services">
    <h2>Our Services</h2>
    <p className="subtitle">
        compressive wedding photography packages tailored to your special day
    </p>
    <div className="card-container">
        <div className="card">
            <img src={pic1}/>
            <div className="card-content">
                <h4>full wedding day coverage</h4>
                <p>complete ceremony coverage capturing every precious moment from
                    pre[reation tp the forst kiss as newlyweds]
                </p>
                <ul>
                    <li>8-10 hours of coverage</li>
                    <li>ceremony and reception photography</li>
                    <li>getting ready and detail shorts</li>
                    <li>online gallery delivary</li>
                </ul>
                <h4>starting at $2,500</h4>
                <button>learn more</button>
            </div>
            
        </div>
        <div className="card">
            <img src={engagement}/>
            
            <div className="card-content">
                
                <h4>engagement sessions</h4>
                <p>
                    celebrate your love story with a romantic engagement sesions.
                    perfect for save-the date cards and wedding websites
                </p>
                <ul>
                    <li>1-2 hour sessions</li>
                    <li>location consulation</li>
                    <li>50++ edited images</li>
                    <li>high-resulution downloads</li>
                </ul>
                <h4>starting $ edited</h4>
                <button>learn more</button>
            </div>
        </div>
        <div className="card">
            <img src={pic3}/>
            <div className="card-content">
                <h4>destination weddings</h4>
                <p>
                    planning a wedding in a beautiful distination? we love to travel
                    and would be honoured to documnet your special day
                    
                </p>
                <ul>
                <li>all-day coverage</li>
                <li>travel coordination</li>
                <li>location scouting</li>
                <li>extended gallary</li>
                </ul>
                <h4> starting at $3,500</h4>
                <button>learn more</button>
            </div>
        </div>

    </div>
</div>
    )      
}
export default Services;