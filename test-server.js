import { SRTTranslationMCPServer } from './dist/mcp/server.js';

const server = new SRTTranslationMCPServer();
console.log('Starting MCP server...');
server.start().then(() => {
  console.log('Server started successfully');
}).catch(error => {
  console.error('Server failed to start:', error);
});
