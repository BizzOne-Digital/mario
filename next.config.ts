import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/request-estimate", destination: "/contact", permanent: true },
      { source: "/services/vinyl-windows", destination: "/services/window-glass-replacement", permanent: true },
      { source: "/blog/benefits-of-modern-vinyl-windows", destination: "/blog/signs-your-window-glass-needs-replacement", permanent: true },
    ];
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Uploaded images are served from MongoDB via /api/uploads/**.
    // Defining localPatterns restricts local images, so public/ folders are listed too.
    localPatterns: [
      { pathname: "/api/uploads/**" },
      { pathname: "/images/**" },
      { pathname: "/logos/**" },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
