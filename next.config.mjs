/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  // Downloads were renamed to GCG-* in Dec 2026; keep links shared before then working.
  async redirects() {
    return ["models", "memos", "studies", "briefs"].map((dir) => ({ source: `/${dir}/ATCO-:file(.*)`, destination: `/${dir}/GCG-:file`, permanent: true }));
  },
};
export default nextConfig;
