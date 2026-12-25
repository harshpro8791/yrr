import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.mastery.academy",
  appName: "MASTERY Academy",
  webDir: "out",
  backgroundColor: "#ffffff",
  android: {
    allowMixedContent: false,
  },
};

export default config;
