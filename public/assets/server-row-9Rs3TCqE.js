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
      n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "d754be9c-0f68-47e1-a790-870f8519fd02", e._sentryDebugIdIdentifier = "sentry-dbid-d754be9c-0f68-47e1-a790-870f8519fd02");
    })();
  } catch (e) {
  }
}
;
import { e as createRenderEffect, ac as classList, m as createSignal, a as createMemo, d as createEffect, C as onMount, ag as children, c as createComponent, a8 as use, U as insert, S as Show, aw as className, K as memo, V as template } from "./styles-BZKTc4PG.js";
import { f as useLanguage, bA as serverName, T as Tooltip } from "./main-BQyR2HnL.js";
import { c as createResizeObserver } from "./index-CaF22xW6.js";
var _tmpl$ = /* @__PURE__ */ template(`<span class=text-text-invert-weak>v`), _tmpl$2 = /* @__PURE__ */ template(`<span class="flex items-center gap-2"><span>`), _tmpl$3 = /* @__PURE__ */ template(`<div><div class="flex flex-col items-start min-w-0 w-full"><div class="flex flex-row items-center gap-2 min-w-0 w-full"><span>`), _tmpl$4 = /* @__PURE__ */ template(`<span>v`), _tmpl$5 = /* @__PURE__ */ template(`<div class="flex flex-row gap-3"><span>`), _tmpl$6 = /* @__PURE__ */ template(`<span class=text-text-weak>`), _tmpl$7 = /* @__PURE__ */ template(`<span class=text-text-weaker>`), _tmpl$8 = /* @__PURE__ */ template(`<span class=text-text-weak>••••••••`), _tmpl$9 = /* @__PURE__ */ template(`<div>`);
function ServerRow(props) {
  const language = useLanguage();
  const [truncated, setTruncated] = createSignal(false);
  let nameRef;
  let versionRef;
  const name = createMemo(() => serverName(props.conn));
  const check = () => {
    const nameTruncated = nameRef ? nameRef.scrollWidth > nameRef.clientWidth : false;
    const versionTruncated = versionRef ? versionRef.scrollWidth > versionRef.clientWidth : false;
    setTruncated(nameTruncated || versionTruncated);
  };
  createEffect(() => {
    name();
    props.conn.http.url;
    props.status?.version;
    queueMicrotask(check);
  });
  onMount(() => {
    if (typeof ResizeObserver !== "function") return;
    createResizeObserver([nameRef, versionRef], check);
    check();
  });
  const tooltipValue = () => (() => {
    var _el$ = _tmpl$2(), _el$2 = _el$.firstChild;
    insert(_el$2, () => serverName(props.conn, true));
    insert(_el$, createComponent(Show, {
      get when() {
        return props.status?.version;
      },
      get children() {
        var _el$3 = _tmpl$();
        _el$3.firstChild;
        insert(_el$3, () => props.status?.version, null);
        return _el$3;
      }
    }), null);
    return _el$;
  })();
  const badge = children(() => props.badge);
  return createComponent(Tooltip, {
    "class": "flex-1 min-w-0",
    get value() {
      return tooltipValue();
    },
    contentStyle: {
      "max-width": "none",
      "white-space": "nowrap"
    },
    placement: "top-start",
    get inactive() {
      return memo(() => !!!truncated())() && !props.conn.displayName;
    },
    get children() {
      var _el$5 = _tmpl$3(), _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$8 = _el$7.firstChild;
      var _ref$ = nameRef;
      typeof _ref$ === "function" ? use(_ref$, _el$8) : nameRef = _el$8;
      insert(_el$8, name);
      insert(_el$7, createComponent(Show, {
        get when() {
          return badge();
        },
        get fallback() {
          return createComponent(Show, {
            get when() {
              return props.status?.version;
            },
            get children() {
              var _el$9 = _tmpl$4();
              _el$9.firstChild;
              var _ref$2 = versionRef;
              typeof _ref$2 === "function" ? use(_ref$2, _el$9) : versionRef = _el$9;
              insert(_el$9, () => props.status?.version, null);
              createRenderEffect(() => className(_el$9, `${props.versionClass ?? "text-text-weak text-14-regular truncate"} min-w-0`));
              return _el$9;
            }
          });
        },
        children: (badge2) => badge2()
      }), null);
      insert(_el$6, createComponent(Show, {
        get when() {
          return memo(() => !!(props.showCredentials && props.conn.type === "http"))() && props.conn;
        },
        children: (conn) => (() => {
          var _el$1 = _tmpl$5(), _el$10 = _el$1.firstChild;
          insert(_el$10, (() => {
            var _c$ = memo(() => !!conn().http.username);
            return () => _c$() ? (() => {
              var _el$11 = _tmpl$6();
              insert(_el$11, () => conn().http.username);
              return _el$11;
            })() : (() => {
              var _el$12 = _tmpl$7();
              insert(_el$12, () => language.t("server.row.noUsername"));
              return _el$12;
            })();
          })());
          insert(_el$1, (() => {
            var _c$2 = memo(() => !!conn().http.password);
            return () => _c$2() && _tmpl$8();
          })(), null);
          return _el$1;
        })()
      }), null);
      insert(_el$5, () => props.children, null);
      createRenderEffect((_p$) => {
        var _v$ = props.class, _v$2 = !!props.dimmed, _v$3 = `${props.nameClass ?? "truncate"} min-w-0`;
        _v$ !== _p$.e && className(_el$5, _p$.e = _v$);
        _v$2 !== _p$.t && _el$5.classList.toggle("opacity-50", _p$.t = _v$2);
        _v$3 !== _p$.a && className(_el$8, _p$.a = _v$3);
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      });
      return _el$5;
    }
  });
}
function ServerHealthIndicator(props) {
  return (() => {
    var _el$14 = _tmpl$9();
    createRenderEffect((_$p) => classList(_el$14, {
      "size-1.5 rounded-full shrink-0": true,
      "bg-icon-success-base": props.health?.healthy === true,
      "bg-icon-critical-base": props.health?.healthy === false,
      "bg-border-weak-base": props.health === void 0
    }, _$p));
    return _el$14;
  })();
}
export {
  ServerHealthIndicator as S,
  ServerRow as a
};
//# sourceMappingURL=server-row-9Rs3TCqE.js.map
