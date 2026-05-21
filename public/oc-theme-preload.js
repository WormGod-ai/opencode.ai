;(function () {
  var key = "opencode-theme-id"
  var themeId = localStorage.getItem(key) || "oc-2"

  if (themeId === "oc-1") {
    themeId = "oc-2"
    localStorage.setItem(key, themeId)
    localStorage.removeItem("opencode-theme-css-light")
    localStorage.removeItem("opencode-theme-css-dark")
  }

  var scheme = localStorage.getItem("opencode-color-scheme") || "system"
  var isDark = scheme === "dark" || (scheme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)
  var mode = isDark ? "dark" : "light"

  document.documentElement.dataset.theme = themeId
  document.documentElement.dataset.colorScheme = mode

  var metas = document.querySelectorAll("meta[name='theme-color']")
  if (metas.length > 0) metas[0].setAttribute("content", isDark ? "#131010" : "#F8F7F7")

  if (themeId === "oc-2") {
    injectApi()
    return
  }

  var css = localStorage.getItem("opencode-theme-css-" + mode)
  if (css) {
    var style = document.createElement("style")
    style.id = "oc-theme-preload"
    style.textContent =
      ":root{color-scheme:" +
      mode +
      ";--text-mix-blend-mode:" +
      (isDark ? "plus-lighter" : "multiply") +
      ";" +
      css +
      "}"
    document.head.appendChild(style)
  }

  injectApi()
})()

function injectApi() {
  function storagePrefix(name, key) { return "oc:" + name + ":" + key }

  window.api = {
    killSidecar: function () { return Promise.resolve() },
    installCli: function () { return Promise.resolve() },
    awaitInitialization: function (onStep) {
      var serverUrl = localStorage.getItem("oc:serverUrl") || "http://localhost:4096"
      return Promise.resolve({ url: serverUrl, username: "opencode", password: "" })
    },
    getWindowConfig: function () {
      return Promise.resolve({ updaterEnabled: false })
    },
    consumeInitialDeepLinks: function () { return Promise.resolve([]) },
    getDefaultServerUrl: function () {
      return Promise.resolve(localStorage.getItem("oc:defaultServerUrl") || null)
    },
    setDefaultServerUrl: function (url) {
      localStorage.setItem("oc:defaultServerUrl", url)
      return Promise.resolve()
    },
    getWslConfig: function () { return Promise.resolve({ enabled: false }) },
    setWslConfig: function (config) { return Promise.resolve() },
    getDisplayBackend: function () {
      return Promise.resolve(localStorage.getItem("oc:displayBackend") || null)
    },
    setDisplayBackend: function (backend) {
      if (backend) localStorage.setItem("oc:displayBackend", backend)
      else localStorage.removeItem("oc:displayBackend")
      return Promise.resolve()
    },
    parseMarkdownCommand: function (markdown) {
      try {
        var codeBlocks = markdown.match(/```[\s\S]*?```/g) || []
        var commands = codeBlocks.map(function(b) {
          var lines = b.replace(/```\w*\n?/, "").replace(/\n?```/, "").trim().split("\n")
          return { type: "code", language: (b.match(/```(\w*)/) || [,""])[1], content: lines.join("\n") }
        })
        return Promise.resolve(commands.length > 0 ? { type: "code", content: commands[0].content } : { type: "text", content: markdown })
      } catch(e) { return Promise.resolve({ type: "text", content: markdown }) }
    },
    checkAppExists: function () { return Promise.resolve(false) },
    wslPath: function (path, mode) { return Promise.resolve(path) },
    resolveAppPath: function () { return Promise.resolve(null) },
    storeGet: function (name, k) {
      var raw = localStorage.getItem(storagePrefix(name, k))
      try { return Promise.resolve(raw ? JSON.parse(raw) : null) }
      catch(e) { return Promise.resolve(raw) }
    },
    storeSet: function (name, k, value) {
      localStorage.setItem(storagePrefix(name, k), JSON.stringify(value))
      return Promise.resolve()
    },
    storeDelete: function (name, k) {
      localStorage.removeItem(storagePrefix(name, k))
      return Promise.resolve()
    },
    storeClear: function (name) {
      var prefix = "oc:" + name + ":"
      var toRemove = []
      for (var i = 0; i < localStorage.length; i++) {
        var itemKey = localStorage.key(i)
        if (itemKey && itemKey.indexOf(prefix) === 0) toRemove.push(itemKey)
      }
      toRemove.forEach(function(k) { localStorage.removeItem(k) })
      return Promise.resolve()
    },
    storeKeys: function (name) {
      var prefix = "oc:" + name + ":"
      var keys = []
      for (var i = 0; i < localStorage.length; i++) {
        var itemKey = localStorage.key(i)
        if (itemKey && itemKey.indexOf(prefix) === 0) keys.push(itemKey.slice(prefix.length))
      }
      return Promise.resolve(keys)
    },
    storeLength: function (name) {
      var prefix = "oc:" + name + ":"
      var count = 0
      for (var i = 0; i < localStorage.length; i++) {
        var itemKey = localStorage.key(i)
        if (itemKey && itemKey.indexOf(prefix) === 0) count++
      }
      return Promise.resolve(count)
    },
    getWindowCount: function () { return Promise.resolve(1) },
    onSqliteMigrationProgress: function (cb) { return function() {} },
    onMenuCommand: function (cb) { return function() {} },
    onDeepLink: function (cb) { return function() {} },
    openDirectoryPicker: function (opts) {
      if (typeof window.showDirectoryPicker === "function") {
        return window.showDirectoryPicker().then(function(dir) { return dir.name }).catch(function() { return null })
      }
      return new Promise(function(resolve) {
        var input = document.createElement("input")
        input.type = "file"
        input.webkitdirectory = true
        if (opts.multiple) input.multiple = true
        input.onchange = function() {
          if (input.files && input.files.length > 0) {
            var path = input.files[0].webkitRelativePath || input.files[0].name
            resolve(path.split("/")[0] || path)
          } else { resolve(null) }
        }
        input.click()
      })
    },
    openFilePicker: function (opts) {
      return new Promise(function(resolve) {
        var input = document.createElement("input")
        input.type = "file"
        if (opts.multiple) input.multiple = true
        if (opts.accept) input.accept = opts.accept
        input.onchange = function() {
          if (input.files && input.files.length > 0) {
            var paths = []
            for (var j = 0; j < input.files.length; j++) {
              paths.push(input.files[j].webkitRelativePath || input.files[j].name)
            }
            resolve(opts.multiple ? paths : paths[0])
          } else { resolve(null) }
        }
        input.click()
      })
    },
    saveFilePicker: function (opts) {
      if (typeof window.showSaveFilePicker === "function") {
        return window.showSaveFilePicker({ suggestedName: opts.defaultPath }).then(function(h) {
          return h.name
        }).catch(function() { return null })
      }
      return Promise.resolve(null)
    },
    openLink: function (url) { window.open(url, "_blank") },
    openPath: function (path, app) {
      window.open(path, "_blank")
      return Promise.resolve()
    },
    readClipboardImage: function () {
      if (typeof navigator.clipboard !== "undefined" && typeof navigator.clipboard.read === "function") {
        return navigator.clipboard.read().then(function(items) {
          for (var i = 0; i < items.length; i++) {
            var item = items[i]
            for (var j = 0; j < item.types.length; j++) {
              if (item.types[j].indexOf("image") === 0) {
                return item.getType(item.types[j]).then(function(blob) {
                  return blob.arrayBuffer()
                })
              }
            }
          }
          return null
        }).catch(function() { return null })
      }
      return Promise.resolve(null)
    },
    showNotification: function (title, body) {
      if (typeof Notification !== "undefined" && Notification.permission === "granted") {
        new Notification(title, { body: body })
      }
    },
    getWindowFocused: function () { return Promise.resolve(document.hasFocus()) },
    setWindowFocus: function () { window.focus(); return Promise.resolve() },
    showWindow: function () { return Promise.resolve() },
    relaunch: function () { location.reload() },
    getZoomFactor: function () {
      return Promise.resolve(parseFloat(document.body.style.zoom) || 1)
    },
    setZoomFactor: function (factor) {
      document.body.style.zoom = factor
      document.body.style.transformOrigin = "0 0"
      return Promise.resolve()
    },
    setTitlebar: function () { return Promise.resolve() },
    runDesktopMenuAction: function (action) { return Promise.resolve() },
    loadingWindowComplete: function () {},
    runUpdater: function () { return Promise.resolve() },
    checkUpdate: function () { return Promise.resolve({ updateAvailable: false, info: null }) },
    installUpdate: function () { return Promise.resolve() },
    setBackgroundColor: function () { return Promise.resolve() }
  }
}
