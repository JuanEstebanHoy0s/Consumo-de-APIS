let div = document.querySelector('#resultadoPokedex');

async function apiExterna(rango0, rango1) {
    const url = "https://pokeapi.co/api/v2/pokemon/"; // URL de la API pokedex
    try {
        div.innerHTML = ""; // Limpiar el contenido previo
        for (let i = rango0; i <= rango1; i++) {
            const response = await fetch(url + (i));
            const pokemon = await response.json();

                let type = pokemon.types.map(type => type.type.name).join(', ');
                let ability = pokemon.abilities.map(ability => ability.ability.name).join(', ');
                div.innerHTML += `
                <!-- Ejemplo de card estructural para un Pokémon -->
                <div class="card shadow-sm border-0 h-100" style="max-width: 320px;">
                    <img src="${pokemon.sprites.front_default}" class="card-img-top" alt="${pokemon.name}">
                        <div class="card-body">
                        <h5 class="card-title">${i}: ${pokemon.name}</h5>
                        <h5 class="card-title">Tipo: ${type}</h5>
                        <h5 class="card-text">Habilidades: ${ability}</h5>
                        <p class="card-text">
                            <span class="badge bg-primary"></span>
                        </p>
                    </div>
                </div>
                `;
           
        }
    } catch (err) {
        console.error("Error al consultar la API de PokeAPI:", err);
    }
}

document.getElementById("formRango").addEventListener("submit", function(event) {
    let rango0 = Number(document.getElementById("rango0").value);
    let rango1 = Number(document.getElementById("rango1").value);
    event.preventDefault();
    apiExterna(rango0, rango1);
    //apiExterna("20", "90");
});


/* 
nombre = https://pokeapi.co/api/v2/pokemon
limitar https://pokeapi.co/api/v2/pokemon?limit=20&offset=0
caracteristicas de pokemon https://pokeapi.co/api/v2/pokemon-form/1 sprites back_default

 */


