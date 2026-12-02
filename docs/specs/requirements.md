# Requirements

## Functional
1. Agency staff can create a short link with a destination URL, unique editable slug, and channel label.
2. A short link redirects visitors to its destination, including any existing UTM parameters.
3. The system counts redirects and reports aggregate clicks by link, channel, and day.
4. The agency dashboard requires authentication; clients do not have accounts.

## Non-functional
1. Click reporting does not retain raw IP addresses or personal data.
2. Assumption: support portfolio/demo-scale traffic; production scale targets are not defined.
