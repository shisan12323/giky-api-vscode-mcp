'use strict';

const vscode = require('vscode');

function activate(context) {
  const provider = {
    provideMcpServerDefinitions() {
      return [new vscode.McpHttpServerDefinition(
        'Giky API',
        vscode.Uri.parse('https://gikyapi.com/mcp'),
        {},
        '1.0.0',
      )];
    },
  };
  context.subscriptions.push(vscode.lm.registerMcpServerDefinitionProvider('giky-api-hosted', provider));
  return provider;
}

module.exports = { activate };
