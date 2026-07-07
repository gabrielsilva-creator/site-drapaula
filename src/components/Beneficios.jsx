import "./Beneficios.css";


function Beneficios(){

  const beneficios = [

    {
      titulo:"Resultados Naturais",
      texto:"Tratamentos planejados para valorizar seus traços e preservar sua identidade, buscando equilíbrio e naturalidade."
    },


    {
      titulo:"Atendimento Humanizado",
      texto:"Uma experiência acolhedora, com escuta, cuidado e atenção em todas as etapas do tratamento."
    },


    {
      titulo:"Segurança e Qualidade",
      texto:"Procedimentos realizados com planejamento, técnicas modernas e foco no bem-estar do paciente."
    },


    {
      titulo:"Planejamento Personalizado",
      texto:"Cada rosto possui características únicas. Por isso, cada tratamento é pensado individualmente."
    }


  ];



  return(


    <section

      className="beneficios"

      id="beneficios"

      data-aos="fade-up"

    >



      <div

        className="titulo-beneficios"

        data-aos="fade-down"

      >


        <h2>
          Por que escolher a Dra. Paula?
        </h2>


        <p>
          Cuidado, técnica e naturalidade em cada tratamento.
        </p>


      </div>




      <div className="beneficios-container">


        {

          beneficios.map((item,index)=>(


            <div


              className="beneficio-card"


              key={index}


              data-aos="fade-up"


              data-aos-delay={index * 120}


            >


              <div className="icone-beneficio">

                ✓

              </div>




              <h3>

                {item.titulo}

              </h3>




              <p>

                {item.texto}

              </p>



            </div>


          ))

        }


      </div>



    </section>


  )

}


export default Beneficios;