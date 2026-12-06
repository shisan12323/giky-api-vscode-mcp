'use strict';

const assert = require('node:assert/strict');
const vscode = require('vscode');

exports.run = async () => {
  const extension = vscode.extensions.getExtension('shisan12323.giky-api-mcp-provider');
  assert.ok(extension);
  assert.equal(extension.packageJSON.version, '0.1.0');
  assert.deepEqual(extension.packageJSON.contributes.mcpServerDefinitionProviders, [
    { id: 'giky-api-hosted', label: 'Giky API' },
  ]);
  const provider = await extension.activate();
  const definitions = provider.provideMcpServerDefinitions();
  assert.equal(definitions.length, 1);
  const [definition] = definitions;
  assert.ok(definition instanceof vscode.McpHttpServerDefinition);
  assert.equal(definition.label, 'Giky API');
  assert.equal(definition.uri.toString(), 'https://gikyapi.com/mcp');
  assert.deepEqual(definition.headers, {});
  assert.equal(definition.version, '1.0.0');
  console.log('VS Code desktop extension host activated the installed Giky API MCP provider offline.');
};
