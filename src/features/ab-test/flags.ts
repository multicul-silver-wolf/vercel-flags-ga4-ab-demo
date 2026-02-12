import { vercelAdapter } from "@flags-sdk/vercel";
import { flag } from "flags/next";

function maybeVercelAdapter() {
  if (!process.env.FLAGS) {
    return undefined;
  }
  return vercelAdapter();
}

export const abDemoEnabled = flag({
  key: "ab-demo-enabled",
  description: "Enable the minimal AB demo (variant comes from cookie)",
  decide: () => true,
  adapter: maybeVercelAdapter(),
});
