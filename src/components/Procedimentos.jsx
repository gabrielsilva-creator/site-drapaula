import "./Procedimentos.css";


function Procedimentos(){

  const procedimentos = [

    {
      titulo:"Harmonização Orofacial",
      texto:"Planejamento personalizado para equilibrar os traços faciais e valorizar a beleza de cada paciente com resultados naturais."
    },


    {
      titulo:"Botox (Toxina Botulínica)",
      texto:"Tratamento para suavizar linhas de expressão, prevenir marcas e proporcionar uma aparência mais descansada."
    },


    {
      titulo:"Preenchimento Facial",
      texto:"Uso de ácido hialurônico para melhorar contornos, recuperar volume e harmonizar regiões do rosto."
    },


    {
      titulo:"Odontologia Estética",
      texto:"Procedimentos para melhorar o sorriso, estética dental e autoestima através de técnicas modernas."
    },


    {
      titulo:"Lábios e Contorno Facial",
      texto:"Técnicas de harmonização para realçar a beleza dos lábios e definir pontos estratégicos do rosto."
    },


    {
      titulo:"Avaliação Personalizada",
      texto:"Cada paciente recebe um planejamento individual respeitando suas características e objetivos."
    }

  ];



  return(

    <section

      className="procedimentos"

      id="procedimentos"

      data-aos="fade-up"

    >



      <div

        className="titulo-procedimentos"

        data-aos="fade-down"

      >


        <h2>
          Procedimentos
        </h2>


        <p>
          Tratamentos realizados com planejamento, segurança e naturalidade.
        </p>


      </div>




      <div className="procedimentos-container">


        {

          procedimentos.map((item,index)=>(


            <div

              className="procedimento-card"

              key={index}

              data-aos="zoom-in"

              data-aos-delay={index * 100}

            >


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


export default Procedimentos;