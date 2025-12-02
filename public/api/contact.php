<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "loislive_db";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die(json_encode(["status" => "error", "message" => "Connection failed: " . $conn->connect_error]));
}

// Get POST data
$data = json_decode(file_get_contents("php://input"));

if (isset($data->name) && isset($data->email) && isset($data->message)) {
    $name = $conn->real_escape_string($data->name);
    $email = $conn->real_escape_string($data->email);
    $message = $conn->real_escape_string($data->message);

    $sql = "INSERT INTO contacts (name, email, message) VALUES ('$name', '$email', '$message')";

    if ($conn->query($sql) === TRUE) {
        // Send email
        $to = "luisalfonzohl@gmail.com, luishljobs@gmail.com";
        $subject = "Nuevo Contacto desde Loislive";
        $email_message = "Has recibido un nuevo mensaje de contacto:\n\n";
        $email_message .= "Nombre: " . $name . "\n";
        $email_message .= "Email: " . $email . "\n";
        $email_message .= "Mensaje: " . $message . "\n";
        
        $headers = "From: no-reply@loislive.com" . "\r\n" .
                   "Reply-To: " . $email . "\r\n" .
                   "X-Mailer: PHP/" . phpversion();

        // Attempt to send email (this relies on XAMPP configuration)
        @mail($to, $subject, $email_message, $headers);

        echo json_encode(["status" => "success", "message" => "New record created successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error: " . $sql . "<br>" . $conn->error]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid input"]);
}

$conn->close();
?>
