<?php
// helpers.php
function require_user() {
  if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Not authenticated']);
    exit;
  }
  return (int)$_SESSION['user_id'];
}

function json_ok($data = []) {
  echo json_encode($data);
  exit;
}

function json_error($msg, $code = 400) {
  http_response_code($code);
  echo json_encode(['error' => $msg]);
  exit;
}

/**
 * Send WhatsApp message.
 * Option A: Twilio WhatsApp API (uncomment and configure).
 * Option B: Log message / no-op in dev.
 */
function send_whatsapp($phone_e164, $text) {
  // --- DEV fallback: log only ---
  // error_log("WHATSAPP TO {$phone_e164}: {$text}");
  // return true;

  // --- Twilio Example ---
  /*
  $sid   = 'TWILIO_ACCOUNT_SID';
  $token = 'TWILIO_AUTH_TOKEN';
  $from  = 'whatsapp:+14155238886'; // Twilio Sandbox or your WA sender
  $to    = 'whatsapp:+' . preg_replace('/\D/', '', $phone_e164);

  $ch = curl_init("https://api.twilio.com/2010-04-01/Accounts/{$sid}/Messages.json");
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_USERPWD => "{$sid}:{$token}",
    CURLOPT_POSTFIELDS => http_build_query([
      'From' => $from,
      'To'   => $to,
      'Body' => $text
    ])
  ]);
  $resp = curl_exec($ch);
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  return $code >= 200 && $code < 300;
  */
  return true;
}
