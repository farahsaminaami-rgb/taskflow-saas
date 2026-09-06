import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lazy-load heavy vendor bundles at build time.
  experimental: {
    serverActions: {
      bodySizeLimit: "4mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  eslint: {
    // ESLint runs in CI (npm run lint) — keep builds lean.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Typechecking runs via `npm run typecheck`.
    ignoreBuildErrors: true,
  },
  // pdfkit (used by @react-pdf/renderer for invoice PDFs) lazily requires its
  // bundled standard fonts via a hash specifier (#standard-fonts/...) that the
  // serverless bundler cannot statically trace. Explicitly include them in the
  // server output so Netlify packages them into the function bundle.
  outputFileTracingIncludes: {
    "/api/invoices/[invoiceId]/pdf": ["./node_modules/pdfkit/js/standard-fonts/**"],
  },
};

export default nextConfig;