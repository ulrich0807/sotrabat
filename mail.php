<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=UTF-8');

function respond(int $status, bool $success): void {
    http_response_code($status);
    echo json_encode(['success' => $success]);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}
$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) respond(400, false);
$values = [];
foreach (['nom', 'prenom', 'email', 'telephone', 'message', 'service'] as $field) {
    if (isset($data[$field]) && !is_string($data[$field])) respond(400, false);
    $values[$field] = trim($data[$field] ?? '');
}
if ($values['nom'] === '' || $values['prenom'] === '' || $values['message'] === '' ||
    !filter_var($values['email'], FILTER_VALIDATE_EMAIL) ||
    preg_match('/[\r\n]/', $values['email']) ||
    strlen($values['message']) > 15000 || strlen($values['email']) > 254) {
    respond(400, false);
}
$service = preg_replace('/[\r\n]+/', ' ', $values['service']) ?: 'Contact général';
$subject = 'Demande de devis - ' . substr($service, 0, 180);
$body = "Nouvelle demande depuis : " . $service . "\n\n";
$body .= "Prénom : " . $values['prenom'] . "\nNom : " . $values['nom'] . "\n";
$body .= "E-mail : " . $values['email'] . "\nTéléphone : " . $values['telephone'] . "\n\n";
$body .= "Message :\n" . $values['message'] . "\n";
$headers = "From: webmaster@sotrabat.ch\r\n";
$headers .= "Reply-To: " . $values['email'] . "\r\n";
$headers .= "MIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$sent = @mail('contact@sotrabat.ch', $subject, $body, $headers);
respond($sent ? 200 : 500, $sent);
