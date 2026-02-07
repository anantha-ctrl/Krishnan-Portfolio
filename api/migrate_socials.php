<?php
require_once 'db_connect.php';

$defaults = [
    'social_linkedin' => 'https://www.linkedin.com/in/krishnan-k-903703353',
    'social_github' => 'https://github.com/krishnan-ctrl',
    'social_email' => 'Kk9429848@gmail.com'
];

try {
    $stmt = $pdo->prepare("INSERT IGNORE INTO profile_settings (setting_key, setting_value) VALUES (:key, :value)");
    
    foreach ($defaults as $key => $value) {
        // Check if exists first to avoid overwriting allow empty/custom
        // But INSERT IGNORE ignores if key exists.
        // What if key exists but value is different? 
        // We only want to seed if NOT exists.
        // INSERT IGNORE works on UNIQUE constraint of setting_key.
        $stmt->execute(['key' => $key, 'value' => $value]);
    }
    
    echo "Social links migration successful.";

} catch (PDOException $e) {
    echo "Error: " . $e->getMessage();
}
?>
