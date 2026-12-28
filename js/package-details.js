
// ==========================================
// ORIVANA - PACKAGE DETAILS JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", async function () {

    // ==========================================
    // 1. GET SELECTED DESTINATION
    // ==========================================

    const params = new URLSearchParams(window.location.search);
    const selectedName = params.get("destination");

    const allRegions = window.orivanaDestinations || {};

    const allDestinations = Object.values(allRegions)
        .flat()
        .filter(item => item && typeof item === "object");

    const destination = allDestinations.find(function (item) {
        return item.name &&
            item.name.toLowerCase() ===
            (selectedName || "").toLowerCase();
    });

    // ==========================================
    // 2. HELPER FUNCTIONS
    // ==========================================

    function getElement(id) {
        return document.getElementById(id);
    }

    function setText(id, value) {
        const element = getElement(id);

        if (element) {
            element.textContent = value || "";
        }
    }

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];

        });

    }

    // ==========================================
    // 3. DESTINATION NOT FOUND
    // ==========================================

    if (!destination) {

        document.title = "Destination Not Found | ORIVANA";

        setText("heroName", "Destination Not Found");
        setText("heroCountry", "ORIVANA TRAVEL & TOURISM");

        setText(
            "heroTagline",
            "Sorry, we could not find this destination. Please return to our packages page."
        );

        const placesGrid = getElement("packagePlacesGrid");

        if (placesGrid) {

            placesGrid.innerHTML = `
                <div class="details-empty-message">

                    <h3>Destination Not Found</h3>

                    <p>
                        Please choose a destination from our packages page.
                    </p>

                    <a href="package.html">
                        Back to Packages →
                    </a>

                </div>
            `;

        }

        return;
    }

    // ==========================================
    // 4. DESTINATION INFORMATION
    // ==========================================

    const name = destination.name || "";
    const country = destination.country || "";
    const description = destination.description || "";
    const tagline = destination.tagline || description;
    const image = destination.image || "";
    const price = destination.price || "Contact us";
    const duration = destination.duration || "Not specified";
    const bestTime = destination.bestTime || "All year round";
    const experience = destination.experience || "Travel and exploration";

    document.title = name + " Travel Package | ORIVANA";

    // ==========================================
    // 5. HERO SECTION
    // ==========================================

    setText("heroName", name);
    setText("heroCountry", country);
    setText("heroTagline", tagline);
    setText("heroDuration", duration);

    const hero = getElement("detailsHero");

    if (hero && image) {

        hero.style.backgroundImage = `
            linear-gradient(
                90deg,
                rgba(3,43,56,.92),
                rgba(3,43,56,.35)
            ),
            url("${image}")
        `;

    }

    // ==========================================
    // 6. ABOUT DESTINATION
    // ==========================================

    const aboutImage = getElement("aboutImage");

    if (aboutImage) {

        aboutImage.src = image;
        aboutImage.alt = name;

    }

    setText("aboutImageName", name);
    setText("aboutTitle", "Discover " + name);
    setText("aboutDescription", description || tagline);
    setText("aboutBestTime", bestTime);
    setText("aboutDuration", duration);
    setText("aboutExperience", experience);

    // ==========================================
    // 7. COST INFORMATION
    // ==========================================

    setText("costDestinationName", name);
    setText("costDestinationCountry", country);
    setText("costDuration", duration);

    setText("costAccommodation", "Included in estimate");
    setText("costTransport", "Included in estimate");
    setText("costMeals", "Included in estimate");
    setText("costActivities", "Included in estimate");
    setText("costOther", "Contact for details");

    setText("costTotal", price);

    // ==========================================
    // 8. BOOKING SECTION
    // ==========================================

    setText("bookingCardName", name);
    setText("bookingCardPrice", price);

    const bookingButton = getElement("packageBookButton");

    if (bookingButton) {

        bookingButton.href =
            "booking.html?destination=" +
            encodeURIComponent(name);

    }

    // ==========================================
    // 9. PLACES TO EXPLORE
    // ==========================================

    const placesGrid = getElement("packagePlacesGrid");

    const places = Array.isArray(destination.places)
        ? destination.places
        : [];

    // Get attraction name
    function getPlaceName(place) {

        if (typeof place === "string") {
            return place;
        }

        return place.name || "Explore this place";

    }

    // Get attraction description
    function getPlaceDescription(place) {

        if (typeof place === "object" && place.description) {
            return place.description;
        }

        return "Discover this wonderful attraction and enjoy a memorable experience in " +
            name + ".";

    }

    // Create attraction card
    function createPlaceCard(place, index) {

        const placeName = getPlaceName(place);
        const placeDescription = getPlaceDescription(place);

        return `
            <article class="details-place-card">

                <div
                    class="details-place-gallery"
                    data-gallery="${index}"
                >

                    <div class="gallery-loading">
                        Searching for photos...
                    </div>

                </div>

                <div class="details-place-info">

                    <span>
                        PLACE ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>${escapeHTML(placeName)}</h3>

                    <p>${escapeHTML(placeDescription)}</p>

                </div>

            </article>
        `;

    }

    // Display all attractions
    if (placesGrid) {

        if (places.length > 0) {

            placesGrid.innerHTML = places.map(function (place, index) {

                return createPlaceCard(place, index);

            }).join("");

        } else {

            placesGrid.innerHTML = `
                <div class="details-empty-message">

                    <h3>Places Coming Soon</h3>

                    <p>
                        We are preparing the attractions for this destination.
                    </p>

                </div>
            `;

        }

    }

    // ==========================================
    // 10. SEARCH THREE DIFFERENT IMAGES
    //     FOR EVERY ATTRACTION
    // ==========================================

    // Store used image URLs to prevent repetition
    const usedImageUrls = new Set();

    async function searchAttractionImages(
        placeName,
        destinationName,
        countryName
    ) {

        const searchText =
            placeName + " " + destinationName + " " + countryName;

        const searchParams = new URLSearchParams({

            action: "query",
            generator: "search",
            gsrsearch: searchText,
            gsrnamespace: "6",
            gsrlimit: "40",
            prop: "imageinfo",
            iiprop: "url",
            iiurlwidth: "900",
            format: "json",
            origin: "*"

        });

        const apiURL =
            "https://commons.wikimedia.org/w/api.php?" +
            searchParams.toString();

        try {

            const response = await fetch(apiURL);

            if (!response.ok) {
                throw new Error("Image search failed.");
            }

            const data = await response.json();

            const pages = Object.values(
                data.query?.pages || {}
            );

            const results = [];

            for (const page of pages) {

                const info = page.imageinfo?.[0];

                if (!info || !info.thumburl) {
                    continue;
                }

                // Use original image URL to detect duplicates
                const uniqueKey = info.url || info.thumburl;

                if (usedImageUrls.has(uniqueKey)) {
                    continue;
                }

                usedImageUrls.add(uniqueKey);

                results.push({

                    url: info.thumburl,
                    source: info.descriptionurl || "",
                    original: uniqueKey

                });

                // Stop after finding three different images
                if (results.length === 3) {
                    break;
                }

            }

            return results;

        } catch (error) {

            console.error(
                "Image search error for:",
                placeName,
                error
            );

            return [];

        }

    }

    // ==========================================
    // 11. LOAD THREE PHOTOS FOR EACH PLACE
    // ==========================================

    async function loadAllAttractionImages() {

        usedImageUrls.clear();

        for (let index = 0; index < places.length; index++) {

            const place = places[index];

            const placeName = getPlaceName(place);

            const gallery = document.querySelector(
                `[data-gallery="${index}"]`
            );

            if (!gallery) {
                continue;
            }

            gallery.innerHTML = `
                <div class="gallery-loading">
                    Searching for three different photos...
                </div>
            `;

            // Search for three images online
            const photos = await searchAttractionImages(
                placeName,
                name,
                country
            );

            // No images found
            if (photos.length === 0) {

                gallery.innerHTML = `
                    <div class="gallery-no-images">

                        <span>PHOTO GALLERY</span>

                        <p>
                            No photos available for this attraction.
                        </p>

                    </div>
                `;

                continue;
            }

            // Display available photos
            gallery.innerHTML = photos.map(function (photo, photoIndex) {

                return `
                    <div class="gallery-photo">

                        <img
                            src="${escapeHTML(photo.url)}"
                            alt="${escapeHTML(placeName)} photo ${photoIndex + 1}"
                            loading="lazy"
                        >

                        <span class="gallery-photo-number">
                            0${photoIndex + 1}
                        </span>

                        ${
                            photo.source
                                ? `
                                    <a
                                        href="${escapeHTML(photo.source)}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="gallery-photo-source"
                                    >
                                        View source
                                    </a>
                                `
                                : ""
                        }

                    </div>
                `;

            }).join("");

        }

    }

    // Start loading all attraction galleries
    await loadAllAttractionImages();

    // ==========================================
    // 12. SUITABLE TRAVELERS
    // ==========================================

    const suitableGrid = getElement("suitableGrid");

    const suitableTravelers = [

        {
            icon: "❤️",
            title: "Couples",
            description:
                "Enjoy special moments and beautiful experiences together."
        },

        {
            icon: "👨‍👩‍👧‍👦",
            title: "Families",
            description:
                "Create unforgettable memories with your loved ones."
        },

        {
            icon: "🎒",
            title: "Solo Travelers",
            description:
                "Explore new places and enjoy your own adventure."
        },

        {
            icon: "🌍",
            title: "Adventure Lovers",
            description:
                "Discover new cultures, attractions, and experiences."
        }

    ];

    if (suitableGrid) {

        suitableGrid.innerHTML = suitableTravelers.map(function (traveler) {

            return `
                <article class="suitable-card">

                    <span class="suitable-icon">
                        ${traveler.icon}
                    </span>

                    <h3>${traveler.title}</h3>

                    <p>${traveler.description}</p>

                </article>
            `;

        }).join("");

    }

    // ==========================================
    // END OF ORIVANA PACKAGE DETAILS
    // ==========================================

});
