<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="robots" content="noindex,nofollow">
    <title>Visit Logs — Oluwaranti Ademola</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: system-ui, sans-serif; background: #0F172A; color: #F8F7F4; padding: 2rem; }
        h1 { font-size: 1.5rem; margin-bottom: 0.5rem; }
        .total { color: #C9A84C; margin-bottom: 2rem; }
        table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
        th, td { text-align: left; padding: 0.6rem 0.8rem; border-bottom: 1px solid rgba(255,255,255,0.08); }
        th { color: #C9A84C; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; font-size: 0.72rem; }
        tr:hover td { background: rgba(201,168,76,0.05); }
        .badge { display: inline-block; background: rgba(201,168,76,0.15); color: #C9A84C; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
        .empty { text-align: center; padding: 3rem; color: #64748b; }
        .actions { margin-bottom: 1.5rem; }
        .btn { display: inline-block; padding: 0.5rem 1.2rem; border-radius: 6px; border: none; font-size: 0.85rem; cursor: pointer; background: #C9A84C; color: #0F172A; font-weight: 600; }
        .btn:hover { opacity: 0.85; }
    </style>
</head>
<body>
    <h1>📊 Visit Logs</h1>
<?php
$logFile = __DIR__ . '/views.log';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['clear'])) {
    file_put_contents($logFile, '');
    echo '<p style="color:#C9A84C;margin-bottom:1rem;">Log cleared.</p>';
}

$entries = [];
if (file_exists($logFile)) {
    $lines = file($logFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $data = json_decode($line, true);
        if ($data) $entries[] = $data;
    }
}
$entries = array_reverse($entries);
$total = count($entries);
?>
    <p class="total">Total views: <strong><?= $total ?></strong></p>
    <div class="actions">
        <form method="post" style="display:inline;" onsubmit="return confirm('Clear all logs?')">
            <button class="btn" name="clear">Clear Logs</button>
        </form>
    </div>
<?php if ($total === 0): ?>
    <p class="empty">No visits recorded yet.</p>
<?php else: ?>
    <div style="overflow-x:auto;">
        <table>
            <thead>
                <tr>
                    <th>Time</th>
                    <th>IP</th>
                    <th>Referrer</th>
                    <th>User Agent</th>
                </tr>
            </thead>
            <tbody>
<?php foreach ($entries as $e): ?>
                <tr>
                    <td><?= htmlspecialchars($e['time'] ?? '') ?></td>
                    <td><span class="badge"><?= htmlspecialchars($e['ip'] ?? '') ?></span></td>
                    <td><?= htmlspecialchars($e['referrer'] ?? '') ?></td>
                    <td style="font-size:0.78rem;color:#94a3b8;"><?= htmlspecialchars($e['agent'] ?? '') ?></td>
                </tr>
<?php endforeach; ?>
            </tbody>
        </table>
    </div>
<?php endif; ?>
    <p style="margin-top:2rem;font-size:0.78rem;color:#475569;">Accessible only to you — bookmark this page.</p>
</body>
</html>
