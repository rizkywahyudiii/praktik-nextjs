/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Wajib: Agar Next.js menghasilkan file HTML/CSS/JS statis
  
  // Ganti 'nama-repo-kamu' dengan nama repository GitHub kamu.
  // Jika repo kamu formatnya username.github.io, hapus baris basePath ini.
  basePath: '/praktik-nextjs', 
  
  images: {
    unoptimized: true, // Wajib: Karena GitHub Pages tidak support Image Optimization bawaan Next.js
  },
};

export default nextConfig;