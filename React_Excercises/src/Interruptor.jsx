import { useState } from "react";

function Interruptor(){
    const [itIsOn, setitIsOn] = useState(false);

        const lightStyle = {            
            width: "150px",
            height: "150px",
            borderRadius: "100%",
            transition: "0.4s",
            margin: "30px auto",
            backgroundColor: itIsOn ? "yellow" : "gray",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: itIsOn ? "0 0 40px 10px yellow" : "none"
};

        const containerStyle = {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            backgroundColor: "#1e1e1e"
};

  const buttonStyle = {
    marginTop: "20px",
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: itIsOn ? "red" : "green",
    color: "white",
    border: "none",
  };

    return(
        <div style={containerStyle}>
            <div style={lightStyle}></div>
            <div ><button onClick={() => setitIsOn(!itIsOn)} style={buttonStyle}>On</button></div>
        </div>
    );
}

export default Interruptor;