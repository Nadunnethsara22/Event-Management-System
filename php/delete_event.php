<?php
require_once 'config.php';

header('Content-Type: application/json');

// Check if user is admin
if (!isset($_SESSION['is_admin']) || $_SESSION['is_admin'] != 1) {
    echo json_encode(['success' => false, 'message' => 'Unauthorized access']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $eventId = isset($_POST['event_id']) ? intval($_POST['event_id']) : 0;
    
    if ($eventId <= 0) {
        echo json_encode(['success' => false, 'message' => 'Invalid event ID']);
        exit;
    }
    
    $conn = getDBConnection();
    
    // Delete registrations first
    $stmt1 = $conn->prepare("DELETE FROM registrations WHERE event_id = ?");
    $stmt1->bind_param("i", $eventId);
    $stmt1->execute();
    $stmt1->close();
    
    // Delete event
    $stmt2 = $conn->prepare("DELETE FROM events WHERE event_id = ?");
    $stmt2->bind_param("i", $eventId);
    
    if ($stmt2->execute()) {
        echo json_encode(['success' => true, 'message' => 'Event deleted successfully']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to delete event']);
    }
    
    $stmt2->close();
    $conn->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>