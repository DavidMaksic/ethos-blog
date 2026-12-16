/** @type {import('next').NextConfig} */
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig = {
   reactCompiler: true,
   images: {
      qualities: [60],
      minimumCacheTTL: 31556952, // 1 year
      deviceSizes: [640, 750, 828, 1080, 1200, 1920],
      remotePatterns: [
         {
            protocol: 'https',
            hostname: '**',
         },
      ],
   },
   experimental: {
      serverActions: {
         bodySizeLimit: '3mb',
      },
   },
   agentRules: false,
   experimental: {
      agentUpgrade: false,
      agentFeedback: false,
   },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
