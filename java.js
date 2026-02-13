



const cities = [
  {
    name: "Paris",
    country: "France",
    population: 2140526,
    landmarks: ["Eiffel Tower", "Louvre Museum", "Notre-Dame Cathedral"],
    description: "Paris is the capital city of France, known for its art, fashion, and culture.",
    image: " paris.jpg",
    category: "Capital"
  },

  {
    name: "New York City",
    country: "United States",
    population: 8398748,
    landmarks: ["Statue of Liberty", "Times Square", "Central Park"],
    description: "New York City is a global financial center and cultural hub with iconic landmarks.",
image: "nyc.jpg" ,
category: "Coastal"



 },
 {
  name: "Beijing",
  country: "China",
  population: 22000000,
  landmarks: ["Summer Palace", "Forbidden City", "Temple of Heaven"],
  description: "Beijing, China’s sprawling capital, has history stretching back 3 millennia.",
image: "beijing.jpg",  
 category: "Capital"



},

{
  name: "Tokyo",
  country: "Japan",
  population: 22000000,
  landmarks: [" Senso-ji", "Meiji Jingu", "Tokyo Tower"],
  description: "Tokyo, Japan’s busy capital, mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples. ",
image: "tokyo.jpg",
category: "Capital"
},

];




function showCities(category) {
  const citiesList = document.getElementById('citiesList');
  let filteredCities = [];

  if (category === 'all') {
    filteredCities = cities;
  } else {
    filteredCities = cities.filter(city => city.category === category);
  }

  citiesList.innerHTML = '';

  filteredCities.forEach(city => {
    const cityCard = `
      <div class="city city-card">
        <div class="city-header">
          <img src="${city.image}" alt="${city.name}" class="city-img">
          <div class="btn-container">
            <button class="close-btn" onclick="removeCity('${city.name}')">X</button>
            <button class="edit-btn" onclick="editCity('${city.name}')">Edit</button>
          </div>
        </div>
        <h2>${city.name}</h2>
        <h3>${city.country}</h3>
        <p>Population: ${city.population.toLocaleString()}</p>
        <div class="btn-container">
          <button onclick="toggleDetails('${city.name}', 'landmarks')">Landmarks</button>
          <button onclick="toggleDetails('${city.name}', 'description')">Description</button>
        </div>
        <div id="details-${city.name}" style="display: block;">
          <p id="landmarks-${city.name}">Landmarks: ${city.landmarks.join(', ')}</p>
          <p id="description-${city.name}">Description: ${city.description}</p>
        </div>
      </div>
    `;
    citiesList.innerHTML += cityCard;
  });
}

function toggleDetails(cityName, detailType) {
  const landmarksDiv = document.getElementById(`landmarks-${cityName}`);
  const descriptionDiv = document.getElementById(`description-${cityName}`);

  const city = cities.find(city => city.name === cityName);
  if (!city) {
    console.error('City not found:', cityName);
    return;
  }

  if (detailType === 'landmarks') {
    landmarksDiv.style.display = 'block';
    descriptionDiv.style.display = 'none';
  } else if (detailType === 'description') {
    descriptionDiv.style.display = 'block';
    landmarksDiv.style.display = 'none';
  }
}

function removeCity(name) {
  const index = cities.findIndex(city => city.name === name);
  if (index !== -1) {
    cities.splice(index, 1);
    showCities('all');
  }
}

function searchCities() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  const filteredCities = cities.filter(city => {
    return city.name.toLowerCase().includes(searchTerm) || city.country.toLowerCase().includes(searchTerm);
  });

  const citiesList = document.getElementById('citiesList');
  citiesList.innerHTML = '';

  filteredCities.forEach(city => {
    const cityCard = `
      <div class="city">
        <div class="city-header">
          <img src="${city.image}" alt="${city.name}" class="city-img">
          <button class="close-btn" onclick="removeCity('${city.name}')">×</button>
        </div>
        <h2>${city.name}</h2>
        <h3>${city.country}</h3>
        <p>Population: ${city.population.toLocaleString()}</p>
        <button onclick="toggleDetails('${city.name}', 'landmarks')">Landmarks</button>
        <button onclick="toggleDetails('${city.name}', 'description')">Description</button>
        <div id="details-${city.name}" style="display: block;"> <!-- Default to block -->
          <p id="landmarks-${city.name}">Landmarks: ${city.landmarks.join(', ')}</p>
          <p id="description-${city.name}">Description: ${city.description}</p>
        </div>
      </div>
    `;
    citiesList.innerHTML += cityCard;
  });
}



function addCity() {
  const name = document.getElementById('cityName').value;
  const country = document.getElementById('cityCountry').value;
  const population = parseInt(document.getElementById('cityPopulation').value);
  const landmarks = document.getElementById('cityLandmarks').value.split(',');
  const description = document.getElementById('cityDescription').value;
  const imageUrl = document.getElementById('cityImageUrl').value;
  const category = document.getElementById('cityCategory').value; 

  if (!name || !country || isNaN(population) || !landmarks || !description || !imageUrl || !category ) {
    alert('Please provide all details for the city.');
    return;
  }

  const newCity = {
    name: name,
    country: country,
    population: population,
    landmarks: landmarks,
    description: description,
    image: imageUrl,
    category: category
  };

  cities.push(newCity);

  localStorage.setItem('cities', JSON.stringify(cities));

  showCities('all');

  closeAddCityModal();
  clearAddCityForm();
}

function editCity(name) {
  const city = cities.find(city => city.name === name);
  if (city) {
    document.getElementById('editCityIndex').value = cities.findIndex(city => city.name === name);
    document.getElementById('editCityName').value = city.name;
    document.getElementById('editCityCountry').value = city.country;
    document.getElementById('editCityPopulation').value = city.population;
    document.getElementById('editCityLandmarks').value = city.landmarks.join(', ');
    document.getElementById('editCityDescription').value = city.description;
    document.getElementById('editCityImageUrl').value = city.image;
    document.getElementById('editCityCategory').value = city.category;

    openEditCityModal();
  } else {
    alert('City not found.');
  }
}

function saveEditedCity() {
  const index = parseInt(document.getElementById('editCityIndex').value);
  const newName = document.getElementById('editCityName').value;
  const newCountry = document.getElementById('editCityCountry').value;
  const newPopulation = parseInt(document.getElementById('editCityPopulation').value);
  const newLandmarks = document.getElementById('editCityLandmarks').value.split(',').map(item => item.trim());
  const newDescription = document.getElementById('editCityDescription').value;
  const newImageUrl = document.getElementById('editCityImageUrl').value;
  const newCategory = document.getElementById('editCityCategory').value;

  if (!newName || !newCountry || isNaN(newPopulation) || !newLandmarks || !newDescription || !newImageUrl || !newCategory) {
    alert('Please provide all details for the city.');
    return;
  }

  cities[index] = {
    name: newName,
    country: newCountry,
    population: newPopulation,
    landmarks: newLandmarks,
    description: newDescription,
    image: newImageUrl,
    category: newCategory
  };

  showCities('all');

  closeEditCityModal();
}
function clearAddCityForm() {
  document.getElementById('cityName').value = '';
  document.getElementById('cityCountry').value = '';
  document.getElementById('cityPopulation').value = '';
  document.getElementById('cityLandmarks').value = '';
  document.getElementById('cityDescription').value = '';
  document.getElementById('cityImageUrl').value = '';
  document.getElementById('cityCategory').value = '';


}

function openAddCityModal() {
  document.getElementById('addCityModal').style.display = 'block';
}

function closeAddCityModal() {
  document.getElementById('addCityModal').style.display = 'none';
}

function openEditCityModal() {
  document.getElementById('editCityModal').style.display = 'block';
}

function closeEditCityModal() {
  document.getElementById('editCityModal').style.display = 'none';
}


let slideIndex = 0;

function showSlides() {
  const slides = document.querySelectorAll('.slide');

  slides.forEach((slide) => {
    slide.classList.remove('active'); 
  });

  slideIndex++;
  if (slideIndex >= slides.length) {
    slideIndex = 0; 
  }

  setTimeout(() => {
    slides[slideIndex].classList.add('active'); 
  }, 50); 

  setTimeout(showSlides, 3000);
}

window.onload = function() {
  showSlides();
  showCities('all');
};

