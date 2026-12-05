// Shortcut for querySelector
export function qs(selector, parent = document) {
  return parent.querySelector(selector);
}

// Shows a message to the user (errors or info)
export function showMessage(text) {
  qs("#message").textContent = text;
}

// Clears the message
export function clearMessage() {
  qs("#message").textContent = "";
}