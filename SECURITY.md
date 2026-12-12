# Security policy

Report security concerns through [GitHub private vulnerability reporting](https://github.com/eerie6/polymath-geography/security/advisories/new). Enable and verify this channel before launch. Do not attach secrets, verification codes or student records. Include affected version, sanitized steps and impact. Test only in disposable environments with synthetic data.

Maintain the current release. Restrict repository merges, cloud roles and dashboard access. Require MFA and independent review for privileged changes. Revoke suspected credentials, disable the Worker and function, preserve minimal evidence and review provider logs, grants, cleanup and audit history before restoring. Rotating the identity HMAC key without a migration will break duplicate detection and withdrawal. See the [threat model and recovery plan](endorsements/README.md).
