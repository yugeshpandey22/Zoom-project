let IS_PROD = false;   // abhi local me test karne ke liye false

const server = IS_PROD
    ? "https://zoom-backend.onrender.com"  // jab deploy karoge to yaha ka URL
    : "http://localhost:8000";             // abhi ke liye local backend

export default server;
