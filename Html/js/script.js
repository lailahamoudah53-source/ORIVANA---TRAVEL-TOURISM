
// ==========================================
// ORIVANA - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {


    // ======================================
    // 1. Smooth Scrolling for Internal Links
    // ======================================

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId.length > 1) {

                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    event.preventDefault();

                    targetElement.scrollIntoView({
                        behavior: "smooth"
                    });
                }

            }

        });

    });


    // ======================================
    // 2. Airplane Video Effect - Click Anywhere
    // ======================================

    const hero = document.querySelector(".hero");
    const heroMedia = document.querySelector(".hero-media");
    const heroVideo = document.querySelector(".hero-video");

    if (hero && heroMedia && heroVideo) {

        let videoStarted = false;

        hero.addEventListener("click", function () {

            // Prevent starting the effect more than once
            if (videoStarted) {
                return;
            }

            videoStarted = true;

            // 1. Hide text and buttons
            hero.classList.add("content-hidden");

            // 2. Wait until the content disappears
            setTimeout(function () {

                // Show the video
                heroMedia.classList.add("video-active");

                // Start video from the beginning
                heroVideo.currentTime = 0;

                // 3. Play the video
                heroVideo.muted = false;
               heroVideo.volume = 1;
                const playPromise = heroVideo.play();

                if (playPromise !== undefined) {

                    playPromise.then(function () {

                        // 4. Remove the dark overlay
                        hero.classList.add("video-playing");

                    }).catch(function (error) {

                        console.log("Video playback error:", error);

                        // Restore the original scene
                        heroMedia.classList.remove("video-active");
                        hero.classList.remove("content-hidden");
                        hero.classList.remove("video-playing");

                        videoStarted = false;

                    });

                }

            }, 1300);

        });


        // ======================================
        // 3. Return to Original Scene After Video
        // ======================================

        heroVideo.addEventListener("ended", function () {

            // Restore the dark overlay
            hero.classList.remove("video-playing");

            // Hide video and show airplane image
            heroMedia.classList.remove("video-active");

            // Wait for image transition
            setTimeout(function () {

                // Reset video
                heroVideo.currentTime = 0;

                // Show text and buttons again
                hero.classList.remove("content-hidden");

                // Start return animation
                hero.classList.add("content-return");

                setTimeout(function () {
                    hero.classList.remove("content-return");
                }, 1400);

                // Allow the effect to run again
                videoStarted = false;

            }, 1500);

        });

    }


    // ======================================
    // 4. Hero Content Initial Animation
    // ======================================

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {
        heroContent.style.opacity = "1";
    }


    // ======================================
    // 5. Current Year in Footer (if available)
    // ======================================

    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


});

/* =========================================
   ORIVANA - DESTINATIONS & PACKAGE SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // All destination information
    const destinations = {

        "africa": [
            {
                name: "Marrakech",
                country: "MOROCCO",
                description: "Discover colorful markets, beautiful Moroccan architecture, traditional food, and unforgettable cultural experiences.",
                tagline: "Discover the Magic of Morocco",
                image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=90",
                price: 950,
                bestTime: "March - May",
                duration: "5 Days / 4 Nights",
                experience: "Culture & Adventure",
                places: ["Jemaa el-Fnaa", "Majorelle Garden", "Bahia Palace"]
            },
            {
                name: "Cairo",
                country: "EGYPT",
                description: "Explore the wonders of ancient Egypt, historic landmarks, traditional markets, and the timeless beauty of the Nile.",
                tagline: "Journey Through Ancient History",
                image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1600&q=90",
                price: 850,
                bestTime: "October - April",
                duration: "4 Days / 3 Nights",
                experience: "History & Culture",
                places: ["Giza Pyramids", "Egyptian Museum", "Khan el-Khalili"]
            },
            {
                name: "Cape Town",
                country: "SOUTH AFRICA",
                description: "Experience dramatic mountains, beautiful coastlines, exciting outdoor activities, and breathtaking natural scenery.",
                tagline: "Where Mountains Meet the Ocean",
                image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1600&q=90",
                price: 1450,
                bestTime: "November - March",
                duration: "6 Days / 5 Nights",
                experience: "Nature & Adventure",
                places: ["Table Mountain", "Cape Point", "Camps Bay"]
            }
        ],

        "asia": [
            {
                name: "Bali",
                country: "INDONESIA",
                description: "Escape to tropical beaches, green rice terraces, peaceful temples, and beautiful island landscapes.",
                tagline: "Find Your Tropical Paradise",
                image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=90",
                price: 1250,
                bestTime: "April - October",
                duration: "7 Days / 6 Nights",
                experience: "Beach & Relaxation",
                places: ["Ubud Rice Terraces", "Uluwatu Temple", "Nusa Penida"]
            },
            {
                name: "Kyoto",
                country: "JAPAN",
                description: "Discover traditional Japanese culture, peaceful gardens, historic temples, and charming streets.",
                tagline: "Experience the Beauty of Japan",
                image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=90",
                price: 1650,
                bestTime: "March - May",
                duration: "6 Days / 5 Nights",
                experience: "Culture & Discovery",
                places: ["Fushimi Inari", "Arashiyama Bamboo Grove", "Kinkaku-ji"]
            },
            {
                name: "Bangkok",
                country: "THAILAND",
                description: "Enjoy vibrant city life, impressive temples, exciting markets, and delicious Thai cuisine.",
                tagline: "Discover the Energy of Thailand",
                image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=90",
                price: 990,
                bestTime: "November - February",
                duration: "5 Days / 4 Nights",
                experience: "City & Culture",
                places: ["Grand Palace", "Wat Arun", "Chatuchak Market"]
            }
        ],

        "europe": [
            {
                name: "Santorini",
                country: "GREECE",
                description: "Enjoy whitewashed villages, blue domes, spectacular sunsets, and unforgettable views of the Aegean Sea.",
                tagline: "A Dream Above the Aegean Sea",
                image: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=1600&q=90",
                price: 1550,
                bestTime: "May - September",
                duration: "5 Days / 4 Nights",
                experience: "Romance & Relaxation",
                places: ["Oia Village", "Fira", "Red Beach"]
            },
            {
                name: "Rome",
                country: "ITALY",
                description: "Walk through centuries of history, discover iconic architecture, and enjoy authentic Italian cuisine.",
                tagline: "Walk Through Living History",
                image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=1600&q=90",
                price: 1350,
                bestTime: "April - June",
                duration: "5 Days / 4 Nights",
                experience: "History & Food",
                places: ["Colosseum", "Trevi Fountain", "Vatican City"]
            },
            {
                name: "Paris",
                country: "FRANCE",
                description: "Experience elegant streets, world-famous landmarks, beautiful museums, and the charm of French culture.",
                tagline: "Fall in Love with Paris",
                image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=90",
                price: 1750,
                bestTime: "April - October",
                duration: "5 Days / 4 Nights",
                experience: "Romance & City Life",
                places: ["Eiffel Tower", "Louvre Museum", "Montmartre"]
            }
        ],

        "north-america": [
            {
                name: "New York",
                country: "USA",
                description: "Discover an exciting city filled with iconic skyscrapers, famous attractions, shopping, and entertainment.",
                tagline: "Feel the Heartbeat of New York",
                image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=90",
                price: 2100,
                bestTime: "April - June",
                duration: "6 Days / 5 Nights",
                experience: "City & Entertainment",
                places: ["Central Park", "Times Square", "Statue of Liberty"]
            },
            {
                name: "Banff",
                country: "CANADA",
                description: "Explore turquoise lakes, mountain scenery, peaceful forests, and unforgettable outdoor adventures.",
                tagline: "Escape into Nature",
                image: "https://images.unsplash.com/photo-1503614472-8c93d56cd938?auto=format&fit=crop&w=1600&q=90",
                price: 1850,
                bestTime: "June - September",
                duration: "6 Days / 5 Nights",
                experience: "Nature & Adventure",
                places: ["Lake Louise", "Moraine Lake", "Banff Gondola"]
            },
            {
                name: "Cancun",
                country: "MEXICO",
                description: "Relax beside turquoise waters, enjoy sunny beaches, and explore the beauty of the Mexican Caribbean.",
                tagline: "Your Caribbean Escape",
                image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?auto=format&fit=crop&w=1600&q=90",
                price: 1400,
                bestTime: "December - April",
                duration: "6 Days / 5 Nights",
                experience: "Beach & Relaxation",
                places: ["Playa Delfines", "Isla Mujeres", "Chichen Itza"]
            }
        ],

        "south-america": [],

        "middle-east": [
            {
                name: "Petra",
                country: "JORDAN",
                description: "Discover the ancient rose-red city, impressive rock-carved monuments, and the fascinating history of Jordan.",
                tagline: "Uncover the Lost City",
                image: "https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=1600&q=90",
                price: 780,
                bestTime: "March - May",
                duration: "4 Days / 3 Nights",
                experience: "History & Adventure",
                places: ["The Treasury", "The Monastery", "Siq"]
            },
            {
                name: "Dubai",
                country: "UAE",
                description: "Experience luxury hotels, modern architecture, exciting shopping, and unforgettable desert adventures.",
                tagline: "Experience Luxury Beyond Limits",
                image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=90",
                price: 1150,
                bestTime: "November - March",
                duration: "5 Days / 4 Nights",
                experience: "Luxury & Shopping",
                places: ["Burj Khalifa", "Palm Jumeirah", "Dubai Marina"]
            },
            {
                name: "Istanbul",
                country: "TURKEY",
                description: "Explore a fascinating city where European and Asian cultures meet, with historic landmarks and beautiful waterfronts.",
                tagline: "Two Continents, One Experience",
                image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1600&q=90",
                price: 920,
                bestTime: "April - June",
                duration: "5 Days / 4 Nights",
                experience: "Culture & Discovery",
                places: ["Hagia Sophia", "Blue Mosque", "Galata Tower"]
            }
        ],

        "indian-ocean": [
            {
                name: "Maldives",
                country: "MALDIVES",
                description: "Escape to crystal-clear waters, private island resorts, white sandy beaches, and peaceful tropical surroundings.",
                tagline: "Discover Your Private Paradise",
                image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=90",
                price: 2250,
                bestTime: "November - April",
                duration: "6 Days / 5 Nights",
                experience: "Luxury & Beach",
                places: ["Maafushi Island", "Malé", "Banana Reef"]
            },
            {
                name: "Mauritius",
                country: "MAURITIUS",
                description: "Discover beautiful beaches, green mountains, tropical gardens, and relaxing island experiences.",
                tagline: "A Beautiful Island Escape",
                image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1600&q=90",
                price: 1900,
                bestTime: "May - December",
                duration: "6 Days / 5 Nights",
                experience: "Nature & Relaxation",
                places: ["Le Morne", "Chamarel Waterfall", "Black River Gorges"]
            },
            {
                name: "Seychelles",
                country: "SEYCHELLES",
                description: "Enjoy peaceful islands, dramatic granite beaches, tropical forests, and spectacular ocean views.",
                tagline: "Find Your Island Paradise",
                image: "https://images.unsplash.com/photo-1589979481223-deb893043163?auto=format&fit=crop&w=1600&q=90",
                price: 2050,
                bestTime: "April - May",
                duration: "6 Days / 5 Nights",
                experience: "Beach & Nature",
                places: ["Anse Lazio", "La Digue", "Morne Seychellois"]
            }
        ]

    };
   window.orivanaDestinations = destinations;

    // Find a destination by its name
    function findDestination(name) {

        for (const region in destinations) {

            const found = destinations[region].find(function (place) {
                return place.name.toLowerCase() === name.toLowerCase();
            });

            if (found) return found;
        }

        return null;
    }


    /* =========================================
       DESTINATIONS PAGE
    ========================================= */

    const cardsContainer = document.getElementById("featured-destinations");
    const regionButtons = document.querySelectorAll(".region-button");
    const searchInput = document.getElementById("destinationSearch");
    const searchButton = document.querySelector(".destination-search button");
    const heading = document.querySelector(".destinations-heading h2");

    if (cardsContainer && regionButtons.length > 0) {

        function displayDestinations(region) {

            const places = destinations[region] || [];
            const searchValue = searchInput
                ? searchInput.value.trim().toLowerCase()
                : "";

            const filteredPlaces = places.filter(function (place) {

                return (
                    place.name.toLowerCase().includes(searchValue) ||
                    place.country.toLowerCase().includes(searchValue) ||
                    place.description.toLowerCase().includes(searchValue)
                );

            });

            cardsContainer.innerHTML = "";

            if (filteredPlaces.length === 0) {

                const message = document.createElement("div");
                message.className = "no-destinations-message";

                message.innerHTML = places.length === 0
                    ? `
                        <span>✈</span>
                        <h3>No Destinations Available Yet</h3>
                        <p>We are working on adding amazing destinations to this region. Please check back soon!</p>
                    `
                    : `
                        <span>⌕</span>
                        <h3>No Destinations Found</h3>
                        <p>Try searching for another place.</p>
                    `;

                cardsContainer.appendChild(message);
                return;
            }

            filteredPlaces.forEach(function (place, index) {

                const card = document.createElement("article");
                card.className = "destination-item";

                card.innerHTML = `
                    <div class="destination-image">
                        <img src="${place.image}" alt="${place.name}" loading="lazy">

                        <span class="destination-number">
                            ${String(index + 1).padStart(2, "0")} / 03
                        </span>
                    </div>

                    <div class="destination-card-info">
                        <span>${place.country}</span>
                        <h3>${place.name}</h3>
                        <p>${place.description}</p>

                        <a href="Package.html?destination=${encodeURIComponent(place.name)}">
                            Explore Destination →
                        </a>
                    </div>
                `;

                cardsContainer.appendChild(card);

            });

        }


        regionButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                regionButtons.forEach(function (item) {
                    item.classList.remove("active");
                });

                this.classList.add("active");

                const selectedRegion = this.dataset.region;

                const regionName = this.querySelector(
                    "span:nth-child(2)"
                ).textContent.trim();

                if (heading) {
                    heading.textContent = "Explore " + regionName;
                }

                if (searchInput) {
                    searchInput.value = "";
                }

                displayDestinations(selectedRegion);

            });

        });


        function searchDestinations() {

            const activeButton = document.querySelector(".region-button.active");

            if (activeButton) {
                displayDestinations(activeButton.dataset.region);
            }

        }

        if (searchButton) {
            searchButton.addEventListener("click", searchDestinations);
        }

        if (searchInput) {

            searchInput.addEventListener("input", searchDestinations);

            searchInput.addEventListener("keydown", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    searchDestinations();
                }
            });

        }

        displayDestinations("africa");
    }

 


});
