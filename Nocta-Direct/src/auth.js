// Browser-only demonstration. This does not provide server authentication.
async function derive(password, salt) {
  const enc = new TextEncoder(),
    base = await crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      iterations: 600000,
      salt: enc.encode(salt),
    },
    base,
    256,
  );
  return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
