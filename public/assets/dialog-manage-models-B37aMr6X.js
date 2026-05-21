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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "44c59e00-7c6e-49d2-a31c-6d95ce1724d8", e._sentryDebugIdIdentifier = "sentry-dbid-44c59e00-7c6e-49d2-a31c-6d95ce1724d8");
    })();
  } catch (e) {
  }
}
;
import { c as createComponent, U as insert, V as template, a7 as delegateEvents } from "./styles-BZKTc4PG.js";
import { ab as useLocal, f as useLanguage, c as useDialog, T as Tooltip, B as Button, ah as Dialog, ai as popularProviders } from "./main-BQyR2HnL.js";
import { L as List } from "./list-cg6dSvKU.js";
import { S as Switch } from "./switch-Dq4a5uwj.js";
import { a as DialogSelectProvider } from "./dialog-select-provider-CSYktJnR.js";
import "./provider-icon-CsYt3qhs.js";
import "./dialog-connect-provider-BHkSNL99.js";
var _tmpl$ = /* @__PURE__ */ template(`<span>`), _tmpl$2 = /* @__PURE__ */ template(`<div class="w-full flex items-center justify-between gap-x-3"><span></span><div>`);
const DialogManageModels = () => {
  const local = useLocal();
  const language = useLanguage();
  const dialog = useDialog();
  const handleConnectProvider = () => {
    dialog.show(() => createComponent(DialogSelectProvider, {}));
  };
  const providerRank = (id) => popularProviders.indexOf(id);
  const providerList = (providerID) => local.model.list().filter((x) => x.provider.id === providerID);
  const providerVisible = (providerID) => providerList(providerID).every((x) => local.model.visible({
    modelID: x.id,
    providerID: x.provider.id
  }));
  const setProviderVisibility = (providerID, checked) => {
    providerList(providerID).forEach((x) => {
      local.model.setVisibility({
        modelID: x.id,
        providerID: x.provider.id
      }, checked);
    });
  };
  return createComponent(Dialog, {
    get title() {
      return language.t("dialog.model.manage");
    },
    get description() {
      return language.t("dialog.model.manage.description");
    },
    get action() {
      return createComponent(Button, {
        "class": "h-7 -my-1 text-14-medium",
        icon: "plus-small",
        tabIndex: -1,
        onClick: handleConnectProvider,
        get children() {
          return language.t("command.provider.connect");
        }
      });
    },
    get children() {
      return createComponent(List, {
        get search() {
          return {
            placeholder: language.t("dialog.model.search.placeholder"),
            autofocus: true
          };
        },
        get emptyMessage() {
          return language.t("dialog.model.empty");
        },
        key: (x) => `${x?.provider?.id}:${x?.id}`,
        get items() {
          return local.model.list();
        },
        filterKeys: ["provider.name", "name", "id"],
        sortBy: (a, b) => a.name.localeCompare(b.name),
        groupBy: (x) => x.provider.id,
        groupHeader: (group) => {
          const provider = group.items[0].provider;
          return [(() => {
            var _el$ = _tmpl$();
            insert(_el$, () => provider.name);
            return _el$;
          })(), createComponent(Tooltip, {
            placement: "top",
            get value() {
              return language.t("dialog.model.manage.provider.toggle", {
                provider: provider.name
              });
            },
            get children() {
              return createComponent(Switch, {
                "class": "-mr-1",
                get checked() {
                  return providerVisible(provider.id);
                },
                onChange: (checked) => setProviderVisibility(provider.id, checked),
                hideLabel: true,
                get children() {
                  return provider.name;
                }
              });
            }
          })];
        },
        sortGroupsBy: (a, b) => {
          const aRank = providerRank(a.items[0].provider.id);
          const bRank = providerRank(b.items[0].provider.id);
          const aPopular = aRank >= 0;
          const bPopular = bRank >= 0;
          if (aPopular && !bPopular) return -1;
          if (!aPopular && bPopular) return 1;
          return aRank - bRank;
        },
        onSelect: (x) => {
          if (!x) return;
          const key = {
            modelID: x.id,
            providerID: x.provider.id
          };
          local.model.setVisibility(key, !local.model.visible(key));
        },
        children: (i) => (() => {
          var _el$2 = _tmpl$2(), _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling;
          insert(_el$3, () => i.name);
          _el$4.$$click = (e) => e.stopPropagation();
          insert(_el$4, createComponent(Switch, {
            get checked() {
              return !!local.model.visible({
                modelID: i.id,
                providerID: i.provider.id
              });
            },
            onChange: (checked) => {
              local.model.setVisibility({
                modelID: i.id,
                providerID: i.provider.id
              }, checked);
            }
          }));
          return _el$2;
        })()
      });
    }
  });
};
delegateEvents(["click"]);
export {
  DialogManageModels
};
//# sourceMappingURL=dialog-manage-models-B37aMr6X.js.map
