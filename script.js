const input = document.getElementById('pokemonInput');
const searchbtn = document.getElementById('searchbtn');

const card = document.getElementById('pokemonCard');

const pokemonImage = document.getElementById('pokemonImage');
const pokemonName = document.getElementById('pokemonName');
const pokemonType = document.getElementById('pokemonType');
const pokemonAbilities = document.getElementById('pokemonAbilities');
const pokemonHeight = document.getElementById('pokemonHeight');
const pokemonWeight = document.getElementById('pokemonWeight');

async function getPokemon(name){

    try{
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
    
    if(!response.ok){
        throw new Error('Pokemon not found');
    }

    const data = await response.json();

    pokemonImage.src = data.sprites.other['official-artwork'].front_default;
    pokemonName.textContent = data.name;
    pokemonType.textContent = data.types[0].type.name;
    pokemonAbilities.textContent = data.abilities[0].ability.name;
    pokemonHeight.textContent = data.height / 10 + "m";
    pokemonWeight.textContent = data.weight / 10 + "kg";

    }

    catch(error){
        alert(error.message);
    }
}

searchbtn.addEventListener('click', () => {
    if(input.value.trim()){
        getPokemon(input.value);
    }
});

input.addEventListener('keypress',(e)=>{
    if(e.key === 'Enter'){
        searchbtn.click();
    }
});