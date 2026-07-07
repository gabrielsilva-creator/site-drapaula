import {
  FaTooth,
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./Footer.css";


function Footer(){

  return(

    <footer className="footer">


      <div className="footer-container">


        <div className="footer-logo">

          <FaTooth />

          <h2>
            Dra. Paula Masteghuini
          </h2>

          <p>
            Cirurgiã-Dentista
            <br/>
            Harmonização Orofacial
            <br/>
            Mogi das Cruzes - SP
          </p>

        </div>



        <div className="footer-links">

          <h3>
            Contato
          </h3>


          <a
            href="https://wa.me/5511950301202"
            target="_blank"
          >

            <FaWhatsapp />

            WhatsApp

          </a>



          <a
            href="https://instagram.com/dra.paulamasteghuini"
            target="_blank"
          >

            <FaInstagram />

            Instagram

          </a>



          <p>

            <FaMapMarkerAlt />

            Mogi das Cruzes - SP

          </p>


        </div>




        <div className="footer-info">


          <h3>
            Atendimento
          </h3>


          <p>
            Avaliações personalizadas
          </p>


          <p>
            Harmonização Orofacial
          </p>


          <p>
            Botox e preenchimentos faciais
          </p>


          <p>
            CRO: adicionar
          </p>


        </div>



      </div>




      <div className="footer-bottom">

        © 2026 Dra. Paula Masteghuini
        <br/>
        Todos os direitos reservados

      </div>



    </footer>

  )

}


export default Footer;