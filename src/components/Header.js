import React from "react";

function Header(){
    return(
        <nav>
            <img className="nav-image" src={require("../images/logo.png")} />
            <h3 className="nav-title">my travel journal.</h3>
            </nav>
    )
}

export default Header