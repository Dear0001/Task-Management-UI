/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Image uploads go through the `handleUploadImage` server action (src/action/Test.js).
    // Next's default server-action body limit is 1MB, which silently fails for any
    // real photo — the upload throws, gets swallowed by a try/catch, and the phase's
    // image field is left unchanged with no error shown to the user.
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8080",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "9000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8080",
        pathname: "/**",
      },
    ],
  },

  env: {
    NExT_APIURL: "http://35.240.247.119:8080/api/v1/",
    NEXTAUTH_URL: "http://localhost:3000/",
  },
};

export default nextConfig;