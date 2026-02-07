<?php
include 'db_connect.php';

try {
    // Table: profile_settings
    $pdo->exec("CREATE TABLE IF NOT EXISTS profile_settings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        setting_key VARCHAR(50) UNIQUE NOT NULL,
        setting_value TEXT
    )");

    // Insert default values if not exist
    $defaults = [
        'profile_photo_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop',
        'resume_url' => '/resume.pdf',
        'bio_text' => 'I am a visual storyteller obsessed with the rhythm of the edit...',
        'years_experience' => '1+',
        'projects_completed' => '10+',
        'views_generated' => '1M+',
        'client_satisfaction' => '100%'
    ];

    $stmt = $pdo->prepare("INSERT IGNORE INTO profile_settings (setting_key, setting_value) VALUES (:key, :value)");
    foreach ($defaults as $key => $value) {
        $stmt->execute(['key' => $key, 'value' => $value]);
    }

    // Table: tech_tools
    $pdo->exec("CREATE TABLE IF NOT EXISTS tech_tools (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        icon VARCHAR(50) NOT NULL,
        color VARCHAR(50) NOT NULL
    )");

    // Insert default tools
    $tools = [
        ['Premiere Pro', 'Scissors', 'text-purple-500'],
        ['After Effects', 'Layers', 'text-indigo-500'],
        ['DaVinci Resolve', 'Palette', 'text-yellow-500'],
        ['Final Cut Pro', 'Film', 'text-pink-500'],
        ['Photoshop', 'Monitor', 'text-blue-500'],
        ['Cinema 4D', 'Cpu', 'text-orange-500']
    ];

    // Check if tools exist to avoid duplicates on re-run
    $check = $pdo->query("SELECT COUNT(*) FROM tech_tools")->fetchColumn();
    if ($check == 0) {
        $stmt = $pdo->prepare("INSERT INTO tech_tools (name, icon, color) VALUES (?, ?, ?)");
        foreach ($tools as $tool) {
            $stmt->execute($tool);
        }
    }

    echo "Migration V2 successful.";

} catch (PDOException $e) {
    http_response_code(500);
    echo "Migration failed: " . $e->getMessage();
}
?>
