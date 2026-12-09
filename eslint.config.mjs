import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/", "playwright-report/", "test-results/"] },
  ...next,
  ...ts,
  {
    rules: {
      // Internal links are plain <a> on purpose: components/Shell.tsx turns them into section scrolls, the contact
      // pop-up or animated page transitions, and they keep working without JavaScript. <Link> would bypass that.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
];

export default config;
