# KUBU HR

Private source repository for the KUBU HR application.

## Cloudflare deployment

This is a static-assets Worker. In Cloudflare Workers & Pages, connect this repository as a Worker build and use:

- Build command: `npx wrangler deploy`
- Deploy command: leave blank if the dashboard has a separate build/deploy field; otherwise use the build command above.
- Root directory: `/`
- Config file: `wrangler.jsonc`

The Worker name must remain `kubu-hr`. The asset directory is `public/`.

## Important

The SQL migration files are maintained separately in the migration package. Do not run the workbook import until the updated application has been deployed and tested.
