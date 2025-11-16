<?php
require_once 'config.php';

header('Content-Type: application/json');

$conn = getDBConnection();

$sql = "SELECT event_id, title, date, venue, description FROM events ORDER BY date DESC";
$result = $conn->query($sql);

$events = array();

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $events[] = $row;
    }
}

echo json_encode($events);

$conn->close();
?>