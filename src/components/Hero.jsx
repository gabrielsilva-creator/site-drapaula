import "./Hero.css";


function Hero(){

  return(

    <section
      className="hero"
      id="inicio"
      data-aos="fade-up"
    >


      <div
        className="hero-text"
        data-aos="fade-right"
      >


        <h1>

          Dra. Paula Masteghuini
          <br />
          Cirurgiã-Dentista

        </h1>



        <p>

          Especialista em Harmonização Orofacial e Odontologia Estética
          em Mogi das Cruzes.
          Tratamentos personalizados com segurança, cuidado e resultados
          naturais para valorizar sua beleza e seu sorriso.

        </p>



        <a
          href="https://wa.me/5511950301202"
          className="hero-button"
          target="_blank"
          rel="noreferrer"
        >

          Agende sua consulta

        </a>



      </div>




      <div
        className="hero-image"
        data-aos="fade-left"
      >


        <img

          src="/doutora.jpg"

          alt="Dra. Paula Masteghuini"

        />


      </div>



    </section>

  )

}


export default Hero;