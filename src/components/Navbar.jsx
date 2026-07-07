import { useState } from "react";
import { FaTooth, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";


function Navbar() {

  const [menuAberto, setMenuAberto] = useState(false);


  return (

    <header className="navbar">


      <div className="logo">

        <FaTooth />

        <span>
          Dra. Paula Masteghuini
        </span>

      </div>



      <nav className={menuAberto ? "menu aberto" : "menu"}>


        <a href="#inicio" onClick={() => setMenuAberto(false)}>
          Início
        </a>


        <a href="#sobre" onClick={() => setMenuAberto(false)}>
          Sobre
        </a>


        <a href="#procedimentos" onClick={() => setMenuAberto(false)}>
          Procedimentos
        </a>


        <a href="#galeria" onClick={() => setMenuAberto(false)}>
          Galeria
        </a>


        <a href="#localizacao" onClick={() => setMenuAberto(false)}>
          Localização
        </a>


        <a href="#contato" onClick={() => setMenuAberto(false)}>
          Contato
        </a>


      </nav>




      <a
        className="whatsapp"
        href="https://wa.me/5511950301202"
        target="_blank"
        rel="noreferrer"
      >

        <FaWhatsapp />

        Agendar

      </a>




      <button

        className="menu-button"

        aria-label="Abrir menu"

        onClick={() => setMenuAberto(!menuAberto)}

      >

        {

          menuAberto

          ?

          <FaTimes />

          :

          <FaBars />

        }


      </button>



    </header>

  );

}


export default Navbar;