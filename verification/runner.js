'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { downloadAndUnzipVSCode, runTests } = require('@vscode/test-electron');

async function main() {
  const scratch = process.env.GIKY_TEST_DIR;
  if (process.argv[2] === '--download') {
    const executable = await downloadAndUnzipVSCode('1.149.0');
    await fs.writeFile(path.join(scratch, 'executable'), executable);
    return;
  }
  const vscodeExecutablePath = await fs.readFile(path.join(scratch, 'executable'), 'utf8');
  const extensions = path.join(scratch, 'extensions');
  const packageFolder = (await fs.readdir(extensions)).filter(name => name.startsWith('shisan12323.giky-api-mcp-provider-'));
  if (packageFolder.length !== 1) throw new Error('The VSIX must be installed before running the extension tests.');
  await runTests({
    vscodeExecutablePath,
    extensionDevelopmentPath: path.join(extensions, packageFolder[0]),
    extensionTestsPath: path.join(__dirname, 'extension-tests.js'),
    launchArgs: [
      '--user-data-dir', path.join(scratch, 'profile'), '--extensions-dir', extensions,
      '--skip-welcome', '--skip-release-notes', '--disable-telemetry',
      '--disable-updates',
    ],
  });
}

main().catch(error => { console.error(error.message); process.exitCode = 1; });
