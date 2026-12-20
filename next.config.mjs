/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  // Downloads were renamed to GCG-* in Dec 2026; keep links shared before then working.
  // Internal deal tool: keep every page and download (XLSX, PDF) out of search engines, and set baseline security headers.
  // A robots.txt Disallow is deliberately absent: it would stop crawlers from ever seeing this noindex.
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
      ],
    }];
  },
  async redirects() {
    return ["models", "memos", "studies", "briefs"].map((dir) => ({ source: `/${dir}/ATCO-:file(.*)`, destination: `/${dir}/GCG-:file`, permanent: true }));
  },
};
export default nextConfig;
