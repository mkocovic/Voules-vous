import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport && {
    output: "export",
    assetPrefix: "./",
    images: { unoptimized: true },
  }),
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
