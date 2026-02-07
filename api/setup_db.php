<?php
header('Content-Type: application/json');

$host = 'localhost';
$username = 'root'; // Default XAMPP
$password = ''; // Default XAMPP
$dbname = 'editor_portfolio_db';

try {
    // Connect to MySQL server
    $pdo = new PDO("mysql:host=$host", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Create Database
    $pdo->exec("CREATE DATABASE IF NOT EXISTS $dbname");
    $pdo->exec("USE $dbname");

    echo "Database '$dbname' created or selected successfully.\n";

    // Create Portfolio Items Table
    $sql_portfolio = "CREATE TABLE IF NOT EXISTS portfolio_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        category VARCHAR(100),
        video_url VARCHAR(255) NOT NULL,
        thumbnail_url VARCHAR(255),
        client_name VARCHAR(255),
        role VARCHAR(255),
        is_featured BOOLEAN DEFAULT 0,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $pdo->exec($sql_portfolio);
    echo "Table 'portfolio_items' ready.\n";

    // Create Services Table
    $sql_services = "CREATE TABLE IF NOT EXISTS services (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        icon VARCHAR(50), -- Lucide icon name
        sort_order INT DEFAULT 0
    )";
    $pdo->exec($sql_services);
    echo "Table 'services' ready.\n";

    // Create Messages Table
    $sql_messages = "CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $pdo->exec($sql_messages);
    echo "Table 'messages' ready.\n";

    // Insert Dummy Data if Empty
    $stmt = $pdo->query("SELECT COUNT(*) FROM portfolio_items");
    if ($stmt->fetchColumn() == 0) {
        $demos = [
            [
                'Nike - Run Wild', 'High energy commercial for Nike new running shoes.', 'Commercial', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '', 'Nike', 'Editor & Colorist', 1, 1
            ],
            [
                'Travel Vlog - Japan', 'Cinematic travel diary through Tokyo and Kyoto.', 'YouTube', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '', 'Self', 'Director & Editor', 1, 2
            ],
            [
                'Fashion Week 2025', 'Highlights from Paris Fashion Week.', 'Event', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '', 'Vogue', 'Editor', 0, 3
            ]
        ];

        $insert = $pdo->prepare("INSERT INTO portfolio_items (title, description, category, video_url, thumbnail_url, client_name, role, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        
        foreach ($demos as $d) {
            $insert->execute($d);
        }
        echo "Dummy portfolio data inserted.\n";
    }

    $stmt = $pdo->query("SELECT COUNT(*) FROM services");
    if ($stmt->fetchColumn() == 0) {
        $services = [
            ['Video Editing', 'High-end post-production for commercials, documentaries, and social content.', 'scissors', 1],
            ['Color Grading', 'Cinematic color correction to give your footage a premium look.', 'palette', 2],
            ['Motion Graphics', 'Custom animations and titles to elevate your story.', 'zap', 3]
        ];
        $insert = $pdo->prepare("INSERT INTO services (title, description, icon, sort_order) VALUES (?, ?, ?, ?)");
        foreach ($services as $s) {
            $insert->execute($s);
        }
        echo "Dummy services data inserted.\n";
    }

} catch (PDOException $e) {
    die("DB Setup Error: " . $e->getMessage());
}
?>
