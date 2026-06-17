
import "dotenv/config";
import { Sandbox } from "@e2b/code-interpreter";

const runSimpleSandbox = async () => {
  const sandbox = await Sandbox.create();
  const projectDir = "/home/user/dummyapp";
  const repoUrl = "https://github.com/Xanthium7/react-vite-ts-template.git";

  await sandbox.commands.run(`git clone ${repoUrl} ${projectDir}`);

  const newAppCode = `
    import React from 'react';
    export default function App() {
      return <h1>Hello from the Sandbox Server!</h1>;
    }
  `;

  await sandbox.files.write(`${projectDir}/src/App.tsx`, newAppCode)

  await sandbox.commands.run('npm install', {cwd: projectDir})
  await sandbox.commands.run('npm run dev -- --host 0.0.0.0 --port 5173', {
    cwd: projectDir,
    background: true, 
  });

  const previewUrl = `https://${sandbox.getHost(5173)}`
  console.log(`Live Dev Preview URL: ${previewUrl}`);

  sandbox.setTimeout(20_000)

  return previewUrl;

};


runSimpleSandbox()