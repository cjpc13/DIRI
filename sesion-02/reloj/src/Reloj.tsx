import React, { useState, useEffect } from "react";

const Reloj: React.FC = () =>{
    const [hora, setHora] = useState(new Date());
    const [instantes, setInstantes] = useState<Date[]>(() => {
        const saved = localStorage.getItem("instantes");
        return saved ? JSON.parse(saved).map((instante: string) => new Date(instante)) : [];
    });

    const guardarInstante = () =>{
        const nuevoInstante = new Date();
        setInstantes([...instantes, nuevoInstante]);
    }

    const borrarInstante = (instanteABorrar: Date) =>{
        setInstantes(instantes.filter(
            (instante) => instante.getTime() !== instanteABorrar.getTime()
        ));
    }

    useEffect(()=>{
        const interval = setInterval(()=>{
            const now = new Date();
            setHora(now);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(()=>{
        localStorage.setItem("instantes", JSON.stringify(instantes));
    }, [instantes]);
    return(
        <div>
            <p>{hora.getHours()}:{hora.getMinutes()}:{hora.getSeconds()}</p>
            <button onClick={guardarInstante}>Guardar instante</button>
            <h2>Instantes guardados</h2>
            <ul>
                {instantes.map((instante) => (
                    <li key={instante.getTime()}>
                        {instante.toLocaleString()}
                        <button onClick={() => borrarInstante(instante)}>
                            Borrar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Reloj;