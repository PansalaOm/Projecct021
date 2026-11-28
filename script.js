
const API_URL = "https://api.restcountries.com/countries/v5";
const API_KEY = "rc_live_ce10b1836b49423f83443c1b853af4a6";

const countryGrid = document.getElementById("countryGrid");
const countryStatus = document.getElementById("countryStatus");
const countryCount = document.getElementById("countryCount");
const searchInput = document.getElementById("searchInput");
const regionFilter = document.getElementById("regionFilter");
const noResults = document.getElementById("noResults");
const countryModal = document.getElementById("countryModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

let countries = [];

// Fetch countries using Axios
async function fetchCountries() {
    try {
        countryStatus.textContent = "Loading countries...";

        const response = await axios.get(API_URL, {
            headers: {
                Authorization: `Bearer ${API_KEY}`
            },
            params: {
                limit: 100,
                offset: 0
            }
        });

        countries = response.data.data.objects;

        displayCountries(countries);
        countryStatus.textContent = "Countries loaded successfully!";

    } catch (error) {
        console.error("Error:", error);
        countryStatus.textContent = "Unable to load countries. Please try again.";
    }
}

// Display country cards
function displayCountries(data) {
    countryGrid.innerHTML = "";

    countryCount.textContent = `Countries: ${data.length}`;
    noResults.style.display = data.length ? "none" : "block";

    data.forEach((country) => {
        const name = country.names?.common || "Unknown";
        const flag = country.flag?.emoji || "🌍";
        const capital = country.capitals?.[0]?.name || "N/A";

        const card = document.createElement("div");
        card.className = "country-card";

        card.innerHTML = `
            <div class="country-flag">${flag}</div>
            <h3>${name}</h3>
            <p><strong>Capital:</strong> ${capital}</p>
            <p><strong>Region:</strong> ${country.region || "N/A"}</p>
            <button class="view-details">View Details</button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            showDetails(country);
        });

        countryGrid.appendChild(card);
    });
}

// Search and region filter
function filterCountries() {
    const search = searchInput.value.toLowerCase();
    const region = regionFilter.value;

    const filtered = countries.filter((country) => {
        const name = country.names?.common?.toLowerCase() || "";

        const matchesName = name.includes(search);
        const matchesRegion = region === "all" || country.region === region;

        return matchesName && matchesRegion;
    });

    displayCountries(filtered);
}

// Show country details in modal
function showDetails(country) {
    const name = country.names?.common || "N/A";
    const capital = country.capitals?.[0]?.name || "N/A";
    const languages = country.languages?.map(lang =>
        lang.name || lang.english || "Unknown"
    ).join(", ") || "N/A";

    modalBody.innerHTML = `
        <h2>${country.flag?.emoji || "🌍"} ${name}</h2>
        <p><strong>Official Name:</strong> ${country.names?.official || "N/A"}</p>
        <p><strong>Capital:</strong> ${capital}</p>
        <p><strong>Region:</strong> ${country.region || "N/A"}</p>
        <p><strong>Subregion:</strong> ${country.subregion || "N/A"}</p>
        <p><strong>Population:</strong> ${country.population?.toLocaleString() || "N/A"}</p>
        <p><strong>Languages:</strong> ${languages}</p>
    `;

    countryModal.style.display = "flex";
}

// Close modal
closeModal.addEventListener("click", () => {
    countryModal.style.display = "none";
});

countryModal.addEventListener("click", (event) => {
    if (event.target === countryModal) {
        countryModal.style.display = "none";
    }
});

// Search and filter events
searchInput.addEventListener("input", filterCountries);
regionFilter.addEventListener("change", filterCountries);

// Start application
fetchCountries();
