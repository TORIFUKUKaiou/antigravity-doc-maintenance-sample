# Prompt for doc_maintenance_agent.py

Use this prompt when running the official Antigravity SDK example.

```text
Review the Markdown documentation in this directory and make it consistent with the actual Node.js source code and frontend files.

Treat the files under src/ and public/ as the source of truth.

Please update README.md and docs/*.md if they are outdated.

Focus on:
- setup instructions
- server port
- frontend route
- endpoint paths
- supported query parameters
- request and response fields
- HTTP status codes
- task field names

Do not invent features that are not implemented in the source code.
```
