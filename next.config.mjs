import visibility from './src/config/siteFeatures.cjs';

/** @type {import('next').NextConfig} */
const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    qualities: [85],
  },
  async redirects() {
    return visibility.hiddenRouteRedirects.map(({ source, destination }) => ({
      source: `${source}/:path*`,
      destination,
      permanent: false,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
