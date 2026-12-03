/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  // Downloads were renamed ATCO-* -> GCG-* when Great Captain Group became the sponsor (Dec 2026); keep old links working.
  async redirects() {
    return ["models", "memos", "studies", "briefs"].map((dir) => ({ source: `/${dir}/ATCO-:file(.*)`, destination: `/${dir}/GCG-:file`, permanent: true }));
  },
};
export default nextConfig;
