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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ec94ab66-3c8b-46f2-a63f-eb05fff100a9", e._sentryDebugIdIdentifier = "sentry-dbid-ec94ab66-3c8b-46f2-a63f-eb05fff100a9");
    })();
  } catch (e) {
  }
}
;
import { U as insert, V as template, a as createMemo, a2 as createResource, C as onMount, c as createComponent, S as Show, K as memo, F as mergeProps, o as onCleanup, aj as For, a4 as setAttribute, e as createRenderEffect, ac as classList, a7 as delegateEvents } from "./styles-BZKTc4PG.js";
import { bd as useTheme, f as useLanguage, ac as usePermission, b as usePlatform, k as useParams, E as useSettings, h as createStore, G as decode64, u as useGlobalSync, aR as useGlobalSDK, T as Tooltip, I as Icon, aV as TextField, bG as sansDefault, bH as sansFontFamily, bI as monoDefault, bJ as monoFontFamily, bK as terminalDefault, be as terminalFontFamily, B as Button, bL as sansInput, bM as monoInput, bN as terminalInput, bO as SOUND_OPTIONS, O as showToast, bP as playSoundById, A as useCommand, y as IconButton, bf as parseKeybind, m as makeEventListener, bQ as formatKeybind, c as useDialog, a3 as useProviders, ai as popularProviders, bR as useModels, ah as Dialog } from "./main-BQyR2HnL.js";
import { S as Select, T as Tabs } from "./select-D4MR41mC.js";
import { S as Switch } from "./switch-Dq4a5uwj.js";
import { L as Link, D as DialogConnectProvider } from "./dialog-connect-provider-BHkSNL99.js";
import { f as fuzzysort, u as useFilteredList } from "./list-cg6dSvKU.js";
import { P as ProviderIcon, T as Tag } from "./provider-icon-CsYt3qhs.js";
import { D as DialogCustomProvider, a as DialogSelectProvider } from "./dialog-select-provider-CSYktJnR.js";
import "./index-CaF22xW6.js";
var _tmpl$$5 = /* @__PURE__ */ template(`<div class="bg-surface-base px-4 rounded-lg">`);
const SettingsList = (props) => {
  return (() => {
    var _el$ = _tmpl$$5();
    insert(_el$, () => props.children);
    return _el$;
  })();
};
const __vite_import_meta_env__ = { "BASE_URL": "./", "DEV": false, "MODE": "production", "PROD": true, "SSR": false, "VITE_OPENCODE_CHANNEL": "prod", "VITE_SENTRY_DSN": "https://2fe82e3b9e171acc7b645f73a05540a8@o4511072101138432.ingest.us.sentry.io/4511210181885952", "VITE_SENTRY_ENVIRONMENT": "production", "VITE_SENTRY_RELEASE": "desktop@1.15.6" };
var _tmpl$$4 = /* @__PURE__ */ template(`<div data-action=settings-auto-accept-permissions>`), _tmpl$2$3 = /* @__PURE__ */ template(`<div data-action=settings-feed-reasoning-summaries>`), _tmpl$3$3 = /* @__PURE__ */ template(`<div data-action=settings-feed-shell-tool-parts-expanded>`), _tmpl$4$3 = /* @__PURE__ */ template(`<div data-action=settings-feed-edit-tool-parts-expanded>`), _tmpl$5$3 = /* @__PURE__ */ template(`<div data-action=settings-show-session-progress-bar>`), _tmpl$6$1 = /* @__PURE__ */ template(`<div class="flex flex-col gap-1">`), _tmpl$7$1 = /* @__PURE__ */ template(`<div data-action=settings-show-file-tree>`), _tmpl$8 = /* @__PURE__ */ template(`<div data-action=settings-show-navigation>`), _tmpl$9 = /* @__PURE__ */ template(`<div data-action=settings-show-search>`), _tmpl$0 = /* @__PURE__ */ template(`<div data-action=settings-show-terminal>`), _tmpl$1 = /* @__PURE__ */ template(`<div data-action=settings-show-status>`), _tmpl$10 = /* @__PURE__ */ template(`<div class="flex flex-col gap-1"><h3 class="text-14-medium text-text-strong pb-2">`), _tmpl$11 = /* @__PURE__ */ template(`<div class="w-full sm:w-[220px]">`), _tmpl$12 = /* @__PURE__ */ template(`<div data-action=settings-notifications-agent>`), _tmpl$13 = /* @__PURE__ */ template(`<div data-action=settings-notifications-permissions>`), _tmpl$14 = /* @__PURE__ */ template(`<div data-action=settings-notifications-errors>`), _tmpl$15 = /* @__PURE__ */ template(`<div data-action=settings-updates-startup>`), _tmpl$16 = /* @__PURE__ */ template(`<div data-action=settings-release-notes>`), _tmpl$17 = /* @__PURE__ */ template(`<div data-action=settings-wayland>`), _tmpl$18 = /* @__PURE__ */ template(`<div class="flex flex-col h-full overflow-y-auto no-scrollbar px-4 pb-10 sm:px-10 sm:pb-10"><div class="sticky top-0 z-10 bg-[linear-gradient(to_bottom,var(--surface-stronger-non-alpha)_calc(100%_-_24px),transparent)]"><div class="flex flex-col gap-1 pt-6 pb-8"><h2 class="text-16-medium text-text-strong"></h2></div></div><div class="flex flex-col gap-8 w-full">`), _tmpl$19 = /* @__PURE__ */ template(`<span class=text-text-weak>`), _tmpl$20 = /* @__PURE__ */ template(`<div class="flex items-center gap-2"><span>`), _tmpl$21 = /* @__PURE__ */ template(`<div class="flex flex-wrap items-center gap-4 py-3 border-b border-border-weak-base last:border-none sm:flex-nowrap"><div class="flex min-w-0 flex-1 flex-col gap-0.5"><span class="text-14-medium text-text-strong"></span><span class="text-12-regular text-text-weak"></span></div><div class="flex w-full justify-end sm:w-auto sm:shrink-0">`);
let demoSoundState = {
  cleanup: void 0,
  timeout: void 0,
  run: 0
};
const stopDemoSound = () => {
  demoSoundState.run += 1;
  if (demoSoundState.cleanup) {
    demoSoundState.cleanup();
  }
  clearTimeout(demoSoundState.timeout);
  demoSoundState.cleanup = void 0;
};
const playDemoSound = (id) => {
  stopDemoSound();
  if (!id) return;
  const run = ++demoSoundState.run;
  demoSoundState.timeout = setTimeout(() => {
    void playSoundById(id).then((cleanup) => {
      if (demoSoundState.run !== run) {
        cleanup?.();
        return;
      }
      demoSoundState.cleanup = cleanup;
    });
  }, 100);
};
const SettingsGeneral = () => {
  const theme = useTheme();
  const language = useLanguage();
  const permission = usePermission();
  const platform = usePlatform();
  const params = useParams();
  const settings = useSettings();
  const [store, setStore] = createStore({
    checking: false
  });
  const linux = createMemo(() => platform.platform === "desktop" && platform.os === "linux");
  const dir = createMemo(() => decode64(params.dir));
  const accepting = createMemo(() => {
    const value = dir();
    if (!value) return false;
    if (!params.id) return permission.isAutoAcceptingDirectory(value);
    return permission.isAutoAccepting(params.id, value);
  });
  const toggleAccept = (checked) => {
    const value = dir();
    if (!value) return;
    if (!params.id) {
      if (permission.isAutoAcceptingDirectory(value) === checked) return;
      permission.toggleAutoAcceptDirectory(value);
      return;
    }
    if (checked) {
      permission.enableAutoAccept(params.id, value);
      return;
    }
    permission.disableAutoAccept(params.id, value);
  };
  const desktop = createMemo(() => platform.platform === "desktop");
  const check = () => {
    if (!platform.checkUpdate) return;
    setStore("checking", true);
    void platform.checkUpdate().then((result) => {
      if (!result.updateAvailable) {
        showToast({
          variant: "success",
          icon: "circle-check",
          title: language.t("settings.updates.toast.latest.title"),
          description: language.t("settings.updates.toast.latest.description", {
            version: platform.version ?? ""
          })
        });
        return;
      }
      const actions = platform.updateAndRestart ? [{
        label: language.t("toast.update.action.installRestart"),
        onClick: async () => {
          await platform.updateAndRestart();
        }
      }, {
        label: language.t("toast.update.action.notYet"),
        onClick: "dismiss"
      }] : [{
        label: language.t("toast.update.action.notYet"),
        onClick: "dismiss"
      }];
      showToast({
        persistent: true,
        icon: "download",
        title: language.t("toast.update.title"),
        description: language.t("toast.update.description", {
          version: result.version ?? ""
        }),
        actions
      });
    }).catch((err) => {
      const message = err instanceof Error ? err.message : String(err);
      showToast({
        title: language.t("common.requestFailed"),
        description: message
      });
    }).finally(() => setStore("checking", false));
  };
  const themeOptions = createMemo(() => theme.ids().map((id) => ({
    id,
    name: theme.name(id)
  })));
  const globalSync = useGlobalSync();
  const globalSdk = useGlobalSDK();
  const [shells] = createResource(() => globalSdk.client.pty.shells().then((res) => res.data ?? []).catch(() => []), {
    initialValue: []
  });
  const [displayBackend, {
    refetch: refetchDisplayBackend
  }] = createResource(() => linux() && platform.getDisplayBackend ? true : false, () => Promise.resolve(platform.getDisplayBackend?.() ?? null).catch(() => null), {
    initialValue: null
  });
  onMount(() => {
    void theme.loadThemes();
  });
  const autoOption = {
    id: "auto",
    value: "",
    label: language.t("settings.general.row.shell.autoDefault")
  };
  const currentShell = createMemo(() => globalSync.data.config.shell ?? "");
  const shellOptions = createMemo(() => {
    const list = shells.latest;
    const current = globalSync.data.config.shell;
    const nameCounts = /* @__PURE__ */ new Map();
    for (const s of list) {
      nameCounts.set(s.name, (nameCounts.get(s.name) || 0) + 1);
    }
    const options = [autoOption, ...list.map((s) => {
      const ambiguousName = (nameCounts.get(s.name) || 0) > 1;
      const text = ambiguousName ? s.path : s.name;
      const label = s.acceptable ? text : `${text} (${language.t("settings.general.row.shell.terminalOnly")})`;
      return {
        id: s.path,
        // Prefer name over path - "bash" is much cleaner than the explicit full route even when it may change due to PATH.
        value: ambiguousName ? s.path : s.name,
        label
      };
    })];
    if (current && !options.some((o) => o.value === current)) {
      options.push({
        id: current,
        value: current,
        label: current
      });
    }
    return options;
  });
  const onDisplayBackendChange = (checked) => {
    const update = platform.setDisplayBackend?.(checked ? "wayland" : "auto");
    if (!update) return;
    void update.finally(() => {
      void refetchDisplayBackend();
    });
  };
  const colorSchemeOptions = createMemo(() => [{
    value: "system",
    label: language.t("theme.scheme.system")
  }, {
    value: "light",
    label: language.t("theme.scheme.light")
  }, {
    value: "dark",
    label: language.t("theme.scheme.dark")
  }]);
  const languageOptions = createMemo(() => language.locales.map((locale) => ({
    value: locale,
    label: language.label(locale)
  })));
  const noneSound = {
    id: "none",
    label: "sound.option.none"
  };
  const soundOptions = [noneSound, ...SOUND_OPTIONS];
  const mono = () => monoInput(settings.appearance.font());
  const sans = () => sansInput(settings.appearance.uiFont());
  const terminal = () => terminalInput(settings.appearance.terminalFont());
  const soundSelectProps = (enabled, current, setEnabled, set) => ({
    options: soundOptions,
    current: enabled() ? soundOptions.find((o) => o.id === current()) ?? noneSound : noneSound,
    value: (o) => o.id,
    label: (o) => language.t(o.label),
    onHighlight: (option) => {
      if (!option) return;
      playDemoSound(option.id === "none" ? void 0 : option.id);
    },
    onSelect: (option) => {
      if (!option) return;
      if (option.id === "none") {
        setEnabled(false);
        stopDemoSound();
        return;
      }
      setEnabled(true);
      set(option.id);
      playDemoSound(option.id);
    },
    variant: "secondary",
    size: "small",
    triggerVariant: "settings"
  });
  const GeneralSection = () => (() => {
    var _el$ = _tmpl$6$1();
    insert(_el$, createComponent(SettingsList, {
      get children() {
        return [createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.language.title");
          },
          get description() {
            return language.t("settings.general.row.language.description");
          },
          get children() {
            return createComponent(Select, {
              "data-action": "settings-language",
              get options() {
                return languageOptions();
              },
              get current() {
                return languageOptions().find((o) => o.value === language.locale());
              },
              value: (o) => o.value,
              label: (o) => o.label,
              onSelect: (option) => option && language.setLocale(option.value),
              variant: "secondary",
              size: "small",
              triggerVariant: "settings"
            });
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("command.permissions.autoaccept.enable");
          },
          get description() {
            return language.t("toast.permissions.autoaccept.on.description");
          },
          get children() {
            var _el$2 = _tmpl$$4();
            insert(_el$2, createComponent(Switch, {
              get checked() {
                return accepting();
              },
              get disabled() {
                return !dir();
              },
              onChange: toggleAccept
            }));
            return _el$2;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.shell.title");
          },
          get description() {
            return language.t("settings.general.row.shell.description");
          },
          get children() {
            return createComponent(Select, {
              "data-action": "settings-shell",
              get options() {
                return shellOptions();
              },
              get current() {
                return shellOptions().find((o) => o.value === currentShell()) ?? autoOption;
              },
              value: (o) => o.id,
              label: (o) => o.label,
              onSelect: (option) => {
                if (!option) return;
                if (option.value === currentShell()) return;
                globalSync.updateConfig({
                  shell: option.value
                });
              },
              variant: "secondary",
              size: "small",
              triggerVariant: "settings",
              triggerStyle: {
                "min-width": "180px"
              }
            });
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.reasoningSummaries.title");
          },
          get description() {
            return language.t("settings.general.row.reasoningSummaries.description");
          },
          get children() {
            var _el$3 = _tmpl$2$3();
            insert(_el$3, createComponent(Switch, {
              get checked() {
                return settings.general.showReasoningSummaries();
              },
              onChange: (checked) => settings.general.setShowReasoningSummaries(checked)
            }));
            return _el$3;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.shellToolPartsExpanded.title");
          },
          get description() {
            return language.t("settings.general.row.shellToolPartsExpanded.description");
          },
          get children() {
            var _el$4 = _tmpl$3$3();
            insert(_el$4, createComponent(Switch, {
              get checked() {
                return settings.general.shellToolPartsExpanded();
              },
              onChange: (checked) => settings.general.setShellToolPartsExpanded(checked)
            }));
            return _el$4;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.editToolPartsExpanded.title");
          },
          get description() {
            return language.t("settings.general.row.editToolPartsExpanded.description");
          },
          get children() {
            var _el$5 = _tmpl$4$3();
            insert(_el$5, createComponent(Switch, {
              get checked() {
                return settings.general.editToolPartsExpanded();
              },
              onChange: (checked) => settings.general.setEditToolPartsExpanded(checked)
            }));
            return _el$5;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.showSessionProgressBar.title");
          },
          get description() {
            return language.t("settings.general.row.showSessionProgressBar.description");
          },
          get children() {
            var _el$6 = _tmpl$5$3();
            insert(_el$6, createComponent(Switch, {
              get checked() {
                return settings.general.showSessionProgressBar();
              },
              onChange: (checked) => settings.general.setShowSessionProgressBar(checked)
            }));
            return _el$6;
          }
        })];
      }
    }));
    return _el$;
  })();
  const AdvancedSection = () => (() => {
    var _el$7 = _tmpl$10(), _el$8 = _el$7.firstChild;
    insert(_el$8, () => language.t("settings.general.section.advanced"));
    insert(_el$7, createComponent(SettingsList, {
      get children() {
        return [createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.showFileTree.title");
          },
          get description() {
            return language.t("settings.general.row.showFileTree.description");
          },
          get children() {
            var _el$9 = _tmpl$7$1();
            insert(_el$9, createComponent(Switch, {
              get checked() {
                return settings.general.showFileTree();
              },
              onChange: (checked) => settings.general.setShowFileTree(checked)
            }));
            return _el$9;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.showNavigation.title");
          },
          get description() {
            return language.t("settings.general.row.showNavigation.description");
          },
          get children() {
            var _el$0 = _tmpl$8();
            insert(_el$0, createComponent(Switch, {
              get checked() {
                return settings.general.showNavigation();
              },
              onChange: (checked) => settings.general.setShowNavigation(checked)
            }));
            return _el$0;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.showSearch.title");
          },
          get description() {
            return language.t("settings.general.row.showSearch.description");
          },
          get children() {
            var _el$1 = _tmpl$9();
            insert(_el$1, createComponent(Switch, {
              get checked() {
                return settings.general.showSearch();
              },
              onChange: (checked) => settings.general.setShowSearch(checked)
            }));
            return _el$1;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.showTerminal.title");
          },
          get description() {
            return language.t("settings.general.row.showTerminal.description");
          },
          get children() {
            var _el$10 = _tmpl$0();
            insert(_el$10, createComponent(Switch, {
              get checked() {
                return settings.general.showTerminal();
              },
              onChange: (checked) => settings.general.setShowTerminal(checked)
            }));
            return _el$10;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.showStatus.title");
          },
          get description() {
            return language.t("settings.general.row.showStatus.description");
          },
          get children() {
            var _el$11 = _tmpl$1();
            insert(_el$11, createComponent(Switch, {
              get checked() {
                return settings.general.showStatus();
              },
              onChange: (checked) => settings.general.setShowStatus(checked)
            }));
            return _el$11;
          }
        })];
      }
    }), null);
    return _el$7;
  })();
  const AppearanceSection = () => (() => {
    var _el$12 = _tmpl$10(), _el$13 = _el$12.firstChild;
    insert(_el$13, () => language.t("settings.general.section.appearance"));
    insert(_el$12, createComponent(SettingsList, {
      get children() {
        return [createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.colorScheme.title");
          },
          get description() {
            return language.t("settings.general.row.colorScheme.description");
          },
          get children() {
            return createComponent(Select, {
              "data-action": "settings-color-scheme",
              get options() {
                return colorSchemeOptions();
              },
              get current() {
                return colorSchemeOptions().find((o) => o.value === theme.colorScheme());
              },
              value: (o) => o.value,
              label: (o) => o.label,
              onSelect: (option) => option && theme.setColorScheme(option.value),
              onHighlight: (option) => {
                if (!option) return;
                theme.previewColorScheme(option.value);
                return () => theme.cancelPreview();
              },
              variant: "secondary",
              size: "small",
              triggerVariant: "settings",
              triggerStyle: {
                "min-width": "220px"
              }
            });
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.theme.title");
          },
          get description() {
            return [memo(() => language.t("settings.general.row.theme.description")), " ", createComponent(Link, {
              href: "https://opencode.ai/docs/themes/",
              get children() {
                return language.t("common.learnMore");
              }
            })];
          },
          get children() {
            return createComponent(Select, {
              "data-action": "settings-theme",
              get options() {
                return themeOptions();
              },
              get current() {
                return themeOptions().find((o) => o.id === theme.themeId());
              },
              value: (o) => o.id,
              label: (o) => o.name,
              onSelect: (option) => {
                if (!option) return;
                theme.setTheme(option.id);
              },
              onHighlight: (option) => {
                if (!option) return;
                theme.previewTheme(option.id);
                return () => theme.cancelPreview();
              },
              variant: "secondary",
              size: "small",
              triggerVariant: "settings"
            });
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.uiFont.title");
          },
          get description() {
            return language.t("settings.general.row.uiFont.description");
          },
          get children() {
            var _el$14 = _tmpl$11();
            insert(_el$14, createComponent(TextField, {
              "data-action": "settings-ui-font",
              get label() {
                return language.t("settings.general.row.uiFont.title");
              },
              hideLabel: true,
              type: "text",
              get value() {
                return sans();
              },
              onChange: (value) => settings.appearance.setUIFont(value),
              placeholder: sansDefault,
              spellcheck: false,
              autocorrect: "off",
              autocomplete: "off",
              autocapitalize: "off",
              "class": "text-12-regular",
              get style() {
                return {
                  "font-family": sansFontFamily(settings.appearance.uiFont())
                };
              }
            }));
            return _el$14;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.font.title");
          },
          get description() {
            return language.t("settings.general.row.font.description");
          },
          get children() {
            var _el$15 = _tmpl$11();
            insert(_el$15, createComponent(TextField, {
              "data-action": "settings-code-font",
              get label() {
                return language.t("settings.general.row.font.title");
              },
              hideLabel: true,
              type: "text",
              get value() {
                return mono();
              },
              onChange: (value) => settings.appearance.setFont(value),
              placeholder: monoDefault,
              spellcheck: false,
              autocorrect: "off",
              autocomplete: "off",
              autocapitalize: "off",
              "class": "text-12-regular",
              get style() {
                return {
                  "font-family": monoFontFamily(settings.appearance.font())
                };
              }
            }));
            return _el$15;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.terminalFont.title");
          },
          get description() {
            return language.t("settings.general.row.terminalFont.description");
          },
          get children() {
            var _el$16 = _tmpl$11();
            insert(_el$16, createComponent(TextField, {
              "data-action": "settings-terminal-font",
              get label() {
                return language.t("settings.general.row.terminalFont.title");
              },
              hideLabel: true,
              type: "text",
              get value() {
                return terminal();
              },
              onChange: (value) => settings.appearance.setTerminalFont(value),
              placeholder: terminalDefault,
              spellcheck: false,
              autocorrect: "off",
              autocomplete: "off",
              autocapitalize: "off",
              "class": "text-12-regular",
              get style() {
                return {
                  "font-family": terminalFontFamily(settings.appearance.terminalFont())
                };
              }
            }));
            return _el$16;
          }
        })];
      }
    }), null);
    return _el$12;
  })();
  const NotificationsSection = () => (() => {
    var _el$17 = _tmpl$10(), _el$18 = _el$17.firstChild;
    insert(_el$18, () => language.t("settings.general.section.notifications"));
    insert(_el$17, createComponent(SettingsList, {
      get children() {
        return [createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.notifications.agent.title");
          },
          get description() {
            return language.t("settings.general.notifications.agent.description");
          },
          get children() {
            var _el$19 = _tmpl$12();
            insert(_el$19, createComponent(Switch, {
              get checked() {
                return settings.notifications.agent();
              },
              onChange: (checked) => settings.notifications.setAgent(checked)
            }));
            return _el$19;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.notifications.permissions.title");
          },
          get description() {
            return language.t("settings.general.notifications.permissions.description");
          },
          get children() {
            var _el$20 = _tmpl$13();
            insert(_el$20, createComponent(Switch, {
              get checked() {
                return settings.notifications.permissions();
              },
              onChange: (checked) => settings.notifications.setPermissions(checked)
            }));
            return _el$20;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.notifications.errors.title");
          },
          get description() {
            return language.t("settings.general.notifications.errors.description");
          },
          get children() {
            var _el$21 = _tmpl$14();
            insert(_el$21, createComponent(Switch, {
              get checked() {
                return settings.notifications.errors();
              },
              onChange: (checked) => settings.notifications.setErrors(checked)
            }));
            return _el$21;
          }
        })];
      }
    }), null);
    return _el$17;
  })();
  const SoundsSection = () => (() => {
    var _el$22 = _tmpl$10(), _el$23 = _el$22.firstChild;
    insert(_el$23, () => language.t("settings.general.section.sounds"));
    insert(_el$22, createComponent(SettingsList, {
      get children() {
        return [createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.sounds.agent.title");
          },
          get description() {
            return language.t("settings.general.sounds.agent.description");
          },
          get children() {
            return createComponent(Select, mergeProps({
              "data-action": "settings-sounds-agent"
            }, () => soundSelectProps(() => settings.sounds.agentEnabled(), () => settings.sounds.agent(), (value) => settings.sounds.setAgentEnabled(value), (id) => settings.sounds.setAgent(id))));
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.sounds.permissions.title");
          },
          get description() {
            return language.t("settings.general.sounds.permissions.description");
          },
          get children() {
            return createComponent(Select, mergeProps({
              "data-action": "settings-sounds-permissions"
            }, () => soundSelectProps(() => settings.sounds.permissionsEnabled(), () => settings.sounds.permissions(), (value) => settings.sounds.setPermissionsEnabled(value), (id) => settings.sounds.setPermissions(id))));
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.sounds.errors.title");
          },
          get description() {
            return language.t("settings.general.sounds.errors.description");
          },
          get children() {
            return createComponent(Select, mergeProps({
              "data-action": "settings-sounds-errors"
            }, () => soundSelectProps(() => settings.sounds.errorsEnabled(), () => settings.sounds.errors(), (value) => settings.sounds.setErrorsEnabled(value), (id) => settings.sounds.setErrors(id))));
          }
        })];
      }
    }), null);
    return _el$22;
  })();
  const UpdatesSection = () => (() => {
    var _el$24 = _tmpl$10(), _el$25 = _el$24.firstChild;
    insert(_el$25, () => language.t("settings.general.section.updates"));
    insert(_el$24, createComponent(SettingsList, {
      get children() {
        return [createComponent(SettingsRow, {
          get title() {
            return language.t("settings.updates.row.startup.title");
          },
          get description() {
            return language.t("settings.updates.row.startup.description");
          },
          get children() {
            var _el$26 = _tmpl$15();
            insert(_el$26, createComponent(Switch, {
              get checked() {
                return settings.updates.startup();
              },
              get disabled() {
                return !platform.checkUpdate;
              },
              onChange: (checked) => settings.updates.setStartup(checked)
            }));
            return _el$26;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.general.row.releaseNotes.title");
          },
          get description() {
            return language.t("settings.general.row.releaseNotes.description");
          },
          get children() {
            var _el$27 = _tmpl$16();
            insert(_el$27, createComponent(Switch, {
              get checked() {
                return settings.general.releaseNotes();
              },
              onChange: (checked) => settings.general.setReleaseNotes(checked)
            }));
            return _el$27;
          }
        }), createComponent(SettingsRow, {
          get title() {
            return language.t("settings.updates.row.check.title");
          },
          get description() {
            return language.t("settings.updates.row.check.description");
          },
          get children() {
            return createComponent(Button, {
              size: "small",
              variant: "secondary",
              get disabled() {
                return store.checking || !platform.checkUpdate;
              },
              onClick: check,
              get children() {
                return memo(() => !!store.checking)() ? language.t("settings.updates.action.checking") : language.t("settings.updates.action.checkNow");
              }
            });
          }
        })];
      }
    }), null);
    return _el$24;
  })();
  console.log(__vite_import_meta_env__);
  return (() => {
    var _el$28 = _tmpl$18(), _el$29 = _el$28.firstChild, _el$30 = _el$29.firstChild, _el$31 = _el$30.firstChild, _el$32 = _el$29.nextSibling;
    insert(_el$31, () => language.t("settings.tab.general"));
    insert(_el$32, createComponent(GeneralSection, {}), null);
    insert(_el$32, createComponent(AppearanceSection, {}), null);
    insert(_el$32, createComponent(NotificationsSection, {}), null);
    insert(_el$32, createComponent(SoundsSection, {}), null);
    insert(_el$32, createComponent(UpdatesSection, {}), null);
    insert(_el$32, createComponent(Show, {
      get when() {
        return linux();
      },
      get children() {
        var _el$33 = _tmpl$10(), _el$34 = _el$33.firstChild;
        insert(_el$34, () => language.t("settings.general.section.display"));
        insert(_el$33, createComponent(SettingsList, {
          get children() {
            return createComponent(SettingsRow, {
              get title() {
                return (() => {
                  var _el$36 = _tmpl$20(), _el$37 = _el$36.firstChild;
                  insert(_el$37, () => language.t("settings.general.row.wayland.title"));
                  insert(_el$36, createComponent(Tooltip, {
                    get value() {
                      return language.t("settings.general.row.wayland.tooltip");
                    },
                    placement: "top",
                    get children() {
                      var _el$38 = _tmpl$19();
                      insert(_el$38, createComponent(Icon, {
                        name: "help",
                        size: "small"
                      }));
                      return _el$38;
                    }
                  }), null);
                  return _el$36;
                })();
              },
              get description() {
                return language.t("settings.general.row.wayland.description");
              },
              get children() {
                var _el$35 = _tmpl$17();
                insert(_el$35, createComponent(Switch, {
                  get checked() {
                    return displayBackend.latest === "wayland";
                  },
                  onChange: onDisplayBackendChange
                }));
                return _el$35;
              }
            });
          }
        }), null);
        return _el$33;
      }
    }), null);
    insert(_el$32, createComponent(Show, {
      get when() {
        return memo(() => !!desktop())() && false;
      },
      get children() {
        return createComponent(AdvancedSection, {});
      }
    }), null);
    return _el$28;
  })();
};
const SettingsRow = (props) => {
  return (() => {
    var _el$39 = _tmpl$21(), _el$40 = _el$39.firstChild, _el$41 = _el$40.firstChild, _el$42 = _el$41.nextSibling, _el$43 = _el$40.nextSibling;
    insert(_el$41, () => props.title);
    insert(_el$42, () => props.description);
    insert(_el$43, () => props.children);
    return _el$39;
  })();
};
var _tmpl$$3 = /* @__PURE__ */ template(`<span class="text-14-regular text-text-strong mt-1">"<!>"`), _tmpl$2$2 = /* @__PURE__ */ template(`<div class="flex flex-col items-center justify-center py-12 text-center"><span class="text-14-regular text-text-weak">`), _tmpl$3$2 = /* @__PURE__ */ template(`<div class="flex flex-col h-full overflow-y-auto no-scrollbar px-4 pb-10 sm:px-10 sm:pb-10"><div class="sticky top-0 z-10 bg-[linear-gradient(to_bottom,var(--surface-stronger-non-alpha)_calc(100%_-_24px),transparent)]"><div class="flex flex-col gap-4 pt-6 pb-6 max-w-[720px]"><div class="flex items-center justify-between gap-4"><h2 class="text-16-medium text-text-strong"></h2></div><div class="flex items-center gap-2 px-3 h-9 rounded-lg bg-surface-base"></div></div></div><div class="flex flex-col gap-8 max-w-[720px]">`), _tmpl$4$2 = /* @__PURE__ */ template(`<div class="flex flex-col gap-1"><h3 class="text-14-medium text-text-strong pb-2">`), _tmpl$5$2 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-4 py-3 border-b border-border-weak-base last:border-none"><span class="text-14-regular text-text-strong"></span><button type=button>`);
const IS_MAC = typeof navigator === "object" && /(Mac|iPod|iPhone|iPad)/.test(navigator.platform);
const PALETTE_ID = "command.palette";
const DEFAULT_PALETTE_KEYBIND = "mod+shift+p";
const GROUPS = ["General", "Session", "Navigation", "Model and agent", "Terminal", "Prompt"];
const groupKey = {
  General: "settings.shortcuts.group.general",
  Session: "settings.shortcuts.group.session",
  Navigation: "settings.shortcuts.group.navigation",
  "Model and agent": "settings.shortcuts.group.modelAndAgent",
  Terminal: "settings.shortcuts.group.terminal",
  Prompt: "settings.shortcuts.group.prompt"
};
function groupFor(id) {
  if (id === PALETTE_ID) return "General";
  if (id.startsWith("terminal.")) return "Terminal";
  if (id.startsWith("model.") || id.startsWith("agent.") || id.startsWith("mcp.")) return "Model and agent";
  if (id.startsWith("file.") || id.startsWith("fileTree.")) return "Navigation";
  if (id.startsWith("prompt.")) return "Prompt";
  if (id.startsWith("session.") || id.startsWith("message.") || id.startsWith("permissions.") || id.startsWith("steps.") || id.startsWith("review.")) return "Session";
  return "General";
}
function isModifier(key) {
  return key === "Shift" || key === "Control" || key === "Alt" || key === "Meta";
}
function normalizeKey(key) {
  if (key === ",") return "comma";
  if (key === "+") return "plus";
  if (key === " ") return "space";
  return key.toLowerCase();
}
function recordKeybind(event) {
  if (isModifier(event.key)) return;
  const parts = [];
  const mod = IS_MAC ? event.metaKey : event.ctrlKey;
  if (mod) parts.push("mod");
  if (IS_MAC && event.ctrlKey) parts.push("ctrl");
  if (!IS_MAC && event.metaKey) parts.push("meta");
  if (event.altKey) parts.push("alt");
  if (event.shiftKey) parts.push("shift");
  const key = normalizeKey(event.key);
  if (!key) return;
  parts.push(key);
  return parts.join("+");
}
function signatures(config) {
  if (!config) return [];
  const sigs = [];
  for (const kb of parseKeybind(config)) {
    const parts = [];
    if (kb.ctrl) parts.push("ctrl");
    if (kb.alt) parts.push("alt");
    if (kb.shift) parts.push("shift");
    if (kb.meta) parts.push("meta");
    if (kb.key) parts.push(kb.key);
    if (parts.length === 0) continue;
    sigs.push(parts.join("+"));
  }
  return sigs;
}
function keybinds(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return value;
}
function listFor(command, map, palette) {
  const out = /* @__PURE__ */ new Map();
  out.set(PALETTE_ID, {
    title: palette,
    group: "General"
  });
  for (const opt of command.catalog) {
    if (opt.id.startsWith("suggested.")) continue;
    if (opt.hidden) continue;
    out.set(opt.id, {
      title: opt.title,
      group: groupFor(opt.id)
    });
  }
  for (const opt of command.options) {
    if (opt.id.startsWith("suggested.")) continue;
    if (opt.hidden) continue;
    out.set(opt.id, {
      title: opt.title,
      group: groupFor(opt.id)
    });
  }
  for (const [id, value] of Object.entries(map)) {
    if (typeof value !== "string") continue;
    if (out.has(id)) continue;
    out.set(id, {
      title: id,
      group: groupFor(id)
    });
  }
  return out;
}
function groupedFor(list) {
  const out = /* @__PURE__ */ new Map();
  for (const group of GROUPS) out.set(group, []);
  for (const [id, item] of list) {
    const ids = out.get(item.group);
    if (!ids) continue;
    ids.push(id);
  }
  for (const group of GROUPS) {
    const ids = out.get(group);
    if (!ids) continue;
    ids.sort((a, b) => (list.get(a)?.title ?? "").localeCompare(list.get(b)?.title ?? ""));
  }
  return out;
}
function filteredFor(query, list, grouped, keybind) {
  const value = query.toLowerCase().trim();
  if (!value) return grouped;
  const out = /* @__PURE__ */ new Map();
  for (const group of GROUPS) out.set(group, []);
  const items = Array.from(list.entries()).map(([id, meta]) => ({
    id,
    title: meta.title,
    group: meta.group,
    keybind: keybind(id)
  }));
  const results = fuzzysort.go(value, items, {
    keys: ["title", "keybind"],
    threshold: -1e4
  });
  for (const result of results) {
    const ids = out.get(result.obj.group);
    if (!ids) continue;
    ids.push(result.obj.id);
  }
  return out;
}
function useKeyCapture(input) {
  onMount(() => {
    const handle = (event) => {
      const id = input.active();
      if (!id) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (event.key === "Escape") {
        input.stop();
        return;
      }
      const clear = (event.key === "Backspace" || event.key === "Delete") && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
      if (clear) {
        input.set(id, "none");
        input.stop();
        return;
      }
      const next = recordKeybind(event);
      if (!next) return;
      const conflicts = /* @__PURE__ */ new Map();
      for (const sig of signatures(next)) {
        for (const item of input.used().get(sig) ?? []) {
          if (item.id === id) continue;
          conflicts.set(item.id, item.title);
        }
      }
      if (conflicts.size > 0) {
        showToast({
          title: input.language.t("settings.shortcuts.conflict.title"),
          description: input.language.t("settings.shortcuts.conflict.description", {
            keybind: formatKeybind(next, input.language.t),
            titles: [...conflicts.values()].join(", ")
          })
        });
        return;
      }
      input.set(id, next);
      input.stop();
    };
    makeEventListener(document, "keydown", handle, {
      capture: true
    });
  });
}
const SettingsKeybinds = () => {
  const command = useCommand();
  const language = useLanguage();
  const settings = useSettings();
  const [store, setStore] = createStore({
    active: null,
    filter: ""
  });
  const stop = () => {
    if (!store.active) return;
    setStore("active", null);
    command.keybinds(true);
  };
  const start = (id) => {
    if (store.active === id) {
      stop();
      return;
    }
    if (store.active) stop();
    setStore("active", id);
    command.keybinds(false);
  };
  const map = createMemo(() => keybinds(settings.current.keybinds));
  const hasOverrides = createMemo(() => Object.values(map()).some((x) => typeof x === "string"));
  const resetAll = () => {
    stop();
    settings.keybinds.resetAll();
    showToast({
      title: language.t("settings.shortcuts.reset.toast.title"),
      description: language.t("settings.shortcuts.reset.toast.description")
    });
  };
  const list = createMemo(() => {
    language.locale();
    return listFor(command, map(), language.t("command.palette"));
  });
  const title = (id) => list().get(id)?.title ?? "";
  const grouped = createMemo(() => groupedFor(list()));
  const filtered = createMemo(() => {
    return filteredFor(store.filter, list(), grouped(), (id) => command.keybind(id) || "");
  });
  const hasResults = createMemo(() => {
    for (const group of GROUPS) {
      const ids = filtered().get(group) ?? [];
      if (ids.length > 0) return true;
    }
    return false;
  });
  const used = createMemo(() => {
    const map2 = /* @__PURE__ */ new Map();
    const add = (key, value) => {
      const list2 = map2.get(key);
      if (!list2) {
        map2.set(key, [value]);
        return;
      }
      list2.push(value);
    };
    const palette = settings.keybinds.get(PALETTE_ID) ?? DEFAULT_PALETTE_KEYBIND;
    for (const sig of signatures(palette)) {
      add(sig, {
        id: PALETTE_ID,
        title: title(PALETTE_ID)
      });
    }
    const valueFor = (id) => {
      const custom = settings.keybinds.get(id);
      if (typeof custom === "string") return custom;
      const live = command.options.find((x) => x.id === id);
      if (live?.keybind) return live.keybind;
      const meta = command.catalog.find((x) => x.id === id);
      return meta?.keybind;
    };
    for (const id of list().keys()) {
      if (id === PALETTE_ID) continue;
      for (const sig of signatures(valueFor(id))) {
        add(sig, {
          id,
          title: title(id)
        });
      }
    }
    return map2;
  });
  const setKeybind = (id, keybind) => settings.keybinds.set(id, keybind);
  useKeyCapture({
    active: () => store.active,
    stop,
    set: setKeybind,
    used,
    language
  });
  onCleanup(() => {
    if (store.active) command.keybinds(true);
  });
  return (() => {
    var _el$ = _tmpl$3$2(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$4.nextSibling, _el$7 = _el$2.nextSibling;
    insert(_el$5, () => language.t("settings.shortcuts.title"));
    insert(_el$4, createComponent(Button, {
      size: "small",
      variant: "secondary",
      onClick: resetAll,
      get disabled() {
        return !hasOverrides();
      },
      get children() {
        return language.t("settings.shortcuts.reset.button");
      }
    }), null);
    insert(_el$6, createComponent(Icon, {
      name: "magnifying-glass",
      "class": "text-icon-weak-base flex-shrink-0"
    }), null);
    insert(_el$6, createComponent(TextField, {
      variant: "ghost",
      type: "text",
      get value() {
        return store.filter;
      },
      onChange: (v) => setStore("filter", v),
      get placeholder() {
        return language.t("settings.shortcuts.search.placeholder");
      },
      spellcheck: false,
      autocorrect: "off",
      autocomplete: "off",
      autocapitalize: "off",
      "class": "flex-1"
    }), null);
    insert(_el$6, createComponent(Show, {
      get when() {
        return store.filter;
      },
      get children() {
        return createComponent(IconButton, {
          icon: "circle-x",
          variant: "ghost",
          onClick: () => setStore("filter", "")
        });
      }
    }), null);
    insert(_el$7, createComponent(For, {
      each: GROUPS,
      children: (group) => createComponent(Show, {
        get when() {
          return (filtered().get(group) ?? []).length > 0;
        },
        get children() {
          var _el$12 = _tmpl$4$2(), _el$13 = _el$12.firstChild;
          insert(_el$13, () => language.t(groupKey[group]));
          insert(_el$12, createComponent(SettingsList, {
            get children() {
              return createComponent(For, {
                get each() {
                  return filtered().get(group) ?? [];
                },
                children: (id) => (() => {
                  var _el$14 = _tmpl$5$2(), _el$15 = _el$14.firstChild, _el$16 = _el$15.nextSibling;
                  insert(_el$15, () => title(id));
                  _el$16.$$click = () => start(id);
                  setAttribute(_el$16, "data-keybind-id", id);
                  insert(_el$16, createComponent(Show, {
                    get when() {
                      return store.active === id;
                    },
                    get fallback() {
                      return command.keybind(id) || language.t("settings.shortcuts.unassigned");
                    },
                    get children() {
                      return language.t("settings.shortcuts.pressKeys");
                    }
                  }));
                  createRenderEffect((_$p) => classList(_el$16, {
                    "h-8 px-3 rounded-md text-12-regular": true,
                    "bg-surface-base text-text-subtle hover:bg-surface-raised-base-hover active:bg-surface-raised-base-active": store.active !== id,
                    "border border-border-weak-base bg-surface-inset-base text-text-weak": store.active === id
                  }, _$p));
                  return _el$14;
                })()
              });
            }
          }), null);
          return _el$12;
        }
      })
    }), null);
    insert(_el$7, createComponent(Show, {
      get when() {
        return memo(() => !!store.filter)() && !hasResults();
      },
      get children() {
        var _el$8 = _tmpl$2$2(), _el$9 = _el$8.firstChild;
        insert(_el$9, () => language.t("settings.shortcuts.search.empty"));
        insert(_el$8, createComponent(Show, {
          get when() {
            return store.filter;
          },
          get children() {
            var _el$0 = _tmpl$$3(), _el$1 = _el$0.firstChild, _el$11 = _el$1.nextSibling;
            _el$11.nextSibling;
            insert(_el$0, () => store.filter, _el$11);
            return _el$0;
          }
        }), null);
        return _el$8;
      }
    }), null);
    return _el$;
  })();
};
delegateEvents(["click"]);
var _tmpl$$2 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-4 min-h-16 border-b border-border-weak-base last:border-none flex-wrap py-3"data-component=custom-provider-section><div class="flex flex-col min-w-0"><div class="flex flex-wrap items-center gap-x-3 gap-y-1"><span class="text-14-medium text-text-strong"></span></div><span class="text-12-regular text-text-weak pl-8">`), _tmpl$2$1 = /* @__PURE__ */ template(`<div class="flex flex-col h-full overflow-y-auto no-scrollbar px-4 pb-10 sm:px-10 sm:pb-10"><div class="sticky top-0 z-10 bg-[linear-gradient(to_bottom,var(--surface-stronger-non-alpha)_calc(100%_-_24px),transparent)]"><div class="flex flex-col gap-1 pt-6 pb-8 max-w-[720px]"><h2 class="text-16-medium text-text-strong"></h2></div></div><div class="flex flex-col gap-8 max-w-[720px]"><div class="flex flex-col gap-1"data-component=connected-providers-section><h3 class="text-14-medium text-text-strong pb-2"></h3></div><div class="flex flex-col gap-1"><h3 class="text-14-medium text-text-strong pb-2">`), _tmpl$3$1 = /* @__PURE__ */ template(`<div class="py-4 text-14-regular text-text-weak">`), _tmpl$4$1 = /* @__PURE__ */ template(`<div class="group flex flex-wrap items-center justify-between gap-4 min-h-16 py-3 border-b border-border-weak-base last:border-none"><div class="flex items-center gap-3 min-w-0"><span class="text-14-medium text-text-strong truncate">`), _tmpl$5$1 = /* @__PURE__ */ template(`<span class="text-14-regular text-text-base opacity-0 group-hover:opacity-100 transition-opacity duration-200 pr-3 cursor-default">`), _tmpl$6 = /* @__PURE__ */ template(`<div class="flex flex-wrap items-center justify-between gap-4 min-h-16 py-3 border-b border-border-weak-base last:border-none"><div class="flex flex-col min-w-0"><div class="flex items-center gap-x-3"><span class="text-14-medium text-text-strong">`), _tmpl$7 = /* @__PURE__ */ template(`<span class="text-12-regular text-text-weak pl-8">`);
const PROVIDER_NOTES = [{
  match: (id) => id === "opencode",
  key: "dialog.provider.opencode.note"
}, {
  match: (id) => id === "opencode-go",
  key: "dialog.provider.opencodeGo.tagline"
}, {
  match: (id) => id === "anthropic",
  key: "dialog.provider.anthropic.note"
}, {
  match: (id) => id.startsWith("github-copilot"),
  key: "dialog.provider.copilot.note"
}, {
  match: (id) => id === "openai",
  key: "dialog.provider.openai.note"
}, {
  match: (id) => id === "google",
  key: "dialog.provider.google.note"
}, {
  match: (id) => id === "openrouter",
  key: "dialog.provider.openrouter.note"
}, {
  match: (id) => id === "vercel",
  key: "dialog.provider.vercel.note"
}];
const SettingsProviders = () => {
  const dialog = useDialog();
  const language = useLanguage();
  const globalSDK = useGlobalSDK();
  const globalSync = useGlobalSync();
  const providers = useProviders();
  const connected = createMemo(() => {
    return providers.connected().filter((p) => p.id !== "opencode" || Object.values(p.models).find((m) => m.cost?.input));
  });
  const popular = createMemo(() => {
    const connectedIDs = new Set(connected().map((p) => p.id));
    const items = providers.popular().filter((p) => !connectedIDs.has(p.id)).slice();
    items.sort((a, b) => popularProviders.indexOf(a.id) - popularProviders.indexOf(b.id));
    return items;
  });
  const source = (item) => {
    if (!("source" in item)) return;
    const value = item.source;
    if (value === "env" || value === "api" || value === "config" || value === "custom") return value;
    return;
  };
  const type = (item) => {
    const current = source(item);
    if (current === "env") return language.t("settings.providers.tag.environment");
    if (current === "api") return language.t("provider.connect.method.apiKey");
    if (current === "config") {
      if (isConfigCustom(item.id)) return language.t("settings.providers.tag.custom");
      return language.t("settings.providers.tag.config");
    }
    if (current === "custom") return language.t("settings.providers.tag.custom");
    return language.t("settings.providers.tag.other");
  };
  const canDisconnect = (item) => source(item) !== "env";
  const note = (id) => PROVIDER_NOTES.find((item) => item.match(id))?.key;
  const isConfigCustom = (providerID) => {
    const provider = globalSync.data.config.provider?.[providerID];
    if (!provider) return false;
    if (provider.npm !== "@ai-sdk/openai-compatible") return false;
    if (!provider.models || Object.keys(provider.models).length === 0) return false;
    return true;
  };
  const disableProvider = async (providerID, name) => {
    const before = globalSync.data.config.disabled_providers ?? [];
    const next = before.includes(providerID) ? before : [...before, providerID];
    globalSync.set("config", "disabled_providers", next);
    await globalSync.updateConfig({
      disabled_providers: next
    }).then(() => {
      showToast({
        variant: "success",
        icon: "circle-check",
        title: language.t("provider.disconnect.toast.disconnected.title", {
          provider: name
        }),
        description: language.t("provider.disconnect.toast.disconnected.description", {
          provider: name
        })
      });
    }).catch((err) => {
      globalSync.set("config", "disabled_providers", before);
      const message = err instanceof Error ? err.message : String(err);
      showToast({
        title: language.t("common.requestFailed"),
        description: message
      });
    });
  };
  const disconnect = async (providerID, name) => {
    if (isConfigCustom(providerID)) {
      await globalSDK.client.auth.remove({
        providerID
      }).catch(() => void 0);
      await disableProvider(providerID, name);
      return;
    }
    await globalSDK.client.auth.remove({
      providerID
    }).then(async () => {
      await globalSDK.client.global.dispose();
      showToast({
        variant: "success",
        icon: "circle-check",
        title: language.t("provider.disconnect.toast.disconnected.title", {
          provider: name
        }),
        description: language.t("provider.disconnect.toast.disconnected.description", {
          provider: name
        })
      });
    }).catch((err) => {
      const message = err instanceof Error ? err.message : String(err);
      showToast({
        title: language.t("common.requestFailed"),
        description: message
      });
    });
  };
  return (() => {
    var _el$ = _tmpl$2$1(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$2.nextSibling, _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$8 = _el$6.nextSibling, _el$9 = _el$8.firstChild;
    insert(_el$4, () => language.t("settings.providers.title"));
    insert(_el$7, () => language.t("settings.providers.section.connected"));
    insert(_el$6, createComponent(SettingsList, {
      get children() {
        return createComponent(Show, {
          get when() {
            return connected().length > 0;
          },
          get fallback() {
            return (() => {
              var _el$13 = _tmpl$3$1();
              insert(_el$13, () => language.t("settings.providers.connected.empty"));
              return _el$13;
            })();
          },
          get children() {
            return createComponent(For, {
              get each() {
                return connected();
              },
              children: (item) => (() => {
                var _el$14 = _tmpl$4$1(), _el$15 = _el$14.firstChild, _el$16 = _el$15.firstChild;
                insert(_el$15, createComponent(ProviderIcon, {
                  get id() {
                    return item.id;
                  },
                  "class": "size-5 shrink-0 icon-strong-base"
                }), _el$16);
                insert(_el$16, () => item.name);
                insert(_el$15, createComponent(Tag, {
                  get children() {
                    return type(item);
                  }
                }), null);
                insert(_el$14, createComponent(Show, {
                  get when() {
                    return canDisconnect(item);
                  },
                  get fallback() {
                    return (() => {
                      var _el$17 = _tmpl$5$1();
                      insert(_el$17, () => language.t("settings.providers.connected.environmentDescription"));
                      return _el$17;
                    })();
                  },
                  get children() {
                    return createComponent(Button, {
                      size: "large",
                      variant: "ghost",
                      onClick: () => void disconnect(item.id, item.name),
                      get children() {
                        return language.t("common.disconnect");
                      }
                    });
                  }
                }), null);
                return _el$14;
              })()
            });
          }
        });
      }
    }), null);
    insert(_el$9, () => language.t("settings.providers.section.popular"));
    insert(_el$8, createComponent(SettingsList, {
      get children() {
        return [createComponent(For, {
          get each() {
            return popular();
          },
          children: (item) => (() => {
            var _el$18 = _tmpl$6(), _el$19 = _el$18.firstChild, _el$20 = _el$19.firstChild, _el$21 = _el$20.firstChild;
            insert(_el$20, createComponent(ProviderIcon, {
              get id() {
                return item.id;
              },
              "class": "size-5 shrink-0 icon-strong-base"
            }), _el$21);
            insert(_el$21, () => item.name);
            insert(_el$20, createComponent(Show, {
              get when() {
                return item.id === "opencode";
              },
              get children() {
                return createComponent(Tag, {
                  get children() {
                    return language.t("dialog.provider.tag.recommended");
                  }
                });
              }
            }), null);
            insert(_el$20, createComponent(Show, {
              get when() {
                return item.id === "opencode-go";
              },
              get children() {
                return createComponent(Tag, {
                  get children() {
                    return language.t("dialog.provider.tag.recommended");
                  }
                });
              }
            }), null);
            insert(_el$19, createComponent(Show, {
              get when() {
                return note(item.id);
              },
              children: (key) => (() => {
                var _el$22 = _tmpl$7();
                insert(_el$22, () => language.t(key()));
                return _el$22;
              })()
            }), null);
            insert(_el$18, createComponent(Button, {
              size: "large",
              variant: "secondary",
              icon: "plus-small",
              onClick: () => {
                dialog.show(() => createComponent(DialogConnectProvider, {
                  get provider() {
                    return item.id;
                  }
                }));
              },
              get children() {
                return language.t("common.connect");
              }
            }), null);
            return _el$18;
          })()
        }), (() => {
          var _el$0 = _tmpl$$2(), _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$11 = _el$10.firstChild, _el$12 = _el$10.nextSibling;
          insert(_el$10, createComponent(ProviderIcon, {
            id: "synthetic",
            "class": "size-5 shrink-0 icon-strong-base"
          }), _el$11);
          insert(_el$11, () => language.t("provider.custom.title"));
          insert(_el$10, createComponent(Tag, {
            get children() {
              return language.t("settings.providers.tag.custom");
            }
          }), null);
          insert(_el$12, () => language.t("settings.providers.custom.description"));
          insert(_el$0, createComponent(Button, {
            size: "large",
            variant: "secondary",
            icon: "plus-small",
            onClick: () => {
              dialog.show(() => createComponent(DialogCustomProvider, {
                back: "close"
              }));
            },
            get children() {
              return language.t("common.connect");
            }
          }), null);
          return _el$0;
        })()];
      }
    }), null);
    insert(_el$8, createComponent(Button, {
      variant: "ghost",
      "class": "px-0 py-0 mt-5 text-14-medium text-text-interactive-base text-left justify-start hover:bg-transparent active:bg-transparent",
      onClick: () => {
        dialog.show(() => createComponent(DialogSelectProvider, {}));
      },
      get children() {
        return language.t("dialog.provider.viewAll");
      }
    }), null);
    return _el$;
  })();
};
var _tmpl$$1 = /* @__PURE__ */ template(`<div class="flex flex-col items-center justify-center py-12 text-center"><span class="text-14-regular text-text-weak">`), _tmpl$2 = /* @__PURE__ */ template(`<span class="text-14-regular text-text-strong mt-1">&quot;<!>&quot;`), _tmpl$3 = /* @__PURE__ */ template(`<div class="flex flex-col h-full overflow-y-auto no-scrollbar px-4 pb-10 sm:px-10 sm:pb-10"><div class="sticky top-0 z-10 bg-[linear-gradient(to_bottom,var(--surface-stronger-non-alpha)_calc(100%_-_24px),transparent)]"><div class="flex flex-col gap-4 pt-6 pb-6 max-w-[720px]"><h2 class="text-16-medium text-text-strong"></h2><div class="flex items-center gap-2 px-3 h-9 rounded-lg bg-surface-base"></div></div></div><div class="flex flex-col gap-8 max-w-[720px]">`), _tmpl$4 = /* @__PURE__ */ template(`<div class="flex flex-col gap-1"><div class="flex items-center gap-2 pb-2"><span class="text-14-medium text-text-strong">`), _tmpl$5 = /* @__PURE__ */ template(`<div class="flex flex-wrap items-center justify-between gap-4 py-3 border-b border-border-weak-base last:border-none"><div class=min-w-0><span class="text-14-regular text-text-strong truncate block"></span></div><div class=flex-shrink-0>`);
const ListLoadingState = (props) => {
  return (() => {
    var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild;
    insert(_el$2, () => props.label);
    return _el$;
  })();
};
const ListEmptyState = (props) => {
  return (() => {
    var _el$3 = _tmpl$$1(), _el$4 = _el$3.firstChild;
    insert(_el$4, () => props.message);
    insert(_el$3, createComponent(Show, {
      get when() {
        return props.filter;
      },
      get children() {
        var _el$5 = _tmpl$2(), _el$6 = _el$5.firstChild, _el$8 = _el$6.nextSibling;
        _el$8.nextSibling;
        insert(_el$5, () => props.filter, _el$8);
        return _el$5;
      }
    }), null);
    return _el$3;
  })();
};
const SettingsModels = () => {
  const language = useLanguage();
  const models = useModels();
  const list = useFilteredList({
    items: (_filter) => models.list(),
    key: (x) => `${x.provider.id}:${x.id}`,
    filterKeys: ["provider.name", "name", "id"],
    sortBy: (a, b) => a.name.localeCompare(b.name),
    groupBy: (x) => x.provider.id,
    sortGroupsBy: (a, b) => {
      const aIndex = popularProviders.indexOf(a.category);
      const bIndex = popularProviders.indexOf(b.category);
      const aPopular = aIndex >= 0;
      const bPopular = bIndex >= 0;
      if (aPopular && !bPopular) return -1;
      if (!aPopular && bPopular) return 1;
      if (aPopular && bPopular) return aIndex - bIndex;
      const aName = a.items[0].provider.name;
      const bName = b.items[0].provider.name;
      return aName.localeCompare(bName);
    }
  });
  return (() => {
    var _el$9 = _tmpl$3(), _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$11 = _el$10.nextSibling, _el$12 = _el$0.nextSibling;
    insert(_el$10, () => language.t("settings.models.title"));
    insert(_el$11, createComponent(Icon, {
      name: "magnifying-glass",
      "class": "text-icon-weak-base flex-shrink-0"
    }), null);
    insert(_el$11, createComponent(TextField, {
      variant: "ghost",
      type: "text",
      get value() {
        return list.filter();
      },
      get onChange() {
        return list.onInput;
      },
      get placeholder() {
        return language.t("dialog.model.search.placeholder");
      },
      spellcheck: false,
      autocorrect: "off",
      autocomplete: "off",
      autocapitalize: "off",
      "class": "flex-1"
    }), null);
    insert(_el$11, createComponent(Show, {
      get when() {
        return list.filter();
      },
      get children() {
        return createComponent(IconButton, {
          icon: "circle-x",
          variant: "ghost",
          get onClick() {
            return list.clear;
          }
        });
      }
    }), null);
    insert(_el$12, createComponent(Show, {
      get when() {
        return !list.grouped.loading;
      },
      get fallback() {
        return createComponent(ListLoadingState, {
          get label() {
            return `${language.t("common.loading")}${language.t("common.loading.ellipsis")}`;
          }
        });
      },
      get children() {
        return createComponent(Show, {
          get when() {
            return list.flat().length > 0;
          },
          get fallback() {
            return createComponent(ListEmptyState, {
              get message() {
                return language.t("dialog.model.empty");
              },
              get filter() {
                return list.filter();
              }
            });
          },
          get children() {
            return createComponent(For, {
              get each() {
                return list.grouped.latest;
              },
              children: (group) => (() => {
                var _el$13 = _tmpl$4(), _el$14 = _el$13.firstChild, _el$15 = _el$14.firstChild;
                insert(_el$14, createComponent(ProviderIcon, {
                  get id() {
                    return group.category;
                  },
                  "class": "size-5 shrink-0 icon-strong-base"
                }), _el$15);
                insert(_el$15, () => group.items[0].provider.name);
                insert(_el$13, createComponent(SettingsList, {
                  get children() {
                    return createComponent(For, {
                      get each() {
                        return group.items;
                      },
                      children: (item) => {
                        const key = {
                          providerID: item.provider.id,
                          modelID: item.id
                        };
                        return (() => {
                          var _el$16 = _tmpl$5(), _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, _el$19 = _el$17.nextSibling;
                          insert(_el$18, () => item.name);
                          insert(_el$19, createComponent(Switch, {
                            get checked() {
                              return models.visible(key);
                            },
                            onChange: (checked) => {
                              models.setVisibility(key, checked);
                            },
                            hideLabel: true,
                            get children() {
                              return item.name;
                            }
                          }));
                          return _el$16;
                        })();
                      }
                    });
                  }
                }), null);
                return _el$13;
              })()
            });
          }
        });
      }
    }));
    return _el$9;
  })();
};
var _tmpl$ = /* @__PURE__ */ template(`<div class="flex flex-col justify-between h-full w-full"><div class="flex flex-col gap-3 w-full pt-3"><div class="flex flex-col gap-3"><div class="flex flex-col gap-1.5"><div class="flex flex-col gap-1.5 w-full"></div></div><div class="flex flex-col gap-1.5"><div class="flex flex-col gap-1.5 w-full"></div></div></div></div><div class="flex flex-col gap-1 pl-1 py-1 text-12-medium text-text-weak"><span></span><span class=text-11-regular>v`);
const DialogSettings = () => {
  const language = useLanguage();
  const platform = usePlatform();
  return createComponent(Dialog, {
    size: "x-large",
    transition: true,
    get children() {
      return createComponent(Tabs, {
        orientation: "vertical",
        variant: "settings",
        defaultValue: "general",
        "class": "h-full settings-dialog",
        get children() {
          return [createComponent(Tabs.List, {
            get children() {
              var _el$ = _tmpl$(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$4.nextSibling, _el$7 = _el$6.firstChild, _el$8 = _el$2.nextSibling, _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling;
              _el$0.firstChild;
              insert(_el$4, createComponent(Tabs.SectionTitle, {
                get children() {
                  return language.t("settings.section.desktop");
                }
              }), _el$5);
              insert(_el$5, createComponent(Tabs.Trigger, {
                value: "general",
                get children() {
                  return [createComponent(Icon, {
                    name: "sliders"
                  }), memo(() => language.t("settings.tab.general"))];
                }
              }), null);
              insert(_el$5, createComponent(Tabs.Trigger, {
                value: "shortcuts",
                get children() {
                  return [createComponent(Icon, {
                    name: "keyboard"
                  }), memo(() => language.t("settings.tab.shortcuts"))];
                }
              }), null);
              insert(_el$6, createComponent(Tabs.SectionTitle, {
                get children() {
                  return language.t("settings.section.server");
                }
              }), _el$7);
              insert(_el$7, createComponent(Tabs.Trigger, {
                value: "providers",
                get children() {
                  return [createComponent(Icon, {
                    name: "providers"
                  }), memo(() => language.t("settings.providers.title"))];
                }
              }), null);
              insert(_el$7, createComponent(Tabs.Trigger, {
                value: "models",
                get children() {
                  return [createComponent(Icon, {
                    name: "models"
                  }), memo(() => language.t("settings.models.title"))];
                }
              }), null);
              insert(_el$9, () => language.t("app.name.desktop"));
              insert(_el$0, () => platform.version, null);
              return _el$;
            }
          }), createComponent(Tabs.Content, {
            value: "general",
            "class": "no-scrollbar",
            get children() {
              return createComponent(SettingsGeneral, {});
            }
          }), createComponent(Tabs.Content, {
            value: "shortcuts",
            "class": "no-scrollbar",
            get children() {
              return createComponent(SettingsKeybinds, {});
            }
          }), createComponent(Tabs.Content, {
            value: "providers",
            "class": "no-scrollbar",
            get children() {
              return createComponent(SettingsProviders, {});
            }
          }), createComponent(Tabs.Content, {
            value: "models",
            "class": "no-scrollbar",
            get children() {
              return createComponent(SettingsModels, {});
            }
          })];
        }
      });
    }
  });
};
export {
  DialogSettings
};
//# sourceMappingURL=dialog-settings-D6uAx38v.js.map
