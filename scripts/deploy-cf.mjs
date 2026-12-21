import { execSync } from "node:child_process";

const BRANCH_PROJECTS = {
  main: "testnr",
  stage: "pre-testnr",
};

const branch = execSync("git branch --show-current", { encoding: "utf8" }).trim();
const project = BRANCH_PROJECTS[branch];

if (!project) {
  console.error(`Unsupported branch "${branch}". Checkout "main" (testnr) or "stage" (pre-testnr) before deploying.`);
  process.exit(1);
}

console.log(`Deploying branch "${branch}" -> Cloudflare Pages project "${project}"...`);
execSync("npm run build", { stdio: "inherit" });
execSync(`npx wrangler pages deploy dist --project-name=${project} --branch=${branch}`, {
  stdio: "inherit",
});
