/** @type {import('next').NextConfig} */

const nextConfig = {
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'dev-pilates.s3.amazonaws.com',
          // port: '',
          // pathname: '/account123/**',
        },
        {
          protocol: 'https',
          hostname: 'pilates-local.s3.amazonaws.com',
          // port: '',
          // pathname: '/account123/**',
        },
        {
          protocol: 'https',
          hostname: 'admin.the-pilatesroom.com',
          // port: '',
          // pathname: '/account123/**',
        },
      ],
      domains: ['pilates-local.s3.amazonaws.com','dev-pilates.s3.amazonaws.com','admin.the-pilatesroom.com'], // Add your image domains here
    },
  };

module.exports = nextConfig
