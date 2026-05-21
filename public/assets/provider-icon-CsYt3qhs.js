!(function() {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {};
    e.SENTRY_RELEASE = { id: "desktop@1.15.6" };
  } catch (e2) {
  }
})();
;
{
  try {
    (function() {
      var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {}, n = new e.Error().stack;
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "a8bb29d7-4ff0-476a-8f92-e431c136683b", e._sentryDebugIdIdentifier = "sentry-dbid-a8bb29d7-4ff0-476a-8f92-e431c136683b");
    })();
  } catch (e) {
  }
}
;
import { B as splitProps, a6 as spread, F as mergeProps, U as insert, V as template, a as createMemo, e as createRenderEffect, a4 as setAttribute } from "./styles-BZKTc4PG.js";
var _tmpl$$1 = /* @__PURE__ */ template(`<span>`);
function Tag(props) {
  const [split, rest] = splitProps(props, ["size", "class", "classList", "children"]);
  return (() => {
    var _el$ = _tmpl$$1();
    spread(_el$, mergeProps(rest, {
      "data-component": "tag",
      get ["data-size"]() {
        return split.size || "normal";
      },
      get classList() {
        return {
          ...split.classList,
          [split.class ?? ""]: !!split.class
        };
      }
    }), false, true);
    insert(_el$, () => split.children);
    return _el$;
  })();
}
const sprite = "" + new URL("sprite-D4l0cmw5.svg", import.meta.url).href;
const iconNames = [
  "zhipuai",
  "zhipuai-coding-plan",
  "zenmux",
  "zai",
  "zai-coding-plan",
  "xiaomi",
  "xai",
  "wandb",
  "vultr",
  "vivgrid",
  "vercel",
  "venice",
  "v0",
  "upstage",
  "togetherai",
  "synthetic",
  "submodel",
  "stepfun",
  "stackit",
  "siliconflow",
  "siliconflow-cn",
  "scaleway",
  "sap-ai-core",
  "requesty",
  "qiniu-ai",
  "qihang-ai",
  "privatemode-ai",
  "poe",
  "perplexity",
  "ovhcloud",
  "openrouter",
  "llmgateway",
  "opencode",
  "opencode-go",
  "openai",
  "ollama-cloud",
  "nvidia",
  "novita-ai",
  "nova",
  "nebius",
  "nano-gpt",
  "morph",
  "moonshotai",
  "moonshotai-cn",
  "modelscope",
  "moark",
  "mistral",
  "minimax",
  "minimax-coding-plan",
  "minimax-cn",
  "minimax-cn-coding-plan",
  "meganova",
  "lucidquery",
  "lmstudio",
  "llama",
  "kuae-cloud-coding-plan",
  "kimi-for-coding",
  "kilo",
  "jiekou",
  "io-net",
  "inference",
  "inception",
  "iflowcn",
  "huggingface",
  "helicone",
  "groq",
  "google",
  "google-vertex",
  "google-vertex-anthropic",
  "gitlab",
  "github-models",
  "github-copilot",
  "friendli",
  "firmware",
  "fireworks-ai",
  "fastrouter",
  "evroc",
  "digitalocean",
  "deepseek",
  "deepinfra",
  "cortecs",
  "cohere",
  "cloudflare-workers-ai",
  "cloudflare-ai-gateway",
  "cloudferro-sherlock",
  "chutes",
  "cerebras",
  "berget",
  "baseten",
  "bailing",
  "azure",
  "azure-cognitive-services",
  "anthropic",
  "amazon-bedrock",
  "alibaba",
  "alibaba-cn",
  "aihubmix",
  "abacus",
  "302ai"
];
var _tmpl$ = /* @__PURE__ */ template(`<svg data-component=provider-icon><use>`);
const ProviderIcon = (props) => {
  const [local, rest] = splitProps(props, ["id", "class", "classList"]);
  const resolved = createMemo(() => iconNames.includes(local.id) ? local.id : "synthetic");
  return (() => {
    var _el$ = _tmpl$(), _el$2 = _el$.firstChild;
    spread(_el$, mergeProps(rest, {
      get classList() {
        return {
          ...local.classList,
          [local.class ?? ""]: !!local.class
        };
      }
    }), true, true);
    createRenderEffect(() => setAttribute(_el$2, "href", `${sprite}#${resolved()}`));
    return _el$;
  })();
};
export {
  ProviderIcon as P,
  Tag as T
};
//# sourceMappingURL=provider-icon-CsYt3qhs.js.map
