<?php
require_once 'db_connect.php';

try {
    $stmt = $pdo->query("SELECT * FROM portfolio_items ORDER BY sort_order ASC, created_at DESC");
    $items = $stmt->fetchAll();
    echo json_encode($items);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch portfolio: ' . $e->getMessage()]);
}
?>
