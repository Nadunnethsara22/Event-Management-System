<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $userId = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;
    $eventId = isset($_POST['event_id']) ? intval($_POST['event_id']) : 0;
    
    if (!$userId) {
        echo json_encode(['success' => false, 'message' => 'Please login to register']);
        exit;
    }
    
    if ($eventId <= 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid event']);
        exit;
    }
    
    $conn = getDBConnection();
    
    // Check if already registered
    $checkStmt = $conn->prepare("SELECT reg_id FROM registrations WHERE user_id = ? AND event_id = ?");
    $checkStmt->bind_param("ii", $userId, $eventId);
    $checkStmt->execute();
    $checkStmt->store_result();
    
    if ($checkStmt->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Already registered for this event']);
        $checkStmt->close();
        $conn->close();
        exit;
    }
    $checkStmt->close();
    
    // Register for event
    $stmt = $conn->prepare("INSERT INTO registrations (user_id, event_id) VALUES (?, ?)");
    $stmt->bind_param("ii", $userId, $eventId);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Successfully registered for event']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration failed']);
    }
    
    $stmt->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>