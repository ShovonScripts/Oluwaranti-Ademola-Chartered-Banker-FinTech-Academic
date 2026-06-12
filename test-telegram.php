<?php
header('Content-Type: text/plain');
error_reporting(E_ALL);
ini_set('display_errors', 1);

define('BOT_TOKEN', '8989741457:AAHRcgJMaYBuOLsIKT-Dk1Ct9tbJh_Uqi7M');
define('CHAT_ID', '1432712211');

echo "PHP Version: " . PHP_VERSION . "\n\n";

echo "curl: " . (function_exists('curl_version') ? "AVAILABLE" : "NOT AVAILABLE") . "\n";
echo "allow_url_fopen: " . (ini_get('allow_url_fopen') ? "ON" : "OFF") . "\n\n";

$msg = "🔔 Test from ademola.nashub.uk at " . date('Y-m-d H:i:s');
$url = "https://api.telegram.org/bot" . BOT_TOKEN . "/sendMessage";
$data = ['chat_id' => CHAT_ID, 'text' => $msg];

echo "Attempting curl...\n";
if (function_exists('curl_version')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $data,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_SSL_VERIFYPEER => false,
    ]);
    $response = curl_exec($ch);
    $info = curl_getinfo($ch);
    $error = curl_error($ch);
    curl_close($ch);
    echo "HTTP Status: " . $info['http_code'] . "\n";
    echo "Response: " . ($response ?: 'EMPTY') . "\n";
    echo "Error: " . ($error ?: 'NONE') . "\n";
} else {
    echo "Curl not available - trying file_get_contents...\n";
    $opts = ['http' => [
        'method' => 'POST',
        'header' => 'Content-type: application/x-www-form-urlencoded',
        'content' => http_build_query($data),
        'timeout' => 10,
    ]];
    $response = @file_get_contents($url, false, stream_context_create($opts));
    if ($response === false) {
        echo "file_get_contents FAILED\n";
    } else {
        echo "Response: $response\n";
    }
}
