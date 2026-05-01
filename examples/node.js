// Bluesky Social Scraper API client — Node.js example
// Run: node node.js
// Requires: APIFY_TOKEN env var

import { ApifyClient } from 'apify-client';

if (!process.env.APIFY_TOKEN) {
  console.error('Set APIFY_TOKEN environment variable. Get yours at https://apify.com/settings/account#integrations');
  process.exit(1);
}

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

async function main() {
  console.log('Calling tugelbay/bluesky-scraper...');

  const run = await client.actor('tugelbay/bluesky-scraper').call({
    // Replace with actual input fields for this actor.
    // See https://apify.com/tugelbay/bluesky-scraper → Input tab.
  });

  console.log('Run ID:', run.id);
  console.log('Status:', run.status);

  const { items } = await client.dataset(run.defaultDatasetId).listItems({ limit: 50 });

  console.log(`Got ${items.length} results`);
  for (const item of items.slice(0, 3)) {
    console.log(JSON.stringify(item, null, 2));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
