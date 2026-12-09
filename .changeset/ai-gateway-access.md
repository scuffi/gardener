---
"@scuffi/gardener": minor
---

`gardener deploy --ai-gateway` now also takes the URL of an AI Gateway behind Cloudflare Access, such as `--ai-gateway https://<gateway-host>`, with its Access service token in `GARDENER_AI_GATEWAY_ACCESS_CLIENT_ID` and `GARDENER_AI_GATEWAY_ACCESS_CLIENT_SECRET`. Gardener then sends non-Workers-AI models to that URL with `CF-Access-Client-Id` and `CF-Access-Client-Secret` and no `cf-aig-*` headers, and `gardener doctor` checks that both secrets are on the runtime Worker. Switching between the two kinds of gateway, or to `--ai-gateway off`, removes the previous kind's secrets. `--ai-gateway <account-id>/<gateway-id>` with `GARDENER_AI_GATEWAY_TOKEN` works as before.
