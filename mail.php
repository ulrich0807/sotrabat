<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

$json = file_get_contents('php://input');
$donnees = json_decode($json);

if (!empty($donnees->nom) && !empty($donnees->email) && !empty($donnees->message)) {

    $destinataire = "contact@sotrabat.ch";

    // NOUVEAU : On récupère le nom du service (ou "Contact Général" par défaut)
    $nomService = !empty($donnees->service) ? htmlspecialchars($donnees->service) : 'Contact Général';
    $sujet = "Demande de devis - " . $nomService;

    $contenu = "Nouvelle demande depuis la page : " . $nomService . "\n\n";
    $contenu .= "Nom : " . htmlspecialchars($donnees->nom) . "\n";
    $contenu .= "Email : " . htmlspecialchars($donnees->email) . "\n";
    $contenu .= "Téléphone : " . htmlspecialchars($donnees->telephone) . "\n\n";
    $contenu .= "Message :\n" . htmlspecialchars($donnees->message) . "\n";

    $entetes = "From: webmaster@sotrabat.ch\r\n";
    $entetes .= "Reply-To: " . htmlspecialchars($donnees->email) . "\r\n";

    if(mail($destinataire, $sujet, $contenu, $entetes)) {
        http_response_code(200);
        echo json_encode(["success" => true]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false]);
    }
} else {
    http_response_code(400);
    echo json_encode(["success" => false]);
}
?>
