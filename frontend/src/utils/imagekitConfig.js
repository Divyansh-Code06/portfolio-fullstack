import ImageKit from "imagekit-javascript";

// imagekit-javascript v4 removed authenticationEndpoint.
// Auth tokens (token, signature, expire) must now be fetched manually
// from the backend and passed directly into imagekit.upload().
export const imagekit = new ImageKit({
  publicKey: import.meta.env.VITE_IMAGEKIT_PUBLIC_KEY,
  urlEndpoint: import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT,
});

/**
 * Fetches a fresh auth token set from the backend.
 * Returns { token, signature, expire }.
 */
export const getImageKitAuth = async () => {
  try {
    // 1. Grab the token saved during login
    const token = localStorage.getItem('access_token');

    // 2. Pass the token in the Authorization header
    const response = await fetch('https://portfolio-fullstack-jri9.onrender.com/api/imagekit-auth', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Request failed with status ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    // ImageKit expects token, signature, and expire
    return { 
      token: data.token, 
      signature: data.signature, 
      expire: data.expire 
    };
  } catch (error) {
    console.error("ImageKit authentication error:", error);
    throw new Error(`Authentication request failed: ${error.message}`);
  }
};