---
title: "CORS Policy"
source: https://docs.kaleido.io/baas/kaleido-services/baf/cors
scraped_at: 2026-07-24T12:49:32.022Z
---

# CORS Policy

The Cross-Origin Resource Sharing (CORS) headers configured by Kaleido by default are very permissive, allowing requests from any application. As part of your overall web application security posture you might wish to restrict the CORS policy of your nodes.

### Example restricted CORS configuration[​](./index.md#example-restricted-cors-configuration "Direct link to Example restricted CORS configuration")

```
{    "cors": {        "allowedOrigins": [ "https://mywebapp.example.com" ],        "allowedMethods": [ "GET" ],        "allowCredentials": false    }    // ... additional configuration}
```

> The full schema for the `cors` section is described in the `details` of the `POST` to `configurations` in [api.kaleido.io](https://api.kaleido.io/platform.html#tag/Configurations/paths/~1consortia~1%7Bconsortia_id%7D~1environments~1%7Benvironment_id%7D~1configurations/post)
