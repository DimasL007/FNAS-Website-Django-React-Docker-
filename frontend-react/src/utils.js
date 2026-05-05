const BASE_HOST = window.location.hostname === 'localhost'
    ? 'http://localhost'
    : `http://${window.location.hostname}`;

export function getImageUrl(imagePath) {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    if (imagePath.startsWith('/media')) return `${BASE_HOST}${imagePath}`;
    return `${BASE_HOST}/media/${imagePath}`;
}

export function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}