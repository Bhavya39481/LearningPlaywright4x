---
description: Add the basic Playwright test scaffold to the active test file, using the requested test title.
agent: agent
---

Add or replace the contents of the active or selected test file with this scaffold:

```ts
import {test, expect} from '@playwright/test';

test('<test title>', async({page}) => {

});
```

Replace `<test title>` with the title supplied after `/create-pw`. If no title is supplied, use `Verify the page loaded`. Keep the test body empty. If there is no active or selected test file, ask which file to edit rather than creating one.
