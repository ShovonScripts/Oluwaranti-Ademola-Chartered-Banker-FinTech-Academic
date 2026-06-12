<?php
define('LOG_FILE', __DIR__ . '/views.log');
define('ENABLE_TELEGRAM', true);
define('BOT_TOKEN', '8989741457:AAHRcgJMaYBuOLsIKT-Dk1Ct9tbJh_Uqi7M');
define('CHAT_ID', '1432712211');

// Change this to your email for email alerts
define('ALERT_EMAIL', 'demmierant@yahoo.com');

$entry = [
    'time'    => date('Y-m-d H:i:s'),
    'ip'      => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
    'agent'   => $_SERVER['HTTP_USER_AGENT'] ?? 'unknown',
    'referrer'=> $_SERVER['HTTP_REFERER'] ?? 'direct',
    'page'    => $_SERVER['HTTP_REFERER'] ?? 'direct',
];

@file_put_contents(LOG_FILE, json_encode($entry) . PHP_EOL, FILE_APPEND | LOCK_EX);

if (ENABLE_TELEGRAM && BOT_TOKEN !== 'YOUR_BOT_TOKEN_HERE') {
    $msg = "👁️ New page view!\n"
         . "Time: {$entry['time']}\n"
         . "IP: {$entry['ip']}\n"
         . "From: {$entry['referrer']}";

    $url = "https://api.telegram.org/bot" . BOT_TOKEN . "/sendMessage";
    $data = ['chat_id' => CHAT_ID, 'text' => $msg];

    $sent = false;

    if (function_exists('curl_version')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $data,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 8,
            CURLOPT_SSL_VERIFYPEER => false,
        ]);
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);
        if ($httpCode === 200) $sent = true;
    }

    if (!$sent) {
        $opts = ['http' => [
            'method' => 'POST',
            'header' => 'Content-type: application/x-www-form-urlencoded',
            'content' => http_build_query($data),
            'timeout' => 8,
        ]];
        $response = @file_get_contents($url, false, stream_context_create($opts));
        if ($response !== false) $sent = true;
    }

    // Fallback to email if Telegram fails
    if (!$sent && ALERT_EMAIL) {
        $subject = "👁️ New Visit — ademola.nashub.uk";
        $body = "Time: {$entry['time']}\nIP: {$entry['ip']}\nReferrer: {$entry['referrer']}\nAgent: {$entry['agent']}";
        @mail(ALERT_EMAIL, $subject, $body, "From: no-reply@ademola.nashub.uk");
    }
}

header('Content-Type: image/gif');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
echo base64_decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
