# Carver JavaScript client and CLI

Search the [Carver public guides](https://meetcarver.com/developers) and calculate a job fee. Use Node.js 20 or newer. No account, API key or dependencies. The client cannot access an owner account, book work or send messages.

## Try it

Install from source with `npm install github:saschawitaseck/meetcarver-js` or run these from the checkout.

```sh
node cli.js search wedding inquiries
node cli.js guide pricing
node cli.js --sandbox fee 600000 carver later standard
```

The example is a $6,000 job booked by Carver after the first free job. It returns 12000 fee cents at the standard rate. The job amount is before tax and excludes returned security deposits. Use the January rate only for owners who start by January 31, 2027 and stay. [Read the terms](https://meetcarver.com/terms#fees).

## Use from JavaScript

```js
import {createClient} from 'meetcarver';
const client = createClient({sandbox:true});
const estimate = await client.estimate({
  amount_cents:600000,
  booked_by_carver:true,
  first_job:false,
  started_by_january_31:false
});
console.log(estimate.fee_cents);
```

Use public topics and sample prices only. Keep customer details private. See the [API reference](https://meetcarver.com/docs) and [OpenAPI document](https://meetcarver.com/openapi.json).

## License

Apache-2.0. See [LICENSE](LICENSE).
