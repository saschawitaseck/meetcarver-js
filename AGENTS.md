# Carver JavaScript client

Use Node.js 20 or later. Run npm test and npm pack --dry-run. For public smoke checks, use node cli.js --sandbox fee 600000 carver later standard and expect 12000 fee cents. Use only fictional examples. Never include a real business record, contact details, account data or credentials in a request.

Keep the CLI and client read-only. Check [the API reference](https://meetcarver.com/docs) and [schema](https://meetcarver.com/openapi.json) before changing any route or field. Validate invalid inputs before sending a request. Preserve the published fee assumptions, including the distinction between work booked by the owner and work booked by Carver.

The [public guides](https://github.com/saschawitaseck/carver-agent-tools) explain when to use the client. A fee calculation gives an estimate only.
