// Starts the FigCraft MCP server on any machine: finds the installed CLI and
// confines file access to this repository's design/ folder.
// Set FIGCRAFT_CLI to the full path if the CLI is not on the PATH.
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const designDir = fileURLToPath(new URL('../design', import.meta.url))

// The CLI is `figcraft-cli` upstream and `figcraft.cli` in the snap package.
const candidates = process.env.FIGCRAFT_CLI
  ? [process.env.FIGCRAFT_CLI]
  : ['figcraft-cli', 'figcraft.cli']

const args = [
  'mcp',
  '--when-closed', 'launch',
  '--automation-read-root', designDir,
  '--automation-write-root', designDir,
]

function start([command, ...rest]) {
  if (!command) {
    // stdout belongs to the MCP protocol, so messages go to stderr.
    console.error(`FigCraft CLI not found (tried: ${candidates.join(', ')}). Install FigCraft or set FIGCRAFT_CLI.`)
    process.exit(1)
  }

  const child = spawn(command, args, { stdio: 'inherit' })
  const forward = (signal) => child.kill(signal)
  process.on('SIGINT', forward)
  process.on('SIGTERM', forward)

  child.on('error', (error) => {
    process.off('SIGINT', forward)
    process.off('SIGTERM', forward)
    if (error.code === 'ENOENT') return start(rest)
    console.error(`Could not start ${command}: ${error.message}`)
    process.exit(1)
  })
  child.on('exit', (code) => process.exit(code ?? 1))
}

start(candidates)
