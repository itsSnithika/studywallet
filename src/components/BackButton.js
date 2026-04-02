import React from "react";

function BackButton() {

  return (
    <button
      onClick={()=>window.location.href="/dashboard"}
      style={{
        position:"fixed",
        top:"20px",
        left:"20px",
        padding:"10px 18px",
        background:"#FFD700",
        color:"white",
        border:"none",
        borderRadius:"8px",
        cursor:"pointer",
        fontWeight:"bold",
        zIndex:"1000"
      }}
    >
      Back
    </button>
  );

}

export default BackButton;