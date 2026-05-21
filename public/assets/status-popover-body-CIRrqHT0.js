const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./dialog-select-server-wATzhyEB.js","./styles-BZKTc4PG.js","./styles-CSPCdK4K.css","./main-BQyR2HnL.js","./main-F-t4gwEM.css","./list-cg6dSvKU.js","./server-row-9Rs3TCqE.js","./index-CaF22xW6.js"])))=>i.map(i=>d[i]);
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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "10c352f4-dc78-4a6c-9991-73d757a232d7", e._sentryDebugIdIdentifier = "sentry-dbid-10c352f4-dc78-4a6c-9991-73d757a232d7");
    })();
  } catch (e) {
  }
}
;
import { z as useSync, e as useServer, b as usePlatform, c as useDialog, f as useLanguage, d as useNavigate, bt as ServerConnection, I as Icon, B as Button, _ as __vitePreload, br as useCheckServerHealth, h as createStore, bu as reconcile, a8 as useSDK, bk as useQueryClient, an as useQueryOptions, au as useMutation, O as showToast, aq as pathKey, bs as normalizeServerUrl } from "./main-BQyR2HnL.js";
import { d as createEffect, o as onCleanup, a as createMemo, U as insert, c as createComponent, K as memo, aj as For, S as Show, e as createRenderEffect, ac as classList, a4 as setAttribute, V as template, a7 as delegateEvents } from "./styles-BZKTc4PG.js";
import { S as Switch } from "./switch-Dq4a5uwj.js";
import { T as Tabs } from "./select-D4MR41mC.js";
import { S as ServerHealthIndicator, a as ServerRow } from "./server-row-9Rs3TCqE.js";
import "./index-CaF22xW6.js";
import "./list-cg6dSvKU.js";
var _tmpl$ = /* @__PURE__ */ template(`<code class="bg-surface-raised-base px-1.5 py-0.5 rounded-sm text-text-base">`), _tmpl$2 = /* @__PURE__ */ template(`<div class="flex flex-col px-2 pb-2"><div class="flex flex-col p-3 bg-background-base rounded-sm min-h-14">`), _tmpl$3 = /* @__PURE__ */ template(`<div class="flex items-center gap-1 w-[360px] rounded-xl shadow-[var(--shadow-lg-border-base)]">`), _tmpl$4 = /* @__PURE__ */ template(`<div class=flex-1>`), _tmpl$5 = /* @__PURE__ */ template(`<button type=button class="flex items-center gap-2 w-full h-8 pl-3 pr-1.5 py-1.5 rounded-md transition-colors text-left">`), _tmpl$6 = /* @__PURE__ */ template(`<span class="text-11-regular text-text-base bg-surface-base px-1.5 py-0.5 rounded-md">`), _tmpl$7 = /* @__PURE__ */ template(`<div class="text-14-regular text-text-base text-center my-auto">`), _tmpl$8 = /* @__PURE__ */ template(`<span class="text-11-regular text-text-weaker truncate">`), _tmpl$9 = /* @__PURE__ */ template(`<button type=button class="flex items-center gap-2 w-full min-h-8 pl-3 pr-2 py-1 rounded-md hover:bg-surface-raised-base-hover transition-colors text-left"><div></div><span class="flex flex-col min-w-0 flex-1"><span class="flex items-center gap-2 min-w-0"><span class="text-14-regular text-text-base truncate"></span></span></span><div>`), _tmpl$0 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 w-full px-2 py-1"><div></div><span class="text-14-regular text-text-base truncate">`), _tmpl$1 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 w-full px-2 py-1"><div class="size-1.5 rounded-full shrink-0 bg-icon-success-base"></div><span class="text-14-regular text-text-base truncate">`);
const pollMs = 1e4;
const pluginEmptyMessage = (value, file) => {
  const parts = value.split(file);
  if (parts.length === 1) return value;
  return [memo(() => parts[0]), (() => {
    var _el$ = _tmpl$();
    insert(_el$, file);
    return _el$;
  })(), memo(() => parts.slice(1).join(file))];
};
const listServersByHealth = (list, active, status) => {
  if (!list.length) return list;
  const order = new Map(list.map((url, index) => [url, index]));
  const rank = (value) => {
    if (value?.healthy === true) return 0;
    if (value?.healthy === false) return 2;
    return 1;
  };
  return list.slice().sort((a, b) => {
    if (ServerConnection.key(a) === active) return -1;
    if (ServerConnection.key(b) === active) return 1;
    const diff = rank(status[ServerConnection.key(a)]) - rank(status[ServerConnection.key(b)]);
    if (diff !== 0) return diff;
    return (order.get(a) ?? 0) - (order.get(b) ?? 0);
  });
};
const useServerHealth = (servers, enabled) => {
  const checkServerHealth = useCheckServerHealth();
  const [status, setStatus] = createStore({});
  createEffect(() => {
    if (!enabled()) {
      setStatus(reconcile({}));
      return;
    }
    const list = servers();
    let dead = false;
    const refresh = async () => {
      const results = {};
      await Promise.all(list.map(async (conn) => {
        results[ServerConnection.key(conn)] = await checkServerHealth(conn.http);
      }));
      if (dead) return;
      setStatus(reconcile(results));
    };
    void refresh();
    const id = setInterval(() => void refresh(), pollMs);
    onCleanup(() => {
      dead = true;
      clearInterval(id);
    });
  });
  return status;
};
const useDefaultServerKey = (get) => {
  const [state, setState] = createStore({
    url: void 0,
    tick: 0
  });
  createEffect(() => {
    state.tick;
    let dead = false;
    const result = get?.();
    if (!result) {
      setState("url", void 0);
      onCleanup(() => {
        dead = true;
      });
      return;
    }
    if (result instanceof Promise) {
      void result.then((next) => {
        if (dead) return;
        setState("url", next ? normalizeServerUrl(next) : void 0);
      });
      onCleanup(() => {
        dead = true;
      });
      return;
    }
    setState("url", normalizeServerUrl(result));
    onCleanup(() => {
      dead = true;
    });
  });
  return {
    key: () => {
      const u = state.url;
      if (!u) return;
      return ServerConnection.key({
        type: "http",
        http: {
          url: u
        }
      });
    },
    refresh: () => setState("tick", (value) => value + 1)
  };
};
const useMcpToggleMutation = () => {
  const sync = useSync();
  const sdk = useSDK();
  const language = useLanguage();
  const queryClient = useQueryClient();
  const queryOptions = useQueryOptions();
  return useMutation(() => ({
    mutationFn: async (name) => {
      const status = sync.data.mcp[name];
      if (status?.status === "connected") {
        await sdk.client.mcp.disconnect({
          name
        });
        return;
      }
      if (status?.status === "needs_auth") {
        await sdk.client.mcp.auth.authenticate({
          name
        });
        return;
      }
      await sdk.client.mcp.connect({
        name
      });
    },
    onSuccess: () => queryClient.refetchQueries(queryOptions.mcp(pathKey(sync.directory))),
    onError: (err) => {
      showToast({
        variant: "error",
        title: language.t("common.requestFailed"),
        description: err instanceof Error ? err.message : String(err)
      });
    }
  }));
};
function StatusPopoverBody(props) {
  const sync = useSync();
  const server = useServer();
  const platform = usePlatform();
  const dialog = useDialog();
  const language = useLanguage();
  const navigate = useNavigate();
  createEffect(() => {
    if (!props.shown()) return;
  });
  let dialogRun = 0;
  let dialogDead = false;
  onCleanup(() => {
    dialogDead = true;
    dialogRun += 1;
  });
  const servers = createMemo(() => {
    const current = server.current;
    const list = server.list;
    if (!current) return list;
    if (list.every((item) => ServerConnection.key(item) !== ServerConnection.key(current))) return [current, ...list];
    return [current, ...list.filter((item) => ServerConnection.key(item) !== ServerConnection.key(current))];
  });
  const health = useServerHealth(servers, props.shown);
  const sortedServers = createMemo(() => listServersByHealth(servers(), server.key, health));
  const toggleMcp = useMcpToggleMutation();
  const defaultServer = useDefaultServerKey(platform.getDefaultServer);
  const mcpNames = createMemo(() => Object.keys(sync.data.mcp ?? {}).sort((a, b) => a.localeCompare(b)));
  const mcpStatus = (name) => sync.data.mcp?.[name]?.status;
  const mcpConnected = createMemo(() => mcpNames().filter((name) => mcpStatus(name) === "connected").length);
  const lspItems = createMemo(() => sync.data.lsp ?? []);
  const lspCount = createMemo(() => lspItems().length);
  const plugins = createMemo(() => (sync.data.config.plugin ?? []).map((item) => typeof item === "string" ? item : item[0]));
  const pluginCount = createMemo(() => plugins().length);
  const pluginEmpty = createMemo(() => pluginEmptyMessage(language.t("dialog.plugins.empty"), "opencode.json"));
  return (() => {
    var _el$2 = _tmpl$3();
    insert(_el$2, createComponent(Tabs, {
      get ["aria-label"]() {
        return language.t("status.popover.ariaLabel");
      },
      "class": "tabs bg-background-strong rounded-xl overflow-hidden",
      "data-component": "tabs",
      "data-active": "servers",
      defaultValue: "servers",
      variant: "alt",
      get children() {
        return [createComponent(Tabs.List, {
          "data-slot": "tablist",
          "class": "bg-transparent border-b-0 px-4 pt-2 pb-0 gap-4 h-10",
          get children() {
            return [createComponent(Tabs.Trigger, {
              value: "servers",
              "data-slot": "tab",
              "class": "text-12-regular",
              get children() {
                return [memo(() => memo(() => sortedServers().length > 0)() ? `${sortedServers().length} ` : ""), memo(() => language.t("status.popover.tab.servers"))];
              }
            }), createComponent(Tabs.Trigger, {
              value: "mcp",
              "data-slot": "tab",
              "class": "text-12-regular",
              get children() {
                return [memo(() => memo(() => mcpConnected() > 0)() ? `${mcpConnected()} ` : ""), memo(() => language.t("status.popover.tab.mcp"))];
              }
            }), createComponent(Tabs.Trigger, {
              value: "lsp",
              "data-slot": "tab",
              "class": "text-12-regular",
              get children() {
                return [memo(() => memo(() => lspCount() > 0)() ? `${lspCount()} ` : ""), memo(() => language.t("status.popover.tab.lsp"))];
              }
            }), createComponent(Tabs.Trigger, {
              value: "plugins",
              "data-slot": "tab",
              "class": "text-12-regular",
              get children() {
                return [memo(() => memo(() => pluginCount() > 0)() ? `${pluginCount()} ` : ""), memo(() => language.t("status.popover.tab.plugins"))];
              }
            })];
          }
        }), createComponent(Tabs.Content, {
          value: "servers",
          get children() {
            var _el$3 = _tmpl$2(), _el$4 = _el$3.firstChild;
            insert(_el$4, createComponent(For, {
              get each() {
                return sortedServers();
              },
              children: (s) => {
                const key = ServerConnection.key(s);
                const blocked = () => health[key]?.healthy === false;
                return (() => {
                  var _el$1 = _tmpl$5();
                  _el$1.$$click = () => {
                    if (blocked()) return;
                    navigate("/");
                    queueMicrotask(() => server.setActive(key));
                  };
                  insert(_el$1, createComponent(ServerHealthIndicator, {
                    get health() {
                      return health[key];
                    }
                  }), null);
                  insert(_el$1, createComponent(ServerRow, {
                    conn: s,
                    get dimmed() {
                      return blocked();
                    },
                    get status() {
                      return health[key];
                    },
                    "class": "flex items-center gap-2 w-full min-w-0",
                    nameClass: "text-14-regular text-text-base truncate",
                    versionClass: "text-12-regular text-text-weak truncate",
                    get badge() {
                      return createComponent(Show, {
                        get when() {
                          return key === defaultServer.key();
                        },
                        get children() {
                          var _el$11 = _tmpl$6();
                          insert(_el$11, () => language.t("common.default"));
                          return _el$11;
                        }
                      });
                    },
                    get children() {
                      return [_tmpl$4(), createComponent(Show, {
                        get when() {
                          return memo(() => !!server.current)() && key === ServerConnection.key(server.current);
                        },
                        get children() {
                          return createComponent(Icon, {
                            name: "check",
                            size: "small",
                            "class": "text-icon-weak shrink-0"
                          });
                        }
                      })];
                    }
                  }), null);
                  createRenderEffect((_p$) => {
                    var _v$ = {
                      "hover:bg-surface-raised-base-hover": !blocked(),
                      "cursor-not-allowed": blocked()
                    }, _v$2 = blocked();
                    _p$.e = classList(_el$1, _v$, _p$.e);
                    _v$2 !== _p$.t && setAttribute(_el$1, "aria-disabled", _p$.t = _v$2);
                    return _p$;
                  }, {
                    e: void 0,
                    t: void 0
                  });
                  return _el$1;
                })();
              }
            }), null);
            insert(_el$4, createComponent(Button, {
              variant: "secondary",
              "class": "mt-3 self-start h-8 px-3 py-1.5",
              onClick: () => {
                const run = ++dialogRun;
                void __vitePreload(() => import("./dialog-select-server-wATzhyEB.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7]) : void 0, import.meta.url).then((x) => {
                  if (dialogDead || dialogRun !== run) return;
                  dialog.show(() => createComponent(x.DialogSelectServer, {}), defaultServer.refresh);
                });
              },
              get children() {
                return language.t("status.popover.action.manageServers");
              }
            }), null);
            return _el$3;
          }
        }), createComponent(Tabs.Content, {
          value: "mcp",
          get children() {
            var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;
            insert(_el$6, createComponent(Show, {
              get when() {
                return mcpNames().length > 0;
              },
              get fallback() {
                return (() => {
                  var _el$12 = _tmpl$7();
                  insert(_el$12, () => language.t("dialog.mcp.empty"));
                  return _el$12;
                })();
              },
              get children() {
                return createComponent(For, {
                  get each() {
                    return mcpNames();
                  },
                  children: (name) => {
                    const status = () => mcpStatus(name);
                    const enabled = () => status() === "connected";
                    return (() => {
                      var _el$13 = _tmpl$9(), _el$14 = _el$13.firstChild, _el$15 = _el$14.nextSibling, _el$16 = _el$15.firstChild, _el$17 = _el$16.firstChild, _el$19 = _el$15.nextSibling;
                      _el$13.$$click = () => {
                        if (toggleMcp.isPending) return;
                        toggleMcp.mutate(name);
                      };
                      insert(_el$17, name);
                      insert(_el$15, createComponent(Show, {
                        get when() {
                          return status() === "needs_auth";
                        },
                        get children() {
                          var _el$18 = _tmpl$8();
                          insert(_el$18, () => language.t("mcp.auth.clickToAuthenticate"));
                          return _el$18;
                        }
                      }), null);
                      _el$19.$$click = (event) => event.stopPropagation();
                      insert(_el$19, createComponent(Switch, {
                        get checked() {
                          return enabled();
                        },
                        get disabled() {
                          return memo(() => !!toggleMcp.isPending)() && toggleMcp.variables === name;
                        },
                        onChange: () => {
                          if (toggleMcp.isPending) return;
                          toggleMcp.mutate(name);
                        }
                      }));
                      createRenderEffect((_p$) => {
                        var _v$3 = toggleMcp.isPending && toggleMcp.variables === name, _v$4 = {
                          "size-1.5 rounded-full shrink-0": true,
                          "bg-icon-success-base": status() === "connected",
                          "bg-icon-critical-base": status() === "failed",
                          "bg-border-weak-base": status() === "disabled",
                          "bg-icon-warning-base": status() === "needs_auth" || status() === "needs_client_registration"
                        };
                        _v$3 !== _p$.e && (_el$13.disabled = _p$.e = _v$3);
                        _p$.t = classList(_el$14, _v$4, _p$.t);
                        return _p$;
                      }, {
                        e: void 0,
                        t: void 0
                      });
                      return _el$13;
                    })();
                  }
                });
              }
            }));
            return _el$5;
          }
        }), createComponent(Tabs.Content, {
          value: "lsp",
          get children() {
            var _el$7 = _tmpl$2(), _el$8 = _el$7.firstChild;
            insert(_el$8, createComponent(Show, {
              get when() {
                return lspItems().length > 0;
              },
              get fallback() {
                return (() => {
                  var _el$20 = _tmpl$7();
                  insert(_el$20, () => language.t("dialog.lsp.empty"));
                  return _el$20;
                })();
              },
              get children() {
                return createComponent(For, {
                  get each() {
                    return lspItems();
                  },
                  children: (item) => (() => {
                    var _el$21 = _tmpl$0(), _el$22 = _el$21.firstChild, _el$23 = _el$22.nextSibling;
                    insert(_el$23, () => item.name || item.id);
                    createRenderEffect((_$p) => classList(_el$22, {
                      "size-1.5 rounded-full shrink-0": true,
                      "bg-icon-success-base": item.status === "connected",
                      "bg-icon-critical-base": item.status === "error"
                    }, _$p));
                    return _el$21;
                  })()
                });
              }
            }));
            return _el$7;
          }
        }), createComponent(Tabs.Content, {
          value: "plugins",
          get children() {
            var _el$9 = _tmpl$2(), _el$0 = _el$9.firstChild;
            insert(_el$0, createComponent(Show, {
              get when() {
                return plugins().length > 0;
              },
              get fallback() {
                return (() => {
                  var _el$24 = _tmpl$7();
                  insert(_el$24, pluginEmpty);
                  return _el$24;
                })();
              },
              get children() {
                return createComponent(For, {
                  get each() {
                    return plugins();
                  },
                  children: (plugin) => (() => {
                    var _el$25 = _tmpl$1(), _el$26 = _el$25.firstChild, _el$27 = _el$26.nextSibling;
                    insert(_el$27, plugin);
                    return _el$25;
                  })()
                });
              }
            }));
            return _el$9;
          }
        })];
      }
    }));
    return _el$2;
  })();
}
delegateEvents(["click"]);
export {
  StatusPopoverBody
};
//# sourceMappingURL=status-popover-body-CIRrqHT0.js.map
