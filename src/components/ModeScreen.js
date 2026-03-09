import React from "react";

function ModeScreen({next}){

return(

<div className="card center">

<h2>Select Mode</h2>

<button className="btn" onClick={next}>
Single Player
</button>

<button className="btn">
Multiplayer
</button>

</div>

);

}

export default ModeScreen;