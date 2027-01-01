import type { NextConfig } from "next";

const businessWebOrigin = "https://app.fahampesa.com";

const businessAppRoutes = [
  "/access-unavailable",
  "/accounting",
  "/appointments",
  "/branches",
  "/dashboard",
  "/debtors",
  "/expenses",
  "/hotel",
  "/inventory",
  "/invoices",
  "/kitchen",
  "/orders",
  "/pos",
  "/products",
  "/purchases",
  "/reports",
  "/restaurant",
  "/sales",
  "/salon",
  "/services",
  "/settings",
  "/shopping-sheets",
  "/staff",
  "/suppliers",
];

const nextConfig: NextConfig = {
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  async headers() {
    return [{ source: "/downloads/FahamPesaSetup-2027.01.01.1.exe", headers: [{ key: "Content-Type", value: "application/octet-stream" }, { key: "Content-Disposition", value: 'attachment; filename="FahamPesaSetup-2027.01.01.1.exe"' }, { key: "Cache-Control", value: "public, max-age=31536000, immutable" }, { key: "X-Content-Type-Options", value: "nosniff" }] }, { source: "/downloads/FahamPesaSetup-f1606edb.exe", headers: [{ key: "Content-Type", value: "application/octet-stream" }, { key: "Content-Disposition", value: 'attachment; filename="FahamPesaSetup-f1606edb.exe"' }, { key: "Cache-Control", value: "public, max-age=31536000, immutable" }, { key: "X-Content-Type-Options", value: "nosniff" }] }, ...["/api/:path*", "/admin/:path*", "/super-admin/:path*", "/dashboard/:path*", "/staff-dashboard/:path*", "/onboarding/:path*", "/login", "/signup"].map(source=>({source,headers:[{key:"X-Robots-Tag",value:"noindex, nofollow"}]}))];
  },
  async redirects() {
    return [
      { source: "/downloads/FahamPesaSetup-e6976764.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-b071c639.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-357ff504.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-c76899f8.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-b8992195.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-da8bd8d2.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-4b727d1b.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-be504252.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-98ed94d4.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-6dc8cf5d.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-ff1983ec.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-0bf1de16.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-1b10031d.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-26679426.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-24575ca7.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-f4d183e1.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-fe894291.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-aa65a82e.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-6c2ee505.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesaSetup-cb792222.exe", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesa-Windows-Offline-61eee875.zip", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/downloads/FahamPesa-Windows-Offline-44fbd05.zip", destination: "/downloads/FahamPesaSetup-f1606edb.exe", permanent: false },
      { source: "/business/guides/:path*", destination: "/guides/:path*", permanent: true },
      { source: "/subscription", destination: "/business/get-started", permanent: true },
      { source: "/pricing", destination: "/business/get-started", permanent: true },
      { source: "/pricingpage", destination: "/business/get-started", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.fahampesa.com" }],
        destination: "https://fahampesa.com/:path*",
        permanent: true,
      },
      { source: "/login", destination: `${businessWebOrigin}/?intent=login`, permanent: false },
      { source: "/signup", destination: `${businessWebOrigin}/?intent=signup`, permanent: false },
      { source: "/onboarding", destination: `${businessWebOrigin}/?intent=signup`, permanent: false },
      { source: "/forgot-password", destination: `${businessWebOrigin}/?intent=login`, permanent: false },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        ...businessAppRoutes.map((source) => ({
          source,
          destination: `${businessWebOrigin}${source}`,
        })),
        { source: "/api/v1/:path*", destination: `${businessWebOrigin}/api/v1/:path*` },
        { source: "/runtime-config.js", destination: `${businessWebOrigin}/runtime-config.js` },
        { source: "/manifest.webmanifest", destination: `${businessWebOrigin}/manifest.webmanifest` },
        { source: "/sw.js", destination: `${businessWebOrigin}/sw.js` },
        { source: "/index.html", destination: `${businessWebOrigin}/index.html` },
        { source: "/app.bundle.v1.js", destination: `${businessWebOrigin}/app.bundle.v1.js` },
        { source: "/app.bundle.v2.js", destination: `${businessWebOrigin}/app.bundle.v2.js` },
        { source: "/app.bundle.v3.js", destination: `${businessWebOrigin}/app.bundle.v3.js` },
        { source: "/app.bundle.v4.js", destination: `${businessWebOrigin}/app.bundle.v4.js` },
        { source: "/app.bundle.v9.js", destination: `${businessWebOrigin}/app.bundle.v9.js` },
        { source: "/app.bundle.v8.js", destination: `${businessWebOrigin}/app.bundle.v8.js` },
        { source: "/app.bundle.v7.js", destination: `${businessWebOrigin}/app.bundle.v7.js` },
        { source: "/app.bundle.v6.js", destination: `${businessWebOrigin}/app.bundle.v6.js` },
        { source: "/app.bundle.v5.js", destination: `${businessWebOrigin}/app.bundle.v5.js` },
        { source: "/src/:path*", destination: `${businessWebOrigin}/src/:path*` },
        { source: "/packages/:path*", destination: `${businessWebOrigin}/packages/:path*` },
        { source: "/assets/fahampesa-business-logo.svg", destination: `${businessWebOrigin}/assets/fahampesa-business-logo.svg` },
        { source: "/assets/fahampesa-business-logo.png", destination: `${businessWebOrigin}/assets/fahampesa-business-logo.png` },
        { source: "/assets/access-approved-reference.webp", destination: `${businessWebOrigin}/assets/access-approved-reference.webp` },
        { source: "/assets/icon-192.png", destination: `${businessWebOrigin}/assets/icon-192.png` },
        { source: "/assets/icon-512.png", destination: `${businessWebOrigin}/assets/icon-512.png` },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.figma.com',
      },
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
    ],
  },
};

export default nextConfig;



