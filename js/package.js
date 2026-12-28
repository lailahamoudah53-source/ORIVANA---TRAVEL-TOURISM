
// ==========================================
// ORIVANA - PACKAGES PAGE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // Get destinations data from script.js
    const destinationsData = window.orivanaDestinations || {};

    // Connect each region with its HTML container
    const regions = [
        {
            key: "africa",
            container: "africaPackages"
        },
        {
            key: "asia",
            container: "asiaPackages"
        },
        {
            key: "europe",
            container: "europePackages"
        },
        {
            key: "northAmerica",
            container: "northAmericaPackages"
        },
        {
            key: "southAmerica",
            container: "southAmericaPackages"
        },
        {
            key: "middleEast",
            container: "middleEastPackages"
        },
        {
            key: "indianOcean",
            container: "indianOceanPackages"
        }
    ];

    // Create one destination card
    function createPackageCard(destination, index, regionName) {

        const image = destination.image || "images/ocean-background.png";
        const name = destination.name || "Destination";
        const country = destination.country || "";
        const description = destination.description || destination.tagline || "";
        const price = destination.price || "Contact us";

        return `
            <article class="package-card">

                <div class="package-card-image">

                    <img
                        src="${image}"
                        alt="${name}"
                        loading="lazy"
                    >

                    <span class="package-card-region">
                        ${regionName}
                    </span>

                    <span class="package-card-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                </div>

                <div class="package-card-info">

                    <span class="package-card-country">
                        ${country}
                    </span>

                    <h3>${name}</h3>

                    <p>${description}</p>

                    <div class="package-card-bottom">

                        <div class="package-card-price">
                            <span>Starting from</span>
                            <strong>${price}</strong>
                        </div>

                        <a
                            class="package-card-readmore"
                            href="package-details.html?destination=${encodeURIComponent(name)}"
                        >
                            READ MORE <span>→</span>
                        </a>

                    </div>

                </div>

            </article>
        `;
    }

    // Display destinations in each region
    function displayPackages() {

        regions.forEach(function (region) {

            const container = document.getElementById(region.container);

            if (!container) return;

            const destinations = destinationsData[region.key] || [];

            if (destinations.length === 0) {

                container.innerHTML = `
                    <div class="packages-no-results">
                        <h3>No Destinations Available Yet</h3>
                        <p>
                            We are preparing exciting travel experiences
                            for this region. Please check back soon.
                        </p>
                    </div>
                `;

                return;
            }

            container.innerHTML = destinations.map(function (destination, index) {

                return createPackageCard(
                    destination,
                    index,
                    region.key
                );

            }).join("");

        });

    }

    // Search destinations
    const searchInput = document.getElementById("packagesSearch");
    const searchButton = document.getElementById("packagesSearchButton");

    function searchPackages() {

        if (!searchInput) return;

        const searchValue = searchInput.value.trim().toLowerCase();

        regions.forEach(function (region) {

            const section = document.getElementById(
                region.key === "northAmerica" ? "north-america-packages" :
                region.key === "southAmerica" ? "south-america-packages" :
                region.key === "middleEast" ? "middle-east-packages" :
                region.key === "indianOcean" ? "indian-ocean-packages" :
                region.key + "-packages"
            );

            const container = document.getElementById(region.container);

            if (!section || !container) return;

            const cards = container.querySelectorAll(".package-card");

            let visibleCards = 0;

            cards.forEach(function (card) {

                const text = card.textContent.toLowerCase();

                const matches = text.includes(searchValue);

                card.style.display = matches ? "" : "none";

                if (matches) visibleCards++;

            });

            if (cards.length > 0) {
                section.style.display = visibleCards > 0 ? "" : "none";
            }

        });

    }

    // Search while typing
    if (searchInput) {
        searchInput.addEventListener("input", searchPackages);
    }

    // Search button
    if (searchButton) {
        searchButton.addEventListener("click", searchPackages);
    }

    // Load all packages
    displayPackages();

});
