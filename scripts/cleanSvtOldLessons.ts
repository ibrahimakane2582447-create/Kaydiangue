import fs from "fs";
const appCode = fs.readFileSync("src/App.tsx", "utf-8");
const startToken = `const lessonContent: Record<string, React.ReactNode> = {`;
const endToken = `"L'alphabet phonétique international": (`;

const startIndex = appCode.indexOf(startToken);
const endIndex = appCode.indexOf(endToken);

if (startIndex > -1 && endIndex > -1) {
  const newAppCode = appCode.slice(0, startIndex + startToken.length) + "\n    // SVT lessons are now imported at the end.\n    " + appCode.slice(endIndex);
  fs.writeFileSync("src/App.tsx", newAppCode);
  console.log("Successfully cleaned old SVT lessons from App.tsx!");
} else {
  console.log("Could not find start or end tokens.");
}
