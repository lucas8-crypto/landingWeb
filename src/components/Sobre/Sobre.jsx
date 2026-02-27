import "./Sobre.css"

export const Sobre = ({categoria}) => {
    return (
        <div id={categoria}>
            <div id="resumo">
                <h2>Sobre Mim</h2>

                <p>
                    Meu nome é Lucas e eu estudo desenvolvimento web desde janeiro de 2024. 
                    Comecei meus estudos em HTML/CSS e hoje tenho conhecimento de diversas tecnologias. <br /><br />
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laborum earum error culpa et perspiciatis 
                    maxime sint numquam in ducimus! Quidem cupiditate pariatur placeat ut laboriosam magnam unde molestias! Quis, cumque.
                </p>
            </div>

            <div id="meus-conhecimentos">
                <h2>Meu conhecimentos</h2>

                <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>Javascript</li>
                    <li>ReacjJS</li>
                </ul>
            </div>
        </div>
    )
}