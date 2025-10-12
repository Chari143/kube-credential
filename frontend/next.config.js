/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // env: {
  //   CREDENTIAL_ISSUANCE_API: process.env.CREDENTIAL_ISSUANCE_API || 'http://localhost:3001',
  //   CREDENTIAL_VERIFICATION_API: process.env.CREDENTIAL_VERIFICATION_API || 'http://localhost:3004',
  // },
}

module.exports = nextConfig