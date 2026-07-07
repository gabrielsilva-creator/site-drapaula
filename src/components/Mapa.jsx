import "./Mapa.css";


function Mapa(){

  return(

    <section
      className="mapa"
      id="localizacao"
      data-aos="fade-up"
    >


      <div
        className="titulo-mapa"
        data-aos="fade-down"
      >

        <h2>
          Onde estamos
        </h2>


        <p>
          Encontre a Dra. Paula Masteghuini em Mogi das Cruzes - SP.
        </p>


      </div>




      <div
        className="mapa-container"
        data-aos="zoom-in"
      >


        <iframe

          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3658.2455967792357!2d-46.19807312388924!3d-23.5236674788258!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cdd813e2a3e099%3A0xc054a7e885659b8a!2sR.%20Braz%20Cubas%2C%20251%20-%20Centro%2C%20Mogi%20das%20Cruzes%20-%20SP%2C%2008710-410!5e0!3m2!1spt-BR!2sbr!4v1783391977644!5m2!1spt-BR!2sbr"

          width="100%"

          height="400"

          style={{border:0}}

          allowFullScreen=""

          loading="lazy"

          title="Mapa da clínica"

        >

        </iframe>


      </div>


    </section>

  )

}


export default Mapa;