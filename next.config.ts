import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  reactCompiler: true,
  distDir: 'out',
  images: {
    unoptimized: true
  },
  experimental: {
    optimizePackageImports: ['@/components']
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
  },
  // Headers don't work with static export, so commenting out
  // async headers() {
  //   return [
  //     {
  //       source: '/(.*)',
  //       headers: [
  //         {
  //           key: 'Content-Security-Policy',
  //           value: `
  //             default-src 'self';
  //             script-src 'self' 'unsafe-inline' 'unsafe-eval' https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com;
  //             style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com;
  //             font-src 'self' https://fonts.gstatic.com https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com;
  //             img-src 'self' data: https: https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com;
  //             connect-src 'self' https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com wss://ap-south-1.dl.watson-orchestrate.ibm.com wss://*.watson-orchestrate.ibm.com;
  //             frame-src 'self' https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com;
  //             child-src 'self' https://ap-south-1.dl.watson-orchestrate.ibm.com https://*.watson-orchestrate.ibm.com;
  //           `.replace(/\s+/g, ' ').trim()
  //         },
  //         {
  //           key: 'X-Frame-Options',
  //           value: 'DENY'
  //         },
  //         {
  //           key: 'X-Content-Type-Options',
  //           value: 'nosniff'
  //         },
  //         {
  //           key: 'Referrer-Policy',
  //           value: 'strict-origin-when-cross-origin'
  //         }
  //       ]
  //     }
  //   ]
  // }
};

export default nextConfig;
