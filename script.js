const properties = [
    {
        name: "The Grand Villa",
        location: "Goa",
        type: "Villa",
        price: 8.5,
        priceText: "₹8.5 Crore",
        bedrooms: 5,
        area: "4,200 sq.ft.",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800",
        description: "A stunning private villa featuring a swimming pool, landscaped garden and beautiful contemporary architecture."
    },
    {
        name: "Skyline Penthouse",
        location: "Mumbai",
        type: "Penthouse",
        price: 9.2,
        priceText: "₹9.2 Crore",
        bedrooms: 4,
        area: "3,500 sq.ft.",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        description: "A luxurious penthouse with spectacular city views, elegant interiors and spacious living areas."
    },
    {
        name: "The Ivory Residence",
        location: "Delhi",
        type: "Apartment",
        price: 3.5,
        priceText: "₹3.5 Crore",
        bedrooms: 3,
        area: "2,100 sq.ft.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
        description: "A sophisticated residence with carefully designed interiors and modern amenities."
    },
    {
        name: "Palm Paradise",
        location: "Goa",
        type: "Villa",
        price: 4.8,
        priceText: "₹4.8 Crore",
        bedrooms: 4,
        area: "3,000 sq.ft.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
        description: "A peaceful tropical-inspired villa with a spacious outdoor area and beautiful surroundings."
    },
    {
        name: "The Urban Heights",
        location: "Chandigarh",
        type: "Apartment",
        price: 1.8,
        priceText: "₹1.8 Crore",
        bedrooms: 3,
        area: "1,850 sq.ft.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
        description: "A stylish modern apartment offering comfortable spaces and a premium lifestyle."
    },
    {
        name: "Royal Crest",
        location: "Mumbai",
        type: "Villa",
        price: 10,
        priceText: "₹10 Crore",
        bedrooms: 6,
        area: "5,000 sq.ft.",
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800",
        description: "An elegant luxury villa with generous living spaces, beautiful interiors and premium design."
    }
];

let favorites = [];

function displayProperties(list = properties) {
    const container = document.getElementById("property-list");

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No properties found. Try different filters.</p>";
        return;
    }

    list.forEach(property => {
        const index = properties.indexOf(property);
        const isFavorite = favorites.includes(index);

        container.innerHTML += `
            <div class="property-card">
                <div class="property-image">
                    <img src="${property.image}" alt="${property.name}">
                    <span class="property-tag">FEATURED</span>

                    <button class="favorite ${isFavorite ? "active" : ""}"
                        onclick="toggleFavorite(${index})"
                        aria-label="Toggle favourite">
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>

                <div class="property-info">
                    <h3>${property.name}</h3>
                    <p class="property-location">
                        ${property.location} · ${property.type}
                    </p>

                    <div class="property-price">
                        ${property.priceText}
                    </div>

                    <div class="property-features">
                        <span>🛏 ${property.bedrooms} Beds</span>
                        <span>⌂ ${property.area}</span>
                    </div>

                    <button class="details-btn"
                        onclick="showDetails(${index})">
                        View Property Details →
                    </button>
                </div>
            </div>
        `;
    });
}

function filterProperties() {
    const location = document.getElementById("location").value;
    const type = document.getElementById("type").value;
    const budget = Number(document.getElementById("budget").value);

    const filtered = properties.filter(property => {
        const locationMatch =
            location === "All" || property.location === location;

        const typeMatch =
            type === "All" || property.type === type;

        const budgetMatch = property.price <= budget;

        return locationMatch && typeMatch && budgetMatch;
    });

    displayProperties(filtered);
}

function toggleFavorite(index) {
    if (favorites.includes(index)) {
        favorites = favorites.filter(item => item !== index);
    } else {
        favorites.push(index);
    }

    filterProperties();
}

function showDetails(index) {
    const property = properties[index];

    document.getElementById("modal-image").src = property.image;
    document.getElementById("modal-title").textContent = property.name;
    document.getElementById("modal-location").textContent =
        property.location + " · " + property.type;
    document.getElementById("modal-price").textContent =
        property.priceText;
    document.getElementById("modal-description").textContent =
        property.description;

    document.getElementById("property-modal").classList.add("active");
}

function closeModal() {
    document.getElementById("property-modal").classList.remove("active");
}

document.getElementById("property-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeModal();
    }
});

document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("client-name").value;

    document.getElementById("form-message").textContent =
        "Thank you, " + name + "! Your demo enquiry has been recorded on this page.";

    this.reset();
});

displayProperties();