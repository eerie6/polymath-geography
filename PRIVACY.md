# Privacy operations

[Public notice](docs/endorse/privacy.html) · [Runbook](endorsements/README.md)

Use a separate Supabase project. Only reviewers have Auth accounts. The Edge Function handles student email transiently and sends it to Resend. Never log request bodies, bearer tokens or email. Cloudflare, Supabase, GitHub Pages and the mail provider may hold network metadata. Resend may retain the recipient and message content including expired codes. Confirm provider retention, legal basis, data region, institutional and minor-user obligations before activation. Publish the actual mailbox for non-GitHub requests, processor periods and backup expiry before launch. Do not enable collection until these are complete.

Automated withdrawal requires control of the original email. For assisted deletion verify ownership privately, derive the HMAC using the same canonicalization in a restricted environment, delete matching codes and votes transactionally and unlink their audit references. Do not solicit passwords, screenshots of codes or identifiers in public issues. Request processor deletion where supported. Record completion without retaining email. Honor withdrawals again after restores. Review retention jobs daily and retire the database and keys when the service closes.

Never publish small demographic cells, comments or individual timestamps. Academic counts use only an explicitly reviewed exact-domain list. All other domains are unclassified, including personal providers and unrecognized institutions. No visitor identifiers, analytics, marketing or conversion estimates.
