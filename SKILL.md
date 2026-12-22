---
name: ores-tender
description: Screen procurement notices for deadlines and supplier eligibility gaps. Use when this task is requested.
---

# Ores Tech · ores-tender

Supply notice and profile. Preserve unparsed clauses and check original amendments before decisions.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

```js
import {tender} from './tender/index.mjs'
console.log(await tender({
  "notice": "Minimum references: 3",
  "profile": {
    "references": 2
  }
}))
```

Source: https://github.com/CNWAOHIRI/ores-tender
