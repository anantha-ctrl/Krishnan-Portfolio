<?php
include 'db_connect.php';
try {
    echo "--- Checking Tables ---\n";
    $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
    echo "Tables found: " . implode(", ", $tables) . "\n";
    
    if (in_array('profile_settings', $tables)) {
        echo "--- Describe profile_settings ---\n";
        $stmt = $pdo->query("DESCRIBE profile_settings");
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
        foreach ($rows as $row) {
            echo implode(" | ", $row) . "\n";
        }
        
        echo "--- Row Count ---\n";
        $count = $pdo->query("SELECT COUNT(*) FROM profile_settings")->fetchColumn();
        echo "Rows: $count\n";
    } else {
        echo "ERROR: profile_settings table MISSING!\n";
    }

} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
