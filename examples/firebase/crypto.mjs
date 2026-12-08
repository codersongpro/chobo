// 메모 원문은 네트워크로 보내기 전에 AES-GCM으로 암호화합니다.
// salt와 IV는 비밀이 아니며 암호문과 함께 저장합니다. 암구호는 저장하지 않습니다.
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const toBase64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const fromBase64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
async function derive(passphrase, salt) {
  const material = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'}, material, {name:'AES-GCM',length:256}, false, ['encrypt','decrypt']);
}
export async function encryptMemo(plain, passphrase, owner) {
  if (!plain.trim() || plain.length > 1000) throw new Error('메모는 1~1000자로 입력하세요.');
  if (passphrase.length < 16) throw new Error('암구호는 16자 이상이어야 합니다.');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await derive(passphrase, salt);
  const encrypted = await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(owner)}, key, encoder.encode(plain));
  return {ciphertext:toBase64(encrypted),iv:toBase64(iv),salt:toBase64(salt)};
}
export async function decryptMemo(record, passphrase, owner) {
  const key = await derive(passphrase, fromBase64(record.salt));
  const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv:fromBase64(record.iv),additionalData:encoder.encode(owner)}, key, fromBase64(record.ciphertext));
  return decoder.decode(plain);
}
