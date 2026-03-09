import React from "react";

function CategoryScreen({next}){

return(

<div className="card center">

<h2>Select Category</h2>

<div className="category-grid">

<button onClick={next}>💻 Tech</button>
<button onClick={next}>🌍 GK</button>
<button onClick={next}>📚 Education</button>
<button onClick={next}>🎮 Games</button>

</div>

</div>

);

}

export default CategoryScreen;