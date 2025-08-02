let div_int = document.querySelector(".respuesta-int");
let div_ext = document.querySelector(".respuesta_ext");


document.querySelector("#formBuscar").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita que se recargue la página
    let search = document.querySelector("#search");
    console.log("Div Interna:", search.value);
    apiExterna(search.value); // Llama a la función con el valor del input
    // Aquí puedes llamar a tu función para buscar imágenes
});

async function apiExterna(search) {
    
    const API_KEY = "lKbHI9MFKe31BDP0oZ9IszVEiLtgcoFqbTLkbMm1nfHiv5H25bmQg3sj"; // tu clave de Pexels
    const url = "https://api.pexels.com/v1/search?query="+search+"&per_page=10"; // imágenes destacadas

    try {
        const response = await fetch(url, {
            headers: {
                Authorization: API_KEY
            }
        });

        const data = await response.json();
        const galeria = data.photos;
        let html = ""; // Para limpiar el contenido previo
        galeria.forEach((imagen) => {
            html += `
                <div class="col-12 col-md-6 col-lg-4 pokemon" style="min-width:300px; max-width:320px;">
                    <div class="card shadow-sm border-0 h-100">
                        <img src="${imagen.src.large}" class="card-img-top" alt="${imagen.photographer}">
                        <div class="card-body">
                            <h5 class="card-title">${imagen.photographer}</h5>
                            <a href="${imagen.url}" target="_blank" class="btn btn-primary w-100">Ver en Pexels</a>
                        </div>
                    </div>  
                </div> `;
        });

        div_ext.innerHTML = html;
        console.log(galeria);

    } catch (err) {
        console.error("Error al consultar la API de Pexels:", err);
    }
}
