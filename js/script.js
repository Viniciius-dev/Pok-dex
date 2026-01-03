const pokemonName = document.querySelector('.pokemon__name');
const pokemonNumber = document.querySelector('.pokemon__number');
const pokemonImage = document.querySelector('.pokemon__imag');
const form = document.querySelector('.form');
const input = document.querySelector('.input__search');

const buttonPrev = document.querySelector('.btnn-prev');
const buttonNext = document.querySelector('.btnn-next');

let searchPokemon = 1;

const fetchPokemon = async (pokemon) => {
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    
    if (APIResponse.status === 200) {
    const data = await APIResponse.json();
    return data;
    }
    
}
 const renderPokemon = async (pokemon) => {
    pokemonName.innerHTML = 'Loading...';


    const data  = await fetchPokemon(pokemon);
   if (data) {
    searchPokemon = data.id;
    pokemonImage.style.display = 'block';
    pokemonName.innerHTML = data.name;
    pokemonNumber.innerHTML = data.id;
    pokemonImage.src = data ['sprites']['versions']['generation-v']['black-white']['animated']['front_default'];
   }else {
   pokemonImage.style.display = 'none';
    pokemonName.innerHTML = 'Not found';
    pokemonNumber.innerHTML = '';
    pokemonImage.src = '';
   }
 }

 form.addEventListener('submit', (event) => {
  event.preventDefault();
    renderPokemon(input.value.toLowerCase());
    input.value = '';
 });
 

renderPokemon(searchPokemon);

buttonPrev.addEventListener('click', () => {
    if (searchPokemon > 1){
        searchPokemon -=1;
        renderPokemon(searchPokemon);
    }

  });

  buttonNext.addEventListener('click', () => {
        searchPokemon += 1;
        renderPokemon(searchPokemon);
 
 });


