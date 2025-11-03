function TarjetaPerfil({nombre, edad, urlImagen}){
    return (
        <div style={{border: "2px solid #ccc",
        borderRadius: "10px",
        padding: "10px",
        width: "200px",
        textAlign: "center",
        margin: "10px",
        backgroundColor: "#f9f9f9",
        color: "#130025",
        boxShadow: "8px 8px #1b1b1bff",
        justifyContent: "center",
        alignItems: "center"}}>

            <img src={urlImagen} alt={`Foto de ${nombre}`}
            style={{
                width: "100%",
                borderRadius: "10px",
                boxShadow: "4px 4px #4444445e"
            }}
            />
            <h2>{nombre}</h2>
            <p>Edad: {edad} años</p>
        </div>
    );
}

export default TarjetaPerfil;