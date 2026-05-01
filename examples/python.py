"""Bluesky Social Scraper API client — Python example.

Run: python python.py
Requires: APIFY_TOKEN env var, apify-client package.
"""

import os
from apify_client import ApifyClient

if not os.environ.get('APIFY_TOKEN'):
    raise SystemExit('Set APIFY_TOKEN environment variable')

client = ApifyClient(token=os.environ['APIFY_TOKEN'])

print('Calling tugelbay/bluesky-scraper...')

run = client.actor('tugelbay/bluesky-scraper').call(run_input={
    # Replace with actual input fields for this actor.
    # See https://apify.com/tugelbay/bluesky-scraper → Input tab.
})

print(f"Run ID: {run['id']}")
print(f"Status: {run['status']}")

count = 0
for item in client.dataset(run['defaultDatasetId']).iterate_items():
    if count < 3:
        print(item)
    count += 1

print(f'Total results: {count}')
