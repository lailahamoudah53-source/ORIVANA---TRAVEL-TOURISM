
<?php

// ==========================================
// ORIVANA - SAVE BOOKING
// ==========================================

header("Content-Type: application/json; charset=UTF-8");

// Return JSON responses
function sendResponse($success, $message, $bookingID = null) {

    echo json_encode([
        "success" => $success,
        "message" => $message,
        "bookingID" => $bookingID
    ]);

    exit;
}

// Accept POST requests only
if ($_SERVER["REQUEST_METHOD"] !== "POST") {

    http_response_code(405);

    sendResponse(false, "Invalid request method.");

}

// ==========================================
// 1. RECEIVE FORM DATA
// ==========================================

$fullName = trim($_POST["fullName"] ?? "");

$email = trim($_POST["email"] ?? "");

$phone = trim($_POST["phone"] ?? "");

$nationality = trim($_POST["nationality"] ?? "");

$destination = trim($_POST["destination"] ?? "");

$departureDate = trim($_POST["departureDate"] ?? "");

$returnDate = trim($_POST["returnDate"] ?? "");

$travelers = filter_var(
    $_POST["travelers"] ?? null,
    FILTER_VALIDATE_INT
);

$travelClass = trim($_POST["travelClass"] ?? "");

$requests = trim($_POST["requests"] ?? "");


// ==========================================
// 2. VALIDATE REQUIRED DATA
// ==========================================

if (
    $fullName === "" ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $phone === "" ||
    $destination === "" ||
    $departureDate === "" ||
    $returnDate === "" ||
    $travelers === false ||
    $travelers < 1 ||
    $travelers > 10
) {

    sendResponse(
        false,
        "Please fill in all required fields correctly."
    );

}


// ==========================================
// 3. VALIDATE TRAVEL DATES
// ==========================================

$departure = DateTime::createFromFormat(
    "Y-m-d",
    $departureDate
);

$return = DateTime::createFromFormat(
    "Y-m-d",
    $returnDate
);

if (
    !$departure ||
    !$return ||
    $departure->format("Y-m-d") !== $departureDate ||
    $return->format("Y-m-d") !== $returnDate ||
    $departureDate < date("Y-m-d") ||
    $returnDate <= $departureDate
) {

    sendResponse(
        false,
        "Please select valid travel dates."
    );

}


// ==========================================
// 4. CONNECT TO DATABASE
// ==========================================

try {

    require_once __DIR__ . "/db.php";


    // ==========================================
    // 5. INSERT BOOKING INTO DATABASE
    // ==========================================

    $sql = "INSERT INTO bookings (

        full_name,
        email,
        phone,
        nationality,
        destination,
        departure_date,
        return_date,
        travelers,
        travel_class,
        special_requests

    ) VALUES (

        :full_name,
        :email,
        :phone,
        :nationality,
        :destination,
        :departure_date,
        :return_date,
        :travelers,
        :travel_class,
        :special_requests

    )";

    $stmt = $conn->prepare($sql);

    $stmt->execute([

        ":full_name" => $fullName,

        ":email" => $email,

        ":phone" => $phone,

        ":nationality" => $nationality,

        ":destination" => $destination,

        ":departure_date" => $departureDate,

        ":return_date" => $returnDate,

        ":travelers" => $travelers,

        ":travel_class" => $travelClass,

        ":special_requests" => $requests

    ]);


    // ==========================================
    // 6. GET NEW BOOKING ID
    // ==========================================

    $bookingID = $conn->lastInsertId();


    // ==========================================
    // 7. RETURN SUCCESS RESPONSE
    // ==========================================

    sendResponse(
        true,
        "Your booking has been submitted successfully!",
        $bookingID
    );


} catch (PDOException $e) {

    http_response_code(500);

    error_log("ORIVANA Database Error: " . $e->getMessage());

    sendResponse(
        false,
        "Database Error: " . $e->getMessage()
    );

}

?>
