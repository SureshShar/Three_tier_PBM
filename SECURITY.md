# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability:

1. **Do NOT open a public GitHub issue.**
2. Report it privately via [GitHub Security Advisories](../../security/advisories/new).

### Response Timeline

- **Acknowledgment**: Within 48 hours
- **Assessment**: Within 5 business days
- **Fix**: Coordinated release following remediation

## Security Measures

- **Gitleaks** runs on every push and PR to detect leaked secrets
- Environment variables manage all secrets — nothing is hardcoded
- `.gitignore` blocks `.env`, `*.pem`, `*.key`, and sensitive files
