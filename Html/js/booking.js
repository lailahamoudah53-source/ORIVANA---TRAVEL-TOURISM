
/* ==========================================
   ORIVANA - BOOKING JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. GET HTML ELEMENTS
    // ==========================================

    const bookingForm = document.getElementById("bookingForm");

    const destinationSelect = document.getElementById("destination");

    const departureDate = document.getElementById("departureDate");

    const returnDate = document.getElementById("returnDate");

    const travelersSelect = document.getElementById("travelers");

    const travelClass = document.getElementById("travelClass");

    const summaryDestination = document.getElementById("summaryDestination");

    const summaryName = document.getElementById("summaryName");

    const summaryDuration = document.getElementById("summaryDuration");

    const summaryTravelers = document.getElementById("summaryTravelers");

    const summaryClass = document.getElementById("summaryClass");

    const summaryPrice = document.getElementById("summaryPrice");

    const summaryImage = document.querySelector(".summary-image");

    const successMessage = document.getElementById("bookingSuccess");

    const closeSuccess = document.getElementById("closeSuccess");


    // ==========================================
    // 2. DESTINATION DATA
    // ==========================================

    const allRegions = window.orivanaDestinations || {};

    const allDestinations = Object.values(allRegions).flat();

    const params = new URLSearchParams(window.location.search);

    const selectedDestination = params.get("destination");


    // ==========================================
    // 3. SET MINIMUM TRAVEL DATE
    // ==========================================

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    departureDate.min = localToday;
    returnDate.min = localToday;


    // ==========================================
    // 4. FIND DESTINATION INFORMATION
    // ==========================================

    function findDestination(destinationName) {

        return allDestinations.find(function (item) {

            return item.name &&
                item.name.toLowerCase() ===
                destinationName.toLowerCase();

        });

    }


    // ==========================================
    // 5. UPDATE BOOKING SUMMARY
    // ==========================================

    function updateSummary() {

        const destinationName = destinationSelect.value;

        const selected = findDestination(destinationName);

        const travelers = travelersSelect.value;

        const selectedClass = travelClass.value;

        const startDate = departureDate.value;

        const endDate = returnDate.value;

        // Destination
        if (destinationName) {

            summaryDestination.textContent = destinationName;

            summaryName.textContent = destinationName;

        } else {

            summaryDestination.textContent = "Your Dream Trip";

            summaryName.textContent = "Not selected";

        }

        // Destination image
        if (selected && selected.image && summaryImage) {

            summaryImage.style.backgroundImage = `
                url("${selected.image}")
            `;

        }

        // Duration
        if (startDate && endDate && endDate >= startDate) {

            const start = new Date(startDate + "T00:00:00");

            const end = new Date(endDate + "T00:00:00");

            const days = Math.round(
                (end - start) / (1000 * 60 * 60 * 24)
            );

            summaryDuration.textContent =
                days + (days === 1 ? " Day" : " Days");

        } else {

            summaryDuration.textContent = "Select dates";

        }

        // Travelers
        summaryTravelers.textContent =
            travelers + (travelers === "1" ? " Traveler" : " Travelers");

        // Travel class
        summaryClass.textContent = selectedClass;

        // Package price
        summaryPrice.textContent =
            selected && selected.price
                ? selected.price
                : "Contact for price";

    }


    // ==========================================
    // 6. SELECT DESTINATION FROM URL
    // ==========================================

    if (selectedDestination) {

        const selectedOption = Array.from(
            destinationSelect.options
        ).find(function (option) {

            return option.value.toLowerCase() ===
                selectedDestination.toLowerCase();

        });

        if (selectedOption) {

            destinationSelect.value = selectedOption.value;

        }

    }

    // Initial summary
    updateSummary();


    // ==========================================
    // 7. UPDATE SUMMARY WHEN USER CHANGES DATA
    // ==========================================

    destinationSelect.addEventListener("change", updateSummary);

    departureDate.addEventListener("change", function () {

        // Return date cannot be earlier than departure date
        returnDate.min = departureDate.value || localToday;

        if (
            returnDate.value &&
            returnDate.value < departureDate.value
        ) {

            returnDate.value = "";

        }

        updateSummary();

    });

    returnDate.addEventListener("change", updateSummary);

    travelersSelect.addEventListener("change", updateSummary);

    travelClass.addEventListener("change", updateSummary);


    // ==========================================
    // 8. BOOKING FORM VALIDATION AND DATABASE
    // ==========================================

  
// ==========================================
// 8. BOOKING FORM VALIDATION AND DATABASE
// ==========================================

bookingForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    if (!bookingForm.checkValidity()) {

        bookingForm.reportValidity();
        return;

    }

    // Validate dates
    if (returnDate.value <= departureDate.value) {

        alert("Return date must be after departure date.");
        returnDate.focus();
        return;

    }

    // Validate destination
    if (!destinationSelect.value) {

        alert("Please choose your destination.");
        destinationSelect.focus();
        return;

    }

    // Collect form data
    const formData = new FormData(bookingForm);

    try {

        // Send data to PHP
        const response = await fetch("booking.php", {

            method: "POST",
            body: formData

        });

        // Read server response
        const responseText = await response.text();

        console.log("Server Status:", response.status);
        console.log("Server Response:", responseText);

        // Convert response to JSON
        let serverResult;

        try {

            serverResult = JSON.parse(responseText);

        } catch (error) {

            console.error("Invalid JSON:", responseText);

            alert("The server returned an invalid response. Check booking.php.");

            return;

        }

        if (!response.ok) {

            alert(serverResult.message || "Server error.");

            return;

        }

        if (serverResult.success) {

            // Show success message
            successMessage.classList.add("show");

            // Display booking ID
            const messageElement = successMessage.querySelector("p");

            if (messageElement && serverResult.bookingID) {

                messageElement.textContent =
                    "Your booking has been submitted successfully! Booking ID: " +
                    serverResult.bookingID;

            }

            console.log("Booking saved successfully!");

        } else {

            alert(serverResult.message || "Booking failed.");

        }

    } catch (error) {

        console.error("Booking Error:", error);

        alert("Unable to connect to the server. Please try again.");

    }

});


    // ==========================================
    // 9. CLOSE SUCCESS MESSAGE
    // ==========================================

    closeSuccess.addEventListener("click", function () {

        successMessage.classList.remove("show");

        bookingForm.reset();

        returnDate.min = localToday;

        updateSummary();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    // ==========================================
    // 10. FOOTER YEAR
    // ==========================================

    const yearElement = document.getElementById("bookingYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }

});
