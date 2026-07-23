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
  const response = await fetch("http://localhost:8000/api/imagekit-auth");
  if (!response.ok) {
    throw new Error(`ImageKit auth request failed: ${response.status} ${response.statusText}`);
  }
  const authParams = await response.json();
  // Validate that the backend returned the required fields
  if (!authParams.token || !authParams.signature || !authParams.expire) {
    throw new Error("ImageKit auth response is missing required fields (token, signature, expire).");
  }
  return authParams;
};