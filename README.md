# Bluesky Social Scraper API client

[![apify actor](https://img.shields.io/badge/apify-actor-22c55e?style=flat-square)](https://apify.com/tugelbay/bluesky-scraper)
[![tutorial on konabayev.com](https://img.shields.io/badge/tutorial-konabayev.com-4f46e5?style=flat-square)](https://konabayev.com/blog/bluesky-scraper/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Node.js + Python clients for the Apify Bluesky scraper actor. Extract posts, profiles, hashtag feeds via Bluesky's public AT Protocol API.

## Quick links

- 📘 **Full tutorial & pricing examples:** [Bluesky Social Scraper API client on konabayev.com](https://konabayev.com/blog/bluesky-scraper/)
- 🤖 **Run the actor on Apify:** [bluesky-scraper](https://apify.com/tugelbay/bluesky-scraper)
- 📊 **API reference:** [Apify API docs](https://docs.apify.com/api/v2)

## Quick start (Node.js)

```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const run = await client.actor('tugelbay/bluesky-scraper').call({
  // input fields specific to this actor
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

See [examples/node.js](examples/node.js) for a complete example.

## Quick start (Python)

```python
from apify_client import ApifyClient

client = ApifyClient(token=os.environ['APIFY_TOKEN'])

run = client.actor('tugelbay/bluesky-scraper').call(run_input={
    # input fields specific to this actor
})

for item in client.dataset(run['defaultDatasetId']).iterate_items():
    print(item)
```

See [examples/python.py](examples/python.py) for a complete example.

## Pricing

This actor uses Apify's pay-per-event pricing. The free tier ($5/month Apify credit) covers small-scale runs; production use scales linearly. See the [konabayev.com tutorial](https://konabayev.com/blog/bluesky-scraper/) for cost benchmarks across realistic workloads.

## Author

Built by [Tugelbay Konabayev](https://konabayev.com/about/), performance marketer and Apify developer based in Almaty, Kazakhstan.

- Blog: [konabayev.com](https://konabayev.com/blog/)
- Apify profile: [tugelbay](https://apify.com/tugelbay)
- LinkedIn: [tugelbay-konabayev](https://kz.linkedin.com/in/tugelbay-konabayev)

## License

MIT — use freely, attribution appreciated.
