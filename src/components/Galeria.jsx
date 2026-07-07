import { useState } from "react";
import "./Galeria.css";


function Galeria(){

  const imagens = [
    "/galeria/foto1.jpg",
    "/galeria/foto2.jpg",
  ];


  const [imagemAberta, setImagemAberta] = useState(null);


  return(

    <section
      className="galeria"
      id="galeria"
      data-aos="fade-up"
    >


      <div className="titulo-galeria">

        <h2>
          Conheça nossa clínica
        </h2>

        <p>
          Um ambiente preparado para oferecer conforto, segurança e qualidade.
        </p>

      </div>



      <div className="galeria-grid">


        {
          imagens.map((imagem,index)=>(

            <img

              key={index}

              src={imagem}

              alt="Ambiente da clínica"

              data-aos="zoom-in"

              data-aos-delay={index * 100}

              onClick={() => setImagemAberta(imagem)}

            />

          ))
        }


      </div>




      {
        imagemAberta && (

          <div
            className="modal"
            onClick={() => setImagemAberta(null)}
          >

            <img

              src={imagemAberta}

              alt="Imagem ampliada"

            />

          </div>

        )
      }


    </section>

  )

}


export default Galeria;