const properties = [

    {
        name: "Luxury Family House",
        location: "Lahore",
        type: "House",
        purpose: "buy",
        beds: 4,
        baths: 3,
        price: "PKR 2.5 Crore",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Modern Apartment",
        location: "Islamabad",
        type: "Apartment",
        purpose: "rent",
        beds: 2,
        baths: 2,
        price: "PKR 65,000 / Month",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Beautiful Luxury Villa",
        location: "Karachi",
        type: "Villa",
        purpose: "buy",
        beds: 5,
        baths: 4,
        price: "PKR 4 Crore",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Elegant Family Home",
        location: "Sargodha",
        type: "House",
        purpose: "buy",
        beds: 3,
        baths: 3,
        price: "PKR 1.8 Crore",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Premium City Apartment",
        location: "Lahore",
        type: "Apartment",
        purpose: "rent",
        beds: 2,
        baths: 1,
        price: "PKR 45,000 / Month",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Grand Modern Villa",
        location: "Islamabad",
        type: "Villa",
        purpose: "buy",
        beds: 6,
        baths: 5,
        price: "PKR 5 Crore",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80"
    }

];


// SELECT HTML ELEMENTS

const propertyGrid = document.getElementById("propertyGrid");

const locationInput = document.getElementById("location");

const typeInput = document.getElementById("propertyType");

const purposeInput = document.getElementById("purpose");

const searchBtn = document.getElementById("searchBtn");

const noResults = document.getElementById("noResults");


// DISPLAY PROPERTY CARDS

function displayProperties(data) {

    propertyGrid.innerHTML = "";

    noResults.hidden = data.length !== 0;

    data.forEach(property => {

        const card = document.createElement("div");

        card.className = "property-card";

        card.innerHTML = `

            <img src="${property.image}"
            alt="${property.name}"
            loading="lazy">

            <div class="property-info">

                <p class="property-location">
                    📍 ${property.location}
                </p>

                <h3>${property.name}</h3>

                <div class="property-details">

                    <span>🛏 ${property.beds} Beds</span>

                    <span>🚿 ${property.baths} Baths</span>

                    <span>${property.type}</span>

                </div>

                <div class="property-bottom">

                    <span class="property-price">
                        ${property.price}
                    </span>

                    <button class="enquire-btn">
                        Enquire
                    </button>

                </div>

            </div>

        `;

        propertyGrid.appendChild(card);

        // ENQUIRE BUTTON

        card.querySelector(".enquire-btn").addEventListener("click", () => {

            document.getElementById("message").value =
                `I am interested in ${property.name} in ${property.location}.`;

            document.getElementById("contact").scrollIntoView({
                behavior: "smooth"
            });

        });

    });

}


// SEARCH PROPERTY

searchBtn.addEventListener("click", function () {

    const selectedLocation = locationInput.value;

    const selectedType = typeInput.value;

    const selectedPurpose = purposeInput.value;

    const filteredProperties = properties.filter(property => {

        const locationMatch =
            selectedLocation === "all" ||
            property.location === selectedLocation;

        const typeMatch =
            selectedType === "all" ||
            property.type === selectedType;

        const purposeMatch =
            selectedPurpose === "all" ||
            property.purpose === selectedPurpose;

        return locationMatch && typeMatch && purposeMatch;

    });

    displayProperties(filteredProperties);

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

});


// MOBILE NAVBAR

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// CLOSE MOBILE MENU AFTER CLICKING LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// CONTACT FORM


// WHATSAPP CONTACT SYSTEM

const contactForm = document.getElementById("contactForm");

// OWNER WHATSAPP NUMBER

// Replace this with your owner's WhatsApp number.
// Pakistan country code is 92.
// Example: 03001234567 becomes 923001234567.

const ownerWhatsApp = "923287619138";


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // CUSTOMER INFORMATION

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const interest = document.getElementById("interest").value;

    const message = document.getElementById("message").value.trim();


    // CHECK INFORMATION

    if (!name || !phone || !message) {

        alert("Please fill in all information.");

        return;

    }


    // CREATE WHATSAPP MESSAGE

    const whatsappMessage =

        "Hello EstateHub! I am interested in your property.%0A%0A" +

        "*Customer Details*%0A" +

        "Name: " + encodeURIComponent(name) + "%0A" +

        "Customer WhatsApp: " + encodeURIComponent(phone) + "%0A" +

        "Interest: " + encodeURIComponent(interest) + "%0A%0A" +

        "*My Message:*%0A" +

        encodeURIComponent(message);


    // OPEN OWNER WHATSAPP

    const whatsappURL =

        "https://wa.me/" +

        ownerWhatsApp +

        "?text=" +

        whatsappMessage;


    window.open(whatsappURL, "_blank");

});


// INITIAL PROPERTY DISPLAY

displayProperties(properties);
