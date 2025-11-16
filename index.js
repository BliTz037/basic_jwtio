import { decodeJWT, generateSampleJwt, verify } from "./jwt.js";

const jwtInput            = document.getElementById("jwtInput");
const secretInput         = document.getElementById("secretInput");
const payloadOutput       = document.getElementById("payloadOutput");
const payloadHeaderOutput = document.getElementById("payloadHeaderOutput");
const verifyResult        = document.getElementById("verifyResult");

let { jwt, secret }                   = await generateSampleJwt();
let { decodedPayload, decodedHeader } = await decodeJWT(jwt);

console.log("Decoded Header:", decodedHeader);

jwtInput.value                  = jwt;
secretInput.value               = secret;
payloadOutput.textContent       = JSON.stringify(decodedPayload, null, 2);
payloadHeaderOutput.textContent = JSON.stringify(decodedHeader, null, 2);

verifyJwt();

jwtInput.addEventListener("input", updateJwtInput);
secretInput.addEventListener("input", verifyJwt);

async function updateJwtInput() {
  const jwt = jwtInput.value;
  try {
    const { decodedPayload, decodedHeader } = await decodeJWT(jwt);
    payloadOutput.textContent = JSON.stringify(decodedPayload, null, 2);
    payloadHeaderOutput.textContent = JSON.stringify(decodedHeader, null, 2);
  } catch (error) {
    payloadOutput.textContent = "Invalid JWT";
    payloadHeaderOutput.textContent = "Invalid JWT";
    return;
  }
  verifyJwt();
}

async function verifyJwt() {
  try {
    await verify(jwtInput.value, secretInput.value);
    verifyResult.innerHTML = "Verification successful";
    verifyResult.style.color = "green";
  } catch (verifyError) {
    verifyResult.innerHTML = "Invalid Signature";
    verifyResult.style.color = "red";
  }
}
