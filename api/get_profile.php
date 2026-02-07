<?php
require_once 'db_connect.php';

try {
    $stmt = $pdo->query("SELECT setting_key, setting_value FROM profile_settings");
    $settings = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    echo json_encode($settings);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>
