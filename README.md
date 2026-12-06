# Giky API MCP for VS Code

Add the [Giky API](https://gikyapi.com/) Streamable HTTP server to the VS Code MCP server list. This desktop extension declares one connection, the existing Giky API MCP service. It does not read workspace files, create a new server or store credentials.

Use the integration to look up exact image and video model slugs, parameter requirements and base rates before selecting a model for a media job. Start with `list_models` and inspect the returned model with `get_model`. Those two discovery tools are documented for anonymous use. Account-specific tasks require the caller's own authorized OAuth session or API key in a supported client configuration. Media generation uses prepaid credits and the documented approval and idempotency requirements.

## Install

1. Download `giky-api-mcp-provider-0.1.0.vsix` from [the publisher release](https://github.com/shisan12323/giky-api-vscode-mcp/releases/tag/v0.1.0).
2. In VS Code Desktop, select **Extensions: Install from VSIX** or run `code --install-extension giky-api-mcp-provider-0.1.0.vsix`.
3. Open **MCP: List Servers**, choose **Giky API** and review the connection before starting it. This integration respects VS Code's MCP policy and trust controls.
4. Use [Giky API MCP setup](https://gikyapi.com/docs/mcp/) for the native account configuration if you need authenticated task operations. Review the operation and price before requesting generation.

To remove it, run `code --uninstall-extension shisan12323.giky-api-mcp-provider` or remove it in Extensions. If you already configured the endpoint manually, avoid enabling two copies of the same server.

The publisher workflow verifies VSIX installation and runs the extension with the desktop extension host offline. It reads back the declared provider and URI. A live MCP session, Copilot conversation and generation are separate actions. This VSIX is distributed from GitHub Releases. Microsoft Marketplace and Open VSX publication are separate.
