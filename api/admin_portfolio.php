<?php

require_once 'db_connect.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

// Helper to get JSON input
function getJsonInput() {
    return json_decode(file_get_contents("php://input"), true);
}

if ($method === 'GET') {
    // Fetch all items
    $stmt = $pdo->query("SELECT * FROM portfolio_items ORDER BY sort_order ASC, created_at DESC");
    echo json_encode($stmt->fetchAll());
} 
elseif ($method === 'POST') {
    // Create new item
    $data = getJsonInput();
    $sql = "INSERT INTO portfolio_items (title, description, category, video_url, thumbnail_url, client_name, role, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $data['title'],
        $data['description'],
        $data['category'],
        $data['video_url'],
        $data['thumbnail_url'],
        $data['client_name'],
        $data['role'],
        $data['is_featured'] ? 1 : 0,
        $data['sort_order'] ?? 0
    ]);
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
} 
elseif ($method === 'PUT') {
    // Update item
    $data = getJsonInput();
    $sql = "UPDATE portfolio_items SET title=?, description=?, category=?, video_url=?, thumbnail_url=?, client_name=?, role=?, is_featured=?, sort_order=? WHERE id=?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $data['title'],
        $data['description'],
        $data['category'],
        $data['video_url'],
        $data['thumbnail_url'],
        $data['client_name'],
        $data['role'],
        $data['is_featured'] ? 1 : 0,
        $data['sort_order'] ?? 0,
        $data['id']
    ]);
    echo json_encode(['success' => true]);
} 
elseif ($method === 'DELETE') {
    // Delete item
    $id = $_GET['id'] ?? 0;
    $stmt = $pdo->prepare("DELETE FROM portfolio_items WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(['success' => true]);
}
?>
