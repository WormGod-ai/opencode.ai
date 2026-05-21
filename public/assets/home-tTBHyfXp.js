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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "7af1bf8f-cba0-47d2-b2f9-9c0f6459fd9f", e._sentryDebugIdIdentifier = "sentry-dbid-7af1bf8f-cba0-47d2-b2f9-9c0f6459fd9f");
    })();
  } catch (e) {
  }
}
;
import { a as createMemo, U as insert, c as createComponent, az as Logo, e as createRenderEffect, ac as classList, K as memo, a3 as Match, aj as For, a5 as Switch, V as template } from "./styles-BZKTc4PG.js";
import { u as useGlobalSync, a as useLayout, b as usePlatform, c as useDialog, d as useNavigate, e as useServer, f as useLanguage, B as Button, D as DateTime, I as Icon, g as base64Encode } from "./main-BQyR2HnL.js";
import { DialogSelectDirectory } from "./dialog-select-directory-D7MHsLtu.js";
import { DialogSelectServer } from "./dialog-select-server-wATzhyEB.js";
import "./file-icon-CKwcXeIf.js";
import "./list-cg6dSvKU.js";
import "./server-row-9Rs3TCqE.js";
import "./index-CaF22xW6.js";
var _tmpl$ = /* @__PURE__ */ template(`<div>`), _tmpl$2 = /* @__PURE__ */ template(`<div class="mt-20 w-full flex flex-col gap-4"><div class="flex gap-2 items-center justify-between pl-3"><div class="text-14-medium text-text-strong"></div></div><ul class="flex flex-col gap-2">`), _tmpl$3 = /* @__PURE__ */ template(`<div class="mt-30 mx-auto flex flex-col items-center gap-3"><div class="text-12-regular text-text-weak">`), _tmpl$4 = /* @__PURE__ */ template(`<div class="mt-30 mx-auto flex flex-col items-center gap-3"><div class="flex flex-col gap-1 items-center justify-center"><div class="text-14-medium text-text-strong"></div><div class="text-12-regular text-text-weak">`), _tmpl$5 = /* @__PURE__ */ template(`<div class="mx-auto mt-55 w-full md:w-auto px-4">`), _tmpl$6 = /* @__PURE__ */ template(`<div class="text-14-regular text-text-weak">`);
function Home() {
  const sync = useGlobalSync();
  const layout = useLayout();
  const platform = usePlatform();
  const dialog = useDialog();
  const navigate = useNavigate();
  const server = useServer();
  const language = useLanguage();
  const homedir = createMemo(() => sync.data.path.home);
  const recent = createMemo(() => {
    return sync.data.project.slice().sort((a, b) => (b.time.updated ?? b.time.created) - (a.time.updated ?? a.time.created)).slice(0, 5);
  });
  const serverDotClass = createMemo(() => {
    const healthy = server.healthy();
    if (healthy === true) return "bg-icon-success-base";
    if (healthy === false) return "bg-icon-critical-base";
    return "bg-border-weak-base";
  });
  function openProject(directory) {
    layout.projects.open(directory);
    server.projects.touch(directory);
    navigate(`/${base64Encode(directory)}`);
  }
  async function chooseProject() {
    function resolve(result) {
      if (Array.isArray(result)) {
        for (const directory of result) {
          openProject(directory);
        }
      } else if (result) {
        openProject(result);
      }
    }
    if (platform.openDirectoryPickerDialog && server.isLocal()) {
      const result = await platform.openDirectoryPickerDialog?.({
        title: language.t("command.project.open"),
        multiple: true
      });
      resolve(result);
    } else {
      dialog.show(() => createComponent(DialogSelectDirectory, {
        multiple: true,
        onSelect: resolve
      }), () => resolve(null));
    }
  }
  return (() => {
    var _el$ = _tmpl$5();
    insert(_el$, createComponent(Logo, {
      "class": "md:w-xl opacity-12"
    }), null);
    insert(_el$, createComponent(Button, {
      size: "large",
      variant: "ghost",
      "class": "mt-4 mx-auto text-14-regular text-text-weak",
      onClick: () => dialog.show(() => createComponent(DialogSelectServer, {})),
      get children() {
        return [(() => {
          var _el$2 = _tmpl$();
          createRenderEffect((_$p) => classList(_el$2, {
            "size-2 rounded-full": true,
            [serverDotClass()]: true
          }, _$p));
          return _el$2;
        })(), memo(() => server.name)];
      }
    }), null);
    insert(_el$, createComponent(Switch, {
      get children() {
        return [createComponent(Match, {
          get when() {
            return sync.data.project.length > 0;
          },
          get children() {
            var _el$3 = _tmpl$2(), _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$4.nextSibling;
            insert(_el$5, () => language.t("home.recentProjects"));
            insert(_el$4, createComponent(Button, {
              icon: "folder-add-left",
              size: "normal",
              "class": "pl-2 pr-3",
              onClick: chooseProject,
              get children() {
                return language.t("command.project.open");
              }
            }), null);
            insert(_el$6, createComponent(For, {
              get each() {
                return recent();
              },
              children: (project) => createComponent(Button, {
                size: "large",
                variant: "ghost",
                "class": "text-14-mono text-left justify-between px-3",
                onClick: () => openProject(project.worktree),
                get children() {
                  return [memo(() => project.worktree.replace(homedir(), "~")), (() => {
                    var _el$11 = _tmpl$6();
                    insert(_el$11, () => DateTime.fromMillis(project.time.updated ?? project.time.created).toRelative());
                    return _el$11;
                  })()];
                }
              })
            }));
            return _el$3;
          }
        }), createComponent(Match, {
          get when() {
            return !sync.ready;
          },
          get children() {
            var _el$7 = _tmpl$3(), _el$8 = _el$7.firstChild;
            insert(_el$8, () => language.t("common.loading"));
            insert(_el$7, createComponent(Button, {
              "class": "px-3",
              onClick: chooseProject,
              get children() {
                return language.t("command.project.open");
              }
            }), null);
            return _el$7;
          }
        }), createComponent(Match, {
          when: true,
          get children() {
            var _el$9 = _tmpl$4(), _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$1.nextSibling;
            insert(_el$9, createComponent(Icon, {
              name: "folder-add-left",
              size: "large"
            }), _el$0);
            insert(_el$1, () => language.t("home.empty.title"));
            insert(_el$10, () => language.t("home.empty.description"));
            insert(_el$9, createComponent(Button, {
              "class": "px-3 mt-1",
              onClick: chooseProject,
              get children() {
                return language.t("command.project.open");
              }
            }), null);
            return _el$9;
          }
        })];
      }
    }), null);
    return _el$;
  })();
}
export {
  Home as default
};
//# sourceMappingURL=home-tTBHyfXp.js.map
