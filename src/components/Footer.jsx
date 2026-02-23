import react from "react";
import "./Footer.css"
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { TbCircleLetterC } from "react-icons/tb";



 function Footer(){
    return(
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-left">
                    <h2 className="logo">Elena Grace</h2>
                    <p>capturing love stories with elegance and artistery. creating timeless memories that you'll treasure forever</p>
                    
                         <div className="soici-icons"> 
                         <i className=""><FaInstagram /></i> 
                    <i className=""><FaFacebook /></i>
                         

                         </div>
                </div>
                <div className="footer-middle">
                    <h3>quick links</h3>
                    <ul>
                        <li>home</li>
                        <li>AboutUs</li>
                        <li>service</li>
                        <li>portfolio</li>
                    </ul>
                </div>
                <div className="footer-right">
                    <h3>contact info</h3>
                    <p>hello@elenagrace.com</p>
                    <p>(555) 123-4567</p>
                    <p>san fransisco,ca</p>
                </div>
            </div>
            <hr/>
            <p className="copyright">
                <TbCircleLetterC />
2024 Elena Grace photography.All rights reserved
                
            </p>
        </footer>
    )
 }
 export default Footer;