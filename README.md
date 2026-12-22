# Ores Tech · Tender

<!-- ores-discovery-v1 -->
Ores Tech · Screen procurement notices for deadlines and supplier eligibility gaps

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


Screen tender notices against a supplier profile. Review the full notice and amendments before bidding.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {tender} from './tender/index.mjs'
console.log(await tender({
  "notice": "Minimum references: 3",
  "profile": {
    "references": 2
  }
}))
```

---
Built by **Ores Tech** · Agent Services
