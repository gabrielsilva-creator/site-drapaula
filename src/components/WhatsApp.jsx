import { FaWhatsapp } from "react-icons/fa";

import "./WhatsApp.css";


function WhatsApp(){

  return(

    <a

      className="whatsapp-float"

      href="https://wa.me/5511950301202"

      target="_blank"

      rel="noreferrer"

      aria-label="Conversar pelo WhatsApp"

    >

      <FaWhatsapp />

    </a>

  )

}


export default WhatsApp;