import "./Depoimentos.css";


function Depoimentos(){

  const depoimentos = [

    {
      nome:"Paciente",
      texto:
      "Fui muito bem atendida pela Dra. Paula. O resultado ficou extremamente natural e superou minhas expectativas."
    },


    {
      nome:"Paciente",
      texto:
      "Excelente profissional, muito cuidadosa e atenciosa. Transmite muita segurança durante todo o procedimento."
    },


    {
      nome:"Paciente",
      texto:
      "A clínica é muito confortável e o atendimento foi impecável. Me senti muito segura em realizar meu tratamento."
    }


  ];



  return(


    <section

      className="depoimentos"

      id="depoimentos"

      data-aos="fade-up"

    >



      <div

        className="titulo-depoimentos"

        data-aos="fade-down"

      >


        <h2>
          O que nossos pacientes dizem
        </h2>


        <p>
          A confiança dos nossos pacientes é o nosso maior reconhecimento.
        </p>


      </div>




      <div className="cards-depoimentos">


        {

          depoimentos.map((item,index)=>(


            <div

              className="card-depoimento"

              key={index}

              data-aos="zoom-in"

              data-aos-delay={index * 150}

            >


              <div className="estrelas">

                ★★★★★

              </div>



              <div className="aspas">

                "

              </div>



              <p>

                {item.texto}

              </p>



              <h3>

                {item.nome}

              </h3>


            </div>


          ))

        }


      </div>



    </section>


  )

}


export default Depoimentos;