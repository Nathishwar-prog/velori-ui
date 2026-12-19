# Proposal only: velori-docs synchronization

No files in velori-docs or remote workflows were modified.

After an authorized library release, a separately approved workflow could send a
repository_dispatch containing the package version and release commit to
velori-docs. A least-privilege GitHub App token restricted to that repository is
preferable to a broad personal token. The docs workflow would open a dependency
update PR, install the exact version, retrieve the published public-api.json,
check documented examples against declarations, run preview builds and deploy a
Vercel preview for review. Merging that reviewed PR triggers the docs deployment.

Validate dispatch input, pin action versions, never execute arbitrary payload code,
and require successful tests before merging. A manifest detects missing exports
or documentation links; it does not author accurate tutorials or automatically
verify behavior. Keep explanatory documentation review explicit. Roll back by
reverting the docs dependency PR. Do not dispatch on every source commit: publish
and validate the npm artifact first.
