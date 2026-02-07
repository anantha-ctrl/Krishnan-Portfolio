<?php
require_once 'db_connect.php';

// Check Authentication
if (!isset($_SESSION['user_id']) && !isset($_SESSION['user'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit();
}

$upload_dir = __DIR__ . '/uploads/';

// Ensure upload directory exists
if (!file_exists($upload_dir)) {
    if (!mkdir($upload_dir, 0777, true)) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to create upload directory.']);
        exit();
    }
}

// Function to handle upload
function handleUpload($file) {
    global $upload_dir;
    
    $allowed_extensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];
    $file_info = pathinfo($file['name']);
    $extension = strtolower($file_info['extension']);

    if (!in_array($extension, $allowed_extensions)) {
        throw new Exception("Invalid file type. Allowed: " . implode(', ', $allowed_extensions));
    }

    // Generate unique filename to prevent overwrites
    $filename = uniqid('upload_') . '.' . $extension;
    $target_path = $upload_dir . $filename;

    if (move_uploaded_file($file['tmp_name'], $target_path)) {
        // Return absolute URL or relative path?
        // Let's use relative path from web root: /api/uploads/filename.ext
        return "/api/uploads/" . $filename;
    } else {
        throw new Exception("Failed to move uploaded file.");
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        if (isset($_FILES['file'])) {
            $url = handleUpload($_FILES['file']);
            echo json_encode(['success' => true, 'url' => $url]);
        } else {
            throw new Exception("No file uploaded.");
        }
    } catch (Exception $e) {
        http_response_code(400);
        echo json_encode(['error' => $e->getMessage()]);
    }
}
?>
