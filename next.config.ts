import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

const privateAddresses = Object.values(networkInterfaces()).flatMap((entries) =>
  (entries ?? [])
    .filter(({ family, internal, address }) =>
      family === "IPv4" && !internal && /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address),
    )
    .map(({ address }) => address),
);

const nextConfig: NextConfig = {
  allowedDevOrigins: [...new Set(["192.168.254.120", "10.0.60.255", ...privateAddresses])],
};

export default nextConfig;
