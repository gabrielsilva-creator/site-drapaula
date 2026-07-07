import "./Sobre.css";


function Sobre(){

  return(

    <section
      className="sobre"
      id="sobre"
      data-aos="fade-up"
    >


      <div
        className="sobre-image"
        data-aos="fade-right"
      >

        <img

          src="/doutora.jpg"

          alt="Dra. Paula Masteghuini - Cirurgiã-Dentista"

          className="foto-doutora"

        />

      </div>




      <div
        className="sobre-text"
        data-aos="fade-left"
      >


        <h2>
          Sobre a Dra. Paula
        </h2>



        <h3>
          Cirurgiã-Dentista em Mogi das Cruzes
        </h3>



        <p>

          A Dra. Paula Masteghuini atua com odontologia estética e
          Harmonização Orofacial, unindo técnica, planejamento e cuidado
          para proporcionar resultados naturais e personalizados.

        </p>



        <p>

          Cada paciente recebe uma avaliação individualizada, respeitando
          suas características, objetivos e buscando valorizar sua beleza
          de forma segura e equilibrada.

        </p>




        <div className="infos">


          <div>
            <strong>✓</strong>
            Harmonização Orofacial
          </div>


          <div>
            <strong>✓</strong>
            Botox e preenchimentos faciais
          </div>


          <div>
            <strong>✓</strong>
            Atendimento humanizado
          </div>


        </div>


      </div>


    </section>

  )

}


export default Sobre;