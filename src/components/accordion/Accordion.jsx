import { useState } from 'react';
import styles from "./Accordion.module.css";

const Accordion = () => {
    // Estado inicia como null para que o Accordion comece totalmente fechado
    const [activeIndex, setActiveIndex] = useState(null);

    // Função que abre o item clicado ou fecha se ele já estiver aberto
    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    // Dados do Accordion com conteúdos reais sobre React e Desenvolvimento Web
    const items = [
        {
            question: "O que é React?",
            answer: "O React é uma biblioteca JavaScript de código aberto focada na criação de interfaces de usuário (UI) baseadas em componentes reutilizáveis, mantida pelo Meta (Facebook)."
        },
        {
            question: "O que é um Hook?",
            answer: "Hooks são funções especiais no React (como useState e useEffect) que permitem gerenciar estado, ciclo de vida e outros recursos do framework dentro de componentes funcionais."
        },
        {
            question: "Para que serve o CSS Modules?",
            answer: "O CSS Modules serve para escopar os estilos localmente por padrão. Ele gera nomes de classes únicos automaticamente, evitando conflitos de estilização globais no projeto."
        }
    ];

    return (
        <div className={styles.accordion}>
            <p className={styles.title}>Fundamentos do React</p>
            {items.map((item, index) => (
                <div 
                    key={index} 
                    className={`${styles.item} ${activeIndex === index ? styles.open : ''}`}
                >
                    <button 
                        className={styles.button} 
                        onClick={() => toggleAccordion(index)}
                    >
                        {item.question}
                    </button>
                    
                    {activeIndex === index && (
                        <p className={styles.answer}>
                            {item.answer}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Accordion;