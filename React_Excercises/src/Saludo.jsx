function Saludo({nombre}) {
    return (
        <div style={{
            display: "flex",
            textAlign: "center",
            justifyContent: "center"
        }}>
            <h1 style={{
                fontFamily: "sans-seriff",
                fontWeight: "10px",
                boxShadow: "3px 3px #a17c8eff"
            }}>¡Hola, {nombre}!</h1>;
        </div>
    )
}

export default Saludo;