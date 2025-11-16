import * as jose from "./jose.js";

async function generateSampleJwt() {
  const samplePayload = {
    sub: "1234567890",
    name: "Pingu the Penguin",
    team: "API Team",
    admin: true,
  };
  const secret = "your-256-bit-secret";
  const jwt = await generateJWT(samplePayload, secret);
  return { jwt, secret };
}

async function generateJWT(payload, secret) {
  const secretKey = new TextEncoder().encode(secret);
  const alg = "HS256";

  const jwt = await new jose.SignJWT(payload)
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(secretKey);
  return jwt;
}

async function decodeJWT(jwt) {
  return {
    decodedPayload: jose.decodeJwt(jwt),
    decodedHeader: jose.decodeProtectedHeader(jwt)
  };
}

async function verify(jwt, secret) {
  try {
    const secretKey = new TextEncoder().encode(secret);
    const { payload } = await jose.jwtVerify(jwt, secretKey);

    return payload;
  } catch (error) {
    throw new Error("Invalid JWT or signature");
  }
}

export { generateSampleJwt, generateJWT, decodeJWT, verify };
