import type { TaskRunnerSession } from "./task-runtime/session";

/** Bindings for the single public Gardener runtime Worker. */
export interface Env {
  DB: D1Database;
  AI: Ai;
  RUNNER_SESSIONS: DurableObjectNamespace<TaskRunnerSession>;
  /**
   * The task workflow ref of the Gardener release this Worker was deployed
   * from. A sync from that release's workflow is accepted even before the
   * repository's enrollment has moved to it.
   */
  GARDENER_RELEASE_WORKFLOW_REF?: string;
  /**
   * An external AI Gateway for non-Workers-AI models, set by `gardener deploy`:
   * by account and gateway ID with a token, or by URL with an Access client ID
   * and secret. The token and the Access credentials are Worker secrets; the
   * rest are plain vars. Without them every model goes through the `AI` binding.
   */
  GARDENER_AI_GATEWAY_ACCOUNT_ID?: string;
  GARDENER_AI_GATEWAY_ID?: string;
  GARDENER_AI_GATEWAY_PROJECT?: string;
  GARDENER_AI_GATEWAY_TOKEN?: string;
  GARDENER_AI_GATEWAY_URL?: string;
  GARDENER_AI_GATEWAY_ACCESS_CLIENT_ID?: string;
  GARDENER_AI_GATEWAY_ACCESS_CLIENT_SECRET?: string;
}
