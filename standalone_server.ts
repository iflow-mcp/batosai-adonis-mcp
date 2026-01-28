#!/usr/bin/env node
/**
 * Standalone MCP Server for @iflow-mcp/batosai_adonis-mcp
 * This is a minimal standalone MCP server that provides basic tools for demonstration
 */

import StdioTransport from './src/server/transports/stdio_transport.js'
import Server from './src/server.js'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const config = {
  name: 'AdonisJS MCP Server',
  version: '1.0.0',
  instructions: 'This MCP server provides basic tools for demonstration purposes.'
}

const server = new Server(config)

// Add support for protocol version 2024-11-05
server.supportedProtocolVersion = ['2024-11-05', '2025-11-25', '2025-06-18']

// Add sample tools - use absolute path
server.addTool({
  'echo': join(__dirname, 'src', 'tools', 'echo.js')
})

const transport = new StdioTransport()
await server.connect(transport)

transport.on('mcp:stdio:transport:message', async (message: any) => {
  await server.handle(message)
})