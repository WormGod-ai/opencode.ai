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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "c69b5eb0-141c-4af6-b54c-8a36f2b78935", e._sentryDebugIdIdentifier = "sentry-dbid-c69b5eb0-141c-4af6-b54c-8a36f2b78935");
    })();
  } catch (e) {
  }
}
;
import { a as createMemo, d as createEffect, o as onCleanup, U as insert, c as createComponent, K as memo, S as Show, a2 as createResource, V as template } from "./styles-BZKTc4PG.js";
import { d as useNavigate, c as useDialog, e as useServer, b as usePlatform, f as useLanguage, br as useCheckServerHealth, h as createStore, au as useMutation, bs as normalizeServerUrl, bt as ServerConnection, y as IconButton, I as Icon, M as DropdownMenu, B as Button, ah as Dialog, bu as reconcile, aV as TextField, O as showToast } from "./main-BQyR2HnL.js";
import { L as List } from "./list-cg6dSvKU.js";
import { S as ServerHealthIndicator, a as ServerRow } from "./server-row-9Rs3TCqE.js";
import "./index-CaF22xW6.js";
var _tmpl$ = /* @__PURE__ */ template(`<div class=px-5><div class="bg-surface-base rounded-md p-5 flex flex-col gap-3"><div class="flex-1 min-w-0 [&amp;_[data-slot=input-wrapper]]:relative"></div><div class="grid grid-cols-2 gap-2 min-w-0">`), _tmpl$2 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 -ml-2"><span>`), _tmpl$3 = /* @__PURE__ */ template(`<div class="flex flex-1 min-h-0 flex-col gap-2"><div class="shrink-0 px-5 pb-5">`), _tmpl$4 = /* @__PURE__ */ template(`<div class="flex items-center gap-3 min-w-0 flex-1 w-full group/item"><div class="flex flex-col h-full items-start w-5"></div><div class="flex items-center justify-center gap-4 pl-4">`), _tmpl$5 = /* @__PURE__ */ template(`<span class="text-text-base bg-surface-base text-14-regular px-1.5 rounded-xs">`);
const DEFAULT_USERNAME = "opencode";
function showRequestError(language, err) {
  showToast({
    variant: "error",
    title: language.t("common.requestFailed"),
    description: err instanceof Error ? err.message : String(err)
  });
}
function useDefaultServer() {
  const language = useLanguage();
  const platform = usePlatform();
  const [defaultKey, defaultUrlActions] = createResource(async () => {
    try {
      const key = await platform.getDefaultServer?.();
      if (!key) return null;
      return key;
    } catch (err) {
      showRequestError(language, err);
      return null;
    }
  }, {
    initialValue: null
  });
  const canDefault = createMemo(() => !!platform.getDefaultServer && !!platform.setDefaultServer);
  const setDefault = async (key) => {
    try {
      await platform.setDefaultServer?.(key);
      defaultUrlActions.mutate(key);
    } catch (err) {
      showRequestError(language, err);
    }
  };
  return {
    defaultKey,
    canDefault,
    setDefault
  };
}
function useServerPreview() {
  const checkServerHealth = useCheckServerHealth();
  const looksComplete = (value) => {
    const normalized = normalizeServerUrl(value);
    if (!normalized) return false;
    const host = normalized.replace(/^https?:\/\//, "").split("/")[0];
    if (!host) return false;
    if (host.includes("localhost") || host.startsWith("127.0.0.1")) return true;
    return host.includes(".") || host.includes(":");
  };
  const previewStatus = async (value, username, password, setStatus) => {
    setStatus(void 0);
    if (!looksComplete(value)) return;
    const normalized = normalizeServerUrl(value);
    if (!normalized) return;
    const http = {
      url: normalized
    };
    if (username) http.username = username;
    if (password) http.password = password;
    const result = await checkServerHealth(http);
    setStatus(result.healthy);
  };
  return {
    previewStatus
  };
}
function ServerForm(props) {
  const language = useLanguage();
  const keyDown = (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      props.onBack();
      return;
    }
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    props.onSubmit();
  };
  return (() => {
    var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling;
    insert(_el$3, createComponent(TextField, {
      type: "text",
      get label() {
        return language.t("dialog.server.add.url");
      },
      get placeholder() {
        return props.placeholder;
      },
      get value() {
        return props.value;
      },
      autofocus: true,
      get validationState() {
        return props.error ? "invalid" : "valid";
      },
      get error() {
        return props.error;
      },
      get disabled() {
        return props.busy;
      },
      get onChange() {
        return props.onChange;
      },
      onKeyDown: keyDown
    }));
    insert(_el$2, createComponent(TextField, {
      type: "text",
      get label() {
        return language.t("dialog.server.add.name");
      },
      get placeholder() {
        return language.t("dialog.server.add.namePlaceholder");
      },
      get value() {
        return props.name;
      },
      get disabled() {
        return props.busy;
      },
      get onChange() {
        return props.onNameChange;
      },
      onKeyDown: keyDown
    }), _el$4);
    insert(_el$4, createComponent(TextField, {
      type: "text",
      get label() {
        return language.t("dialog.server.add.username");
      },
      get placeholder() {
        return language.t("dialog.server.add.usernamePlaceholder");
      },
      get value() {
        return props.username;
      },
      get disabled() {
        return props.busy;
      },
      get onChange() {
        return props.onUsernameChange;
      },
      onKeyDown: keyDown
    }), null);
    insert(_el$4, createComponent(TextField, {
      type: "password",
      get label() {
        return language.t("dialog.server.add.password");
      },
      get placeholder() {
        return language.t("dialog.server.add.passwordPlaceholder");
      },
      get value() {
        return props.password;
      },
      get disabled() {
        return props.busy;
      },
      get onChange() {
        return props.onPasswordChange;
      },
      onKeyDown: keyDown
    }), null);
    return _el$;
  })();
}
function DialogSelectServer() {
  const navigate = useNavigate();
  const dialog = useDialog();
  const server = useServer();
  const platform = usePlatform();
  const language = useLanguage();
  const {
    defaultKey,
    canDefault,
    setDefault
  } = useDefaultServer();
  const {
    previewStatus
  } = useServerPreview();
  const checkServerHealth = useCheckServerHealth();
  const [store, setStore] = createStore({
    status: {},
    addServer: {
      url: "",
      name: "",
      username: DEFAULT_USERNAME,
      password: "",
      error: "",
      showForm: false,
      status: void 0
    },
    editServer: {
      id: void 0,
      value: "",
      name: "",
      username: "",
      password: "",
      error: "",
      status: void 0
    }
  });
  const resetAdd = () => {
    setStore("addServer", {
      url: "",
      name: "",
      username: DEFAULT_USERNAME,
      password: "",
      error: "",
      showForm: false,
      status: void 0
    });
  };
  const resetEdit = () => {
    setStore("editServer", {
      id: void 0,
      value: "",
      name: "",
      username: "",
      password: "",
      error: "",
      status: void 0
    });
  };
  const addMutation = useMutation(() => ({
    mutationFn: async (value) => {
      const normalized = normalizeServerUrl(value);
      if (!normalized) {
        resetAdd();
        return;
      }
      const conn = {
        type: "http",
        http: {
          url: normalized
        }
      };
      if (store.addServer.name.trim()) conn.displayName = store.addServer.name.trim();
      if (store.addServer.password) conn.http.password = store.addServer.password;
      if (store.addServer.password && store.addServer.username) conn.http.username = store.addServer.username;
      const result = await checkServerHealth(conn.http);
      if (!result.healthy) {
        setStore("addServer", {
          error: language.t("dialog.server.add.error")
        });
        return;
      }
      resetAdd();
      await select(conn, true);
    }
  }));
  const editMutation = useMutation(() => ({
    mutationFn: async (input) => {
      if (input.original.type !== "http") return;
      const normalized = normalizeServerUrl(input.value);
      if (!normalized) {
        resetEdit();
        return;
      }
      const name = store.editServer.name.trim() || void 0;
      const username = store.editServer.username || void 0;
      const password = store.editServer.password || void 0;
      const existingName = input.original.displayName;
      if (normalized === input.original.http.url && name === existingName && username === input.original.http.username && password === input.original.http.password) {
        resetEdit();
        return;
      }
      const conn = {
        type: "http",
        displayName: name,
        http: {
          url: normalized,
          username,
          password
        }
      };
      const result = await checkServerHealth(conn.http);
      if (!result.healthy) {
        setStore("editServer", {
          error: language.t("dialog.server.add.error")
        });
        return;
      }
      if (normalized === input.original.http.url) {
        server.add(conn);
      } else {
        replaceServer(input.original, conn);
      }
      resetEdit();
    }
  }));
  const replaceServer = (original, next) => {
    const active = server.key;
    const newConn = server.add(next);
    if (!newConn) return;
    const nextActive = active === ServerConnection.key(original) ? ServerConnection.key(newConn) : active;
    if (nextActive) server.setActive(nextActive);
    server.remove(ServerConnection.key(original));
  };
  const items = createMemo(() => {
    const current2 = server.current;
    const list = server.list;
    if (!current2) return list;
    if (!list.includes(current2)) return [current2, ...list];
    return [current2, ...list.filter((x) => x !== current2)];
  });
  const current = createMemo(() => items().find((x) => ServerConnection.key(x) === server.key) ?? items()[0]);
  const sortedItems = createMemo(() => {
    const list = items();
    if (!list.length) return list;
    const active = current();
    const order = new Map(list.map((url, index) => [url, index]));
    const rank = (value) => {
      if (value?.healthy === true) return 0;
      if (value?.healthy === false) return 2;
      return 1;
    };
    return list.slice().sort((a, b) => {
      if (a === active) return -1;
      if (b === active) return 1;
      const diff = rank(store.status[ServerConnection.key(a)]) - rank(store.status[ServerConnection.key(b)]);
      if (diff !== 0) return diff;
      return (order.get(a) ?? 0) - (order.get(b) ?? 0);
    });
  });
  async function refreshHealth() {
    const results = {};
    await Promise.all(items().map(async (conn) => {
      results[ServerConnection.key(conn)] = await checkServerHealth(conn.http);
    }));
    setStore("status", reconcile(results));
  }
  createEffect(() => {
    items();
    void refreshHealth();
    const interval = setInterval(refreshHealth, 1e4);
    onCleanup(() => clearInterval(interval));
  });
  async function select(conn, persist) {
    if (!persist && store.status[ServerConnection.key(conn)]?.healthy === false) return;
    dialog.close();
    if (persist && conn.type === "http") {
      server.add(conn);
      navigate("/");
      return;
    }
    navigate("/");
    queueMicrotask(() => server.setActive(ServerConnection.key(conn)));
  }
  const handleAddChange = (value) => {
    if (addMutation.isPending) return;
    setStore("addServer", {
      url: value,
      error: ""
    });
    void previewStatus(value, store.addServer.username, store.addServer.password, (next) => setStore("addServer", {
      status: next
    }));
  };
  const handleAddNameChange = (value) => {
    if (addMutation.isPending) return;
    setStore("addServer", {
      name: value,
      error: ""
    });
  };
  const handleAddUsernameChange = (value) => {
    if (addMutation.isPending) return;
    setStore("addServer", {
      username: value,
      error: ""
    });
    void previewStatus(store.addServer.url, value, store.addServer.password, (next) => setStore("addServer", {
      status: next
    }));
  };
  const handleAddPasswordChange = (value) => {
    if (addMutation.isPending) return;
    setStore("addServer", {
      password: value,
      error: ""
    });
    void previewStatus(store.addServer.url, store.addServer.username, value, (next) => setStore("addServer", {
      status: next
    }));
  };
  const handleEditChange = (value) => {
    if (editMutation.isPending) return;
    setStore("editServer", {
      value,
      error: ""
    });
    void previewStatus(value, store.editServer.username, store.editServer.password, (next) => setStore("editServer", {
      status: next
    }));
  };
  const handleEditNameChange = (value) => {
    if (editMutation.isPending) return;
    setStore("editServer", {
      name: value,
      error: ""
    });
  };
  const handleEditUsernameChange = (value) => {
    if (editMutation.isPending) return;
    setStore("editServer", {
      username: value,
      error: ""
    });
    void previewStatus(store.editServer.value, value, store.editServer.password, (next) => setStore("editServer", {
      status: next
    }));
  };
  const handleEditPasswordChange = (value) => {
    if (editMutation.isPending) return;
    setStore("editServer", {
      password: value,
      error: ""
    });
    void previewStatus(store.editServer.value, store.editServer.username, value, (next) => setStore("editServer", {
      status: next
    }));
  };
  const mode = createMemo(() => {
    if (store.editServer.id) return "edit";
    if (store.addServer.showForm) return "add";
    return "list";
  });
  const editing = createMemo(() => {
    if (!store.editServer.id) return;
    return items().find((x) => x.type === "http" && x.http.url === store.editServer.id);
  });
  const resetForm = () => {
    resetAdd();
    resetEdit();
  };
  const startAdd = () => {
    resetEdit();
    setStore("addServer", {
      showForm: true,
      url: "",
      name: "",
      username: DEFAULT_USERNAME,
      password: "",
      error: "",
      status: void 0
    });
  };
  const startEdit = (conn) => {
    resetAdd();
    setStore("editServer", {
      id: conn.http.url,
      value: conn.http.url,
      name: conn.displayName ?? "",
      username: conn.http.username ?? "",
      password: conn.http.password ?? "",
      error: "",
      status: store.status[ServerConnection.key(conn)]?.healthy
    });
  };
  const submitForm = () => {
    if (mode() === "add") {
      if (addMutation.isPending) return;
      setStore("addServer", {
        error: ""
      });
      addMutation.mutate(store.addServer.url);
      return;
    }
    const original = editing();
    if (!original) return;
    if (editMutation.isPending) return;
    setStore("editServer", {
      error: ""
    });
    editMutation.mutate({
      original,
      value: store.editServer.value
    });
  };
  const isFormMode = createMemo(() => mode() !== "list");
  const isAddMode = createMemo(() => mode() === "add");
  const formBusy = createMemo(() => isAddMode() ? addMutation.isPending : editMutation.isPending);
  const formTitle = createMemo(() => {
    if (!isFormMode()) return language.t("dialog.server.title");
    return (() => {
      var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild;
      insert(_el$5, createComponent(IconButton, {
        icon: "arrow-left",
        variant: "ghost",
        onClick: resetForm,
        get ["aria-label"]() {
          return language.t("common.goBack");
        }
      }), _el$6);
      insert(_el$6, (() => {
        var _c$ = memo(() => !!isAddMode());
        return () => _c$() ? language.t("dialog.server.add.title") : language.t("dialog.server.edit.title");
      })());
      return _el$5;
    })();
  });
  createEffect(() => {
    if (!store.editServer.id) return;
    if (editing()) return;
    resetEdit();
  });
  async function handleRemove(url) {
    server.remove(url);
    if (await platform.getDefaultServer?.() === url) {
      void platform.setDefaultServer?.(null);
    }
  }
  return createComponent(Dialog, {
    get title() {
      return formTitle();
    },
    get children() {
      var _el$7 = _tmpl$3(), _el$8 = _el$7.firstChild;
      insert(_el$7, createComponent(Show, {
        get when() {
          return !isFormMode();
        },
        get fallback() {
          return createComponent(ServerForm, {
            get value() {
              return memo(() => !!isAddMode())() ? store.addServer.url : store.editServer.value;
            },
            get name() {
              return memo(() => !!isAddMode())() ? store.addServer.name : store.editServer.name;
            },
            get username() {
              return memo(() => !!isAddMode())() ? store.addServer.username : store.editServer.username;
            },
            get password() {
              return memo(() => !!isAddMode())() ? store.addServer.password : store.editServer.password;
            },
            get placeholder() {
              return language.t("dialog.server.add.placeholder");
            },
            get busy() {
              return formBusy();
            },
            get error() {
              return memo(() => !!isAddMode())() ? store.addServer.error : store.editServer.error;
            },
            get status() {
              return memo(() => !!isAddMode())() ? store.addServer.status : store.editServer.status;
            },
            get onChange() {
              return isAddMode() ? handleAddChange : handleEditChange;
            },
            get onNameChange() {
              return isAddMode() ? handleAddNameChange : handleEditNameChange;
            },
            get onUsernameChange() {
              return isAddMode() ? handleAddUsernameChange : handleEditUsernameChange;
            },
            get onPasswordChange() {
              return isAddMode() ? handleAddPasswordChange : handleEditPasswordChange;
            },
            onSubmit: submitForm,
            onBack: resetForm
          });
        },
        get children() {
          return createComponent(List, {
            get search() {
              return {
                placeholder: language.t("dialog.server.search.placeholder"),
                autofocus: false
              };
            },
            noInitialSelection: true,
            get emptyMessage() {
              return language.t("dialog.server.empty");
            },
            items: sortedItems,
            key: (x) => x.http.url,
            onSelect: (x) => {
              if (x) void select(x);
            },
            divider: true,
            "class": "flex-1 min-h-0 px-5 [&_[data-slot=list-search-wrapper]]:w-full [&_[data-slot=list-scroll]]:flex-1 [&_[data-slot=list-scroll]]:overflow-y-auto [&_[data-slot=list-items]]:bg-surface-base [&_[data-slot=list-items]]:rounded-md [&_[data-slot=list-item]]:min-h-14 [&_[data-slot=list-item]]:p-3 [&_[data-slot=list-item]]:!bg-transparent",
            children: (i) => {
              const key = ServerConnection.key(i);
              return (() => {
                var _el$9 = _tmpl$4(), _el$0 = _el$9.firstChild, _el$1 = _el$0.nextSibling;
                insert(_el$0, createComponent(ServerHealthIndicator, {
                  get health() {
                    return store.status[key];
                  }
                }));
                insert(_el$9, createComponent(ServerRow, {
                  conn: i,
                  get dimmed() {
                    return store.status[key]?.healthy === false;
                  },
                  get status() {
                    return store.status[key];
                  },
                  "class": "flex items-center gap-3 min-w-0 flex-1",
                  get badge() {
                    return createComponent(Show, {
                      get when() {
                        return defaultKey() === ServerConnection.key(i);
                      },
                      get children() {
                        var _el$10 = _tmpl$5();
                        insert(_el$10, () => language.t("dialog.server.status.default"));
                        return _el$10;
                      }
                    });
                  },
                  showCredentials: true
                }), _el$1);
                insert(_el$1, createComponent(Show, {
                  get when() {
                    return ServerConnection.key(current()) === key;
                  },
                  get children() {
                    return createComponent(Icon, {
                      name: "check",
                      "class": "h-6"
                    });
                  }
                }), null);
                insert(_el$1, createComponent(Show, {
                  get when() {
                    return i.type === "http";
                  },
                  get children() {
                    return createComponent(DropdownMenu, {
                      get children() {
                        return [createComponent(DropdownMenu.Trigger, {
                          as: IconButton,
                          icon: "dot-grid",
                          variant: "ghost",
                          "class": "shrink-0 size-8 hover:bg-surface-base-hover data-[expanded]:bg-surface-base-active",
                          onClick: (e) => e.stopPropagation(),
                          onPointerDown: (e) => e.stopPropagation()
                        }), createComponent(DropdownMenu.Portal, {
                          get children() {
                            return createComponent(DropdownMenu.Content, {
                              "class": "mt-1",
                              get children() {
                                return [createComponent(DropdownMenu.Item, {
                                  onSelect: () => {
                                    if (i.type !== "http") return;
                                    startEdit(i);
                                  },
                                  get children() {
                                    return createComponent(DropdownMenu.ItemLabel, {
                                      get children() {
                                        return language.t("dialog.server.menu.edit");
                                      }
                                    });
                                  }
                                }), createComponent(Show, {
                                  get when() {
                                    return memo(() => !!canDefault())() && defaultKey() !== key;
                                  },
                                  get children() {
                                    return createComponent(DropdownMenu.Item, {
                                      onSelect: () => setDefault(key),
                                      get children() {
                                        return createComponent(DropdownMenu.ItemLabel, {
                                          get children() {
                                            return language.t("dialog.server.menu.default");
                                          }
                                        });
                                      }
                                    });
                                  }
                                }), createComponent(Show, {
                                  get when() {
                                    return memo(() => !!canDefault())() && defaultKey() === key;
                                  },
                                  get children() {
                                    return createComponent(DropdownMenu.Item, {
                                      onSelect: () => setDefault(null),
                                      get children() {
                                        return createComponent(DropdownMenu.ItemLabel, {
                                          get children() {
                                            return language.t("dialog.server.menu.defaultRemove");
                                          }
                                        });
                                      }
                                    });
                                  }
                                }), createComponent(DropdownMenu.Separator, {}), createComponent(DropdownMenu.Item, {
                                  onSelect: () => handleRemove(ServerConnection.key(i)),
                                  "class": "text-text-on-critical-base hover:bg-surface-critical-weak",
                                  get children() {
                                    return createComponent(DropdownMenu.ItemLabel, {
                                      get children() {
                                        return language.t("dialog.server.menu.delete");
                                      }
                                    });
                                  }
                                })];
                              }
                            });
                          }
                        })];
                      }
                    });
                  }
                }), null);
                return _el$9;
              })();
            }
          });
        }
      }), _el$8);
      insert(_el$8, createComponent(Show, {
        get when() {
          return isFormMode();
        },
        get fallback() {
          return createComponent(Button, {
            variant: "secondary",
            icon: "plus-small",
            size: "large",
            onClick: startAdd,
            "class": "py-1.5 pl-1.5 pr-3 flex items-center gap-1.5",
            get children() {
              return language.t("dialog.server.add.button");
            }
          });
        },
        get children() {
          return createComponent(Button, {
            variant: "primary",
            size: "large",
            onClick: submitForm,
            get disabled() {
              return formBusy();
            },
            "class": "px-3 py-1.5",
            get children() {
              return memo(() => !!formBusy())() ? language.t("dialog.server.add.checking") : memo(() => !!isAddMode())() ? language.t("dialog.server.add.button") : language.t("common.save");
            }
          });
        }
      }));
      return _el$7;
    }
  });
}
export {
  DialogSelectServer
};
//# sourceMappingURL=dialog-select-server-wATzhyEB.js.map
