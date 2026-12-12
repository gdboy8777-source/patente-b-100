import path from "path";
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setCodec("h264");
Config.setOverwriteOutput(true);
// WebGL su macchine senza GPU (GitHub Actions): rendering software ANGLE/SwiftShader
Config.setChromiumOpenGlRenderer("swangle");
Config.setConcurrency(2);

// La scena 3D vive in ../patente/src/three/sim3d.ts → "three" deve risolversi dal node_modules di questo progetto
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias ?? {}),
      three: path.resolve(process.cwd(), "node_modules/three"),
    },
  },
}));
