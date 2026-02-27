import ImagemDev from "./images/pessoa.png"
import IconeGitHub from "./images/github.png"
import IconeLinkedin from "./images/linkdin.png"


function App() {

  return (
    <main>
      <section>
        <p>
          Olá, Seja bem-vindo(a) ao meu portfólio.
        </p>

        <p>
          Meu nome é <span>Lucas</span> e eu sou um desenvolvedor web.
        </p>

        <div id="redes-sociais">
          <a href="#">
            <img src={IconeGitHub} alt="" srcSet=""/>
          </a>
          <a href="#">
            <img src={IconeLinkedin} alt="" srcSet=""/>
          </a>
        </div>

        <a href="#sobreMim">
          <button>Conheça mais sobre mim</button>
        </a>

      </section>

      <section>
        <img id="imagemDev" src={ImagemDev}/>
      </section>
    </main>
  )
}

export default App
