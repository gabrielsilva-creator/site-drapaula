import {
  FaWhatsapp,
  FaInstagram,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./Contato.css";


function Contato(){

  return(

    <section 
      className="contato" 
      id="contato"
      data-aos="fade-up"
    >


      <div className="contato-titulo">

        <h2>
          Agende sua consulta
        </h2>


        <p>
          Entre em contato com a Dra. Paula Masteghuini
          e marque sua avaliação em Mogi das Cruzes.
        </p>


      </div>




      <div className="contato-box">



        <div className="contato-item">

          <FaWhatsapp />

          <div>

            <h3>
              WhatsApp
            </h3>

            <p>
              (11) 95030-1202
            </p>

          </div>

        </div>




        <div className="contato-item">

          <FaInstagram />

          <div>

            <h3>
              Instagram
            </h3>

            <p>
              @dra.paulamasteghuini
            </p>

          </div>

        </div>




        <div className="contato-item">

          <FaPhone />

          <div>

            <h3>
              Telefone
            </h3>

            <p>
              (11) 95030-1202
            </p>

          </div>

        </div>




        <div className="contato-item">

          <FaMapMarkerAlt />

          <div>

            <h3>
              Rua Braz Cubas, 251
            </h3>

            <p>
              Centro - Mogi das Cruzes - SP
            </p>

          </div>

        </div>



      </div>





      <a

        className="botao-whatsapp"

        href="https://wa.me/5511950301202"

        target="_blank"

        rel="noreferrer"

      >

        <FaWhatsapp />

        Fale pelo WhatsApp

      </a>




    </section>

  )

}


export default Contato;