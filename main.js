const isDebugMode = () => {
  const isDebug = process.env.NODE_ENV === 'development';
  console.log('NODE_ENV:', process.env.NODE_ENV);
  console.log('Debug mode:', isDebug);
  return isDebug;
};

function encodeToBase64(...args) {
  try {
    const data = args.join(':');
    const encoded = Buffer.from(data, 'utf8').toString('base64');
    console.log('Base64 encoded:', encoded);
    return encoded;
  } catch (error) {
    console.error('Base64 encode error:', error.message);
    throw error;
  }
}

function encodeToHex(...args) {
  try {
    const data = args.join(':');
    const encoded = Buffer.from(data, 'utf8').toString('hex');
    console.log('Hex encoded:', encoded);
    return encoded;
  } catch (error) {
    console.error('Hex encode error:', error.message);
    throw error;
  }
}

function decodeFromBase64(base64String) {
  try {
    const decoded = Buffer.from(base64String, 'base64').toString('utf8');
    console.log('Base64 decoded:', decoded);
    return decoded;
  } catch (error) {
    console.error('Base64 decode error:', error.message);
    throw error;
  }
}

function decodeFromHex(hexString) {
  try {
    const decoded = Buffer.from(hexString, 'hex').toString('utf8');
    console.log('Hex decoded:', decoded);
    return decoded;
  } catch (error) {
    console.error('Hex decode error:', error.message);
    throw error;
  }
}

function safeDecodeFromBase64(base64String) {
  const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

  try {
    if (!base64Regex.test(base64String)) {
      throw new Error('Invalid base64 string');
    }

    const decoded = Buffer.from(base64String, 'base64').toString('utf8');
    console.log('Safe Base64 decoded:', decoded);
    return decoded;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

function safeDecodeFromHex(hexString) {
  const hexRegex = /^[0-9a-fA-F]+$/;

  try {
    if (!hexRegex.test(hexString) || hexString.length % 2 !== 0) {
      throw new Error('Invalid hex string');
    }

    const decoded = Buffer.from(hexString, 'hex').toString('utf8');
    console.log('Safe Hex decoded:', decoded);
    return decoded;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}

const base64Encoded = encodeToBase64('john@email.com', '123', 'extraData');
console.log('Base64 Encoded:', base64Encoded);

const hexEncoded = encodeToHex('john@email.com', '123', 'extraData');
console.log('Hex Encoded:', hexEncoded);

const base64Decoded = decodeFromBase64(base64Encoded);
console.log('Base64 Decoded:', base64Decoded);

const hexDecoded = decodeFromHex(hexEncoded);
console.log('Hex Decoded:', hexDecoded);

const safeBase64Decoded = safeDecodeFromBase64(base64Encoded);
console.log('Safe Base64 Decoded:', safeBase64Decoded);

const safeHexDecoded = safeDecodeFromHex(hexEncoded);
console.log('Safe Hex Decoded:', safeHexDecoded);