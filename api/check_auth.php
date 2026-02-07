<?php
require_once 'db_connect.php';


if (isset($_SESSION['user_id'])) {
    echo json_encode(['authenticated' => true, 'username' => $_SESSION['username']]);
} else {
    echo json_encode(['authenticated' => false]);
}
?>
