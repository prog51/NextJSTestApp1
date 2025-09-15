import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images:{
     
        remotePatterns: [ 
        
             {hostname:"share.google"},
             {hostname:"www.iams.com"}

        ]
   }
};

export default nextConfig;
