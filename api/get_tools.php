<?php
require_once 'db_connect.php';

try {
    $stmt = $pdo->query("SELECT * FROM tech_tools");
    echo json_encode($stmt->fetchAll());
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
