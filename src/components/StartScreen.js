import React from "react";

function StartScreen({next}){

return(

<div className="card center">

<h1>Interesting Quiz</h1>

<p>Test your knowledge with fun questions</p>

<button onClick={next} className="btn">
Start Quiz
</button>

</div>

);

}

export default StartScreen;