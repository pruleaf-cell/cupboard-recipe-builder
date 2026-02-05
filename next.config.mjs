const isGithubActions = process.env.GITHUB_ACTIONS || process.env.NODE_ENV === 'production';
const repo = '/cupboard-chef';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: isGithubActions ? repo : '',
  assetPrefix: isGithubActions ? repo : '',
  images: { unoptimized: true }
};

export default nextConfig;
