import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-vitest"],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  viteFinal: async (config) => {
    // config.optimizeDeps = {
    //   ...config.optimizeDeps,
    //   entries: ["src/**/*.stories.@(js|jsx|ts|tsx)"],
    // };
    return config;
  },
};

export default config;
