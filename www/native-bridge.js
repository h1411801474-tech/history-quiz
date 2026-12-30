(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/@capacitor/core/dist/index.js
  var createCapacitorPlatforms, initPlatforms, CapacitorPlatforms, addPlatform, setPlatform, ExceptionCode, CapacitorException, getPlatformId, createCapacitor, initCapacitorGlobal, Capacitor, registerPlugin, Plugins, WebPlugin, encode, decode, CapacitorCookiesPluginWeb, CapacitorCookies, readBlobAsBase64, normalizeHttpHeaders, buildUrlParams, buildRequestInit, CapacitorHttpPluginWeb, CapacitorHttp;
  var init_dist = __esm({
    "node_modules/@capacitor/core/dist/index.js"() {
      createCapacitorPlatforms = (win) => {
        const defaultPlatformMap = /* @__PURE__ */ new Map();
        defaultPlatformMap.set("web", { name: "web" });
        const capPlatforms = win.CapacitorPlatforms || {
          currentPlatform: { name: "web" },
          platforms: defaultPlatformMap
        };
        const addPlatform2 = (name, platform) => {
          capPlatforms.platforms.set(name, platform);
        };
        const setPlatform2 = (name) => {
          if (capPlatforms.platforms.has(name)) {
            capPlatforms.currentPlatform = capPlatforms.platforms.get(name);
          }
        };
        capPlatforms.addPlatform = addPlatform2;
        capPlatforms.setPlatform = setPlatform2;
        return capPlatforms;
      };
      initPlatforms = (win) => win.CapacitorPlatforms = createCapacitorPlatforms(win);
      CapacitorPlatforms = /* @__PURE__ */ initPlatforms(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
      addPlatform = CapacitorPlatforms.addPlatform;
      setPlatform = CapacitorPlatforms.setPlatform;
      (function(ExceptionCode2) {
        ExceptionCode2["Unimplemented"] = "UNIMPLEMENTED";
        ExceptionCode2["Unavailable"] = "UNAVAILABLE";
      })(ExceptionCode || (ExceptionCode = {}));
      CapacitorException = class extends Error {
        constructor(message, code, data) {
          super(message);
          this.message = message;
          this.code = code;
          this.data = data;
        }
      };
      getPlatformId = (win) => {
        var _a, _b;
        if (win === null || win === void 0 ? void 0 : win.androidBridge) {
          return "android";
        } else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) {
          return "ios";
        } else {
          return "web";
        }
      };
      createCapacitor = (win) => {
        var _a, _b, _c, _d, _e;
        const capCustomPlatform = win.CapacitorCustomPlatform || null;
        const cap = win.Capacitor || {};
        const Plugins2 = cap.Plugins = cap.Plugins || {};
        const capPlatforms = win.CapacitorPlatforms;
        const defaultGetPlatform = () => {
          return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
        };
        const getPlatform = ((_a = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _a === void 0 ? void 0 : _a.getPlatform) || defaultGetPlatform;
        const defaultIsNativePlatform = () => getPlatform() !== "web";
        const isNativePlatform = ((_b = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _b === void 0 ? void 0 : _b.isNativePlatform) || defaultIsNativePlatform;
        const defaultIsPluginAvailable = (pluginName) => {
          const plugin = registeredPlugins.get(pluginName);
          if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) {
            return true;
          }
          if (getPluginHeader(pluginName)) {
            return true;
          }
          return false;
        };
        const isPluginAvailable = ((_c = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _c === void 0 ? void 0 : _c.isPluginAvailable) || defaultIsPluginAvailable;
        const defaultGetPluginHeader = (pluginName) => {
          var _a2;
          return (_a2 = cap.PluginHeaders) === null || _a2 === void 0 ? void 0 : _a2.find((h) => h.name === pluginName);
        };
        const getPluginHeader = ((_d = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _d === void 0 ? void 0 : _d.getPluginHeader) || defaultGetPluginHeader;
        const handleError = (err) => win.console.error(err);
        const pluginMethodNoop = (_target, prop, pluginName) => {
          return Promise.reject(`${pluginName} does not have an implementation of "${prop}".`);
        };
        const registeredPlugins = /* @__PURE__ */ new Map();
        const defaultRegisterPlugin = (pluginName, jsImplementations = {}) => {
          const registeredPlugin = registeredPlugins.get(pluginName);
          if (registeredPlugin) {
            console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
            return registeredPlugin.proxy;
          }
          const platform = getPlatform();
          const pluginHeader = getPluginHeader(pluginName);
          let jsImplementation;
          const loadPluginImplementation = async () => {
            if (!jsImplementation && platform in jsImplementations) {
              jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
            } else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) {
              jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
            }
            return jsImplementation;
          };
          const createPluginMethod = (impl, prop) => {
            var _a2, _b2;
            if (pluginHeader) {
              const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
              if (methodHeader) {
                if (methodHeader.rtype === "promise") {
                  return (options) => cap.nativePromise(pluginName, prop.toString(), options);
                } else {
                  return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
                }
              } else if (impl) {
                return (_a2 = impl[prop]) === null || _a2 === void 0 ? void 0 : _a2.bind(impl);
              }
            } else if (impl) {
              return (_b2 = impl[prop]) === null || _b2 === void 0 ? void 0 : _b2.bind(impl);
            } else {
              throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
            }
          };
          const createPluginMethodWrapper = (prop) => {
            let remove;
            const wrapper = (...args) => {
              const p = loadPluginImplementation().then((impl) => {
                const fn = createPluginMethod(impl, prop);
                if (fn) {
                  const p2 = fn(...args);
                  remove = p2 === null || p2 === void 0 ? void 0 : p2.remove;
                  return p2;
                } else {
                  throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
                }
              });
              if (prop === "addListener") {
                p.remove = async () => remove();
              }
              return p;
            };
            wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
            Object.defineProperty(wrapper, "name", {
              value: prop,
              writable: false,
              configurable: false
            });
            return wrapper;
          };
          const addListener = createPluginMethodWrapper("addListener");
          const removeListener = createPluginMethodWrapper("removeListener");
          const addListenerNative = (eventName, callback) => {
            const call = addListener({ eventName }, callback);
            const remove = async () => {
              const callbackId = await call;
              removeListener({
                eventName,
                callbackId
              }, callback);
            };
            const p = new Promise((resolve) => call.then(() => resolve({ remove })));
            p.remove = async () => {
              console.warn(`Using addListener() without 'await' is deprecated.`);
              await remove();
            };
            return p;
          };
          const proxy = new Proxy({}, {
            get(_, prop) {
              switch (prop) {
                // https://github.com/facebook/react/issues/20030
                case "$$typeof":
                  return void 0;
                case "toJSON":
                  return () => ({});
                case "addListener":
                  return pluginHeader ? addListenerNative : addListener;
                case "removeListener":
                  return removeListener;
                default:
                  return createPluginMethodWrapper(prop);
              }
            }
          });
          Plugins2[pluginName] = proxy;
          registeredPlugins.set(pluginName, {
            name: pluginName,
            proxy,
            platforms: /* @__PURE__ */ new Set([
              ...Object.keys(jsImplementations),
              ...pluginHeader ? [platform] : []
            ])
          });
          return proxy;
        };
        const registerPlugin2 = ((_e = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _e === void 0 ? void 0 : _e.registerPlugin) || defaultRegisterPlugin;
        if (!cap.convertFileSrc) {
          cap.convertFileSrc = (filePath) => filePath;
        }
        cap.getPlatform = getPlatform;
        cap.handleError = handleError;
        cap.isNativePlatform = isNativePlatform;
        cap.isPluginAvailable = isPluginAvailable;
        cap.pluginMethodNoop = pluginMethodNoop;
        cap.registerPlugin = registerPlugin2;
        cap.Exception = CapacitorException;
        cap.DEBUG = !!cap.DEBUG;
        cap.isLoggingEnabled = !!cap.isLoggingEnabled;
        cap.platform = cap.getPlatform();
        cap.isNative = cap.isNativePlatform();
        return cap;
      };
      initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
      Capacitor = /* @__PURE__ */ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
      registerPlugin = Capacitor.registerPlugin;
      Plugins = Capacitor.Plugins;
      WebPlugin = class {
        constructor(config) {
          this.listeners = {};
          this.retainedEventArguments = {};
          this.windowListeners = {};
          if (config) {
            console.warn(`Capacitor WebPlugin "${config.name}" config object was deprecated in v3 and will be removed in v4.`);
            this.config = config;
          }
        }
        addListener(eventName, listenerFunc) {
          let firstListener = false;
          const listeners = this.listeners[eventName];
          if (!listeners) {
            this.listeners[eventName] = [];
            firstListener = true;
          }
          this.listeners[eventName].push(listenerFunc);
          const windowListener = this.windowListeners[eventName];
          if (windowListener && !windowListener.registered) {
            this.addWindowListener(windowListener);
          }
          if (firstListener) {
            this.sendRetainedArgumentsForEvent(eventName);
          }
          const remove = async () => this.removeListener(eventName, listenerFunc);
          const p = Promise.resolve({ remove });
          return p;
        }
        async removeAllListeners() {
          this.listeners = {};
          for (const listener in this.windowListeners) {
            this.removeWindowListener(this.windowListeners[listener]);
          }
          this.windowListeners = {};
        }
        notifyListeners(eventName, data, retainUntilConsumed) {
          const listeners = this.listeners[eventName];
          if (!listeners) {
            if (retainUntilConsumed) {
              let args = this.retainedEventArguments[eventName];
              if (!args) {
                args = [];
              }
              args.push(data);
              this.retainedEventArguments[eventName] = args;
            }
            return;
          }
          listeners.forEach((listener) => listener(data));
        }
        hasListeners(eventName) {
          return !!this.listeners[eventName].length;
        }
        registerWindowListener(windowEventName, pluginEventName) {
          this.windowListeners[pluginEventName] = {
            registered: false,
            windowEventName,
            pluginEventName,
            handler: (event) => {
              this.notifyListeners(pluginEventName, event);
            }
          };
        }
        unimplemented(msg = "not implemented") {
          return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
        }
        unavailable(msg = "not available") {
          return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
        }
        async removeListener(eventName, listenerFunc) {
          const listeners = this.listeners[eventName];
          if (!listeners) {
            return;
          }
          const index = listeners.indexOf(listenerFunc);
          this.listeners[eventName].splice(index, 1);
          if (!this.listeners[eventName].length) {
            this.removeWindowListener(this.windowListeners[eventName]);
          }
        }
        addWindowListener(handle) {
          window.addEventListener(handle.windowEventName, handle.handler);
          handle.registered = true;
        }
        removeWindowListener(handle) {
          if (!handle) {
            return;
          }
          window.removeEventListener(handle.windowEventName, handle.handler);
          handle.registered = false;
        }
        sendRetainedArgumentsForEvent(eventName) {
          const args = this.retainedEventArguments[eventName];
          if (!args) {
            return;
          }
          delete this.retainedEventArguments[eventName];
          args.forEach((arg) => {
            this.notifyListeners(eventName, arg);
          });
        }
      };
      encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
      decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
      CapacitorCookiesPluginWeb = class extends WebPlugin {
        async getCookies() {
          const cookies = document.cookie;
          const cookieMap = {};
          cookies.split(";").forEach((cookie) => {
            if (cookie.length <= 0)
              return;
            let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
            key = decode(key).trim();
            value = decode(value).trim();
            cookieMap[key] = value;
          });
          return cookieMap;
        }
        async setCookie(options) {
          try {
            const encodedKey = encode(options.key);
            const encodedValue = encode(options.value);
            const expires = `; expires=${(options.expires || "").replace("expires=", "")}`;
            const path = (options.path || "/").replace("path=", "");
            const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
            document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
          } catch (error) {
            return Promise.reject(error);
          }
        }
        async deleteCookie(options) {
          try {
            document.cookie = `${options.key}=; Max-Age=0`;
          } catch (error) {
            return Promise.reject(error);
          }
        }
        async clearCookies() {
          try {
            const cookies = document.cookie.split(";") || [];
            for (const cookie of cookies) {
              document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
            }
          } catch (error) {
            return Promise.reject(error);
          }
        }
        async clearAllCookies() {
          try {
            await this.clearCookies();
          } catch (error) {
            return Promise.reject(error);
          }
        }
      };
      CapacitorCookies = registerPlugin("CapacitorCookies", {
        web: () => new CapacitorCookiesPluginWeb()
      });
      readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const base64String = reader.result;
          resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
        };
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(blob);
      });
      normalizeHttpHeaders = (headers = {}) => {
        const originalKeys = Object.keys(headers);
        const loweredKeys = Object.keys(headers).map((k) => k.toLocaleLowerCase());
        const normalized = loweredKeys.reduce((acc, key, index) => {
          acc[key] = headers[originalKeys[index]];
          return acc;
        }, {});
        return normalized;
      };
      buildUrlParams = (params, shouldEncode = true) => {
        if (!params)
          return null;
        const output = Object.entries(params).reduce((accumulator, entry) => {
          const [key, value] = entry;
          let encodedValue;
          let item;
          if (Array.isArray(value)) {
            item = "";
            value.forEach((str) => {
              encodedValue = shouldEncode ? encodeURIComponent(str) : str;
              item += `${key}=${encodedValue}&`;
            });
            item.slice(0, -1);
          } else {
            encodedValue = shouldEncode ? encodeURIComponent(value) : value;
            item = `${key}=${encodedValue}`;
          }
          return `${accumulator}&${item}`;
        }, "");
        return output.substr(1);
      };
      buildRequestInit = (options, extra = {}) => {
        const output = Object.assign({ method: options.method || "GET", headers: options.headers }, extra);
        const headers = normalizeHttpHeaders(options.headers);
        const type = headers["content-type"] || "";
        if (typeof options.data === "string") {
          output.body = options.data;
        } else if (type.includes("application/x-www-form-urlencoded")) {
          const params = new URLSearchParams();
          for (const [key, value] of Object.entries(options.data || {})) {
            params.set(key, value);
          }
          output.body = params.toString();
        } else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
          const form = new FormData();
          if (options.data instanceof FormData) {
            options.data.forEach((value, key) => {
              form.append(key, value);
            });
          } else {
            for (const key of Object.keys(options.data)) {
              form.append(key, options.data[key]);
            }
          }
          output.body = form;
          const headers2 = new Headers(output.headers);
          headers2.delete("content-type");
          output.headers = headers2;
        } else if (type.includes("application/json") || typeof options.data === "object") {
          output.body = JSON.stringify(options.data);
        }
        return output;
      };
      CapacitorHttpPluginWeb = class extends WebPlugin {
        /**
         * Perform an Http request given a set of options
         * @param options Options to build the HTTP request
         */
        async request(options) {
          const requestInit = buildRequestInit(options, options.webFetchExtra);
          const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
          const url = urlParams ? `${options.url}?${urlParams}` : options.url;
          const response = await fetch(url, requestInit);
          const contentType = response.headers.get("content-type") || "";
          let { responseType = "text" } = response.ok ? options : {};
          if (contentType.includes("application/json")) {
            responseType = "json";
          }
          let data;
          let blob;
          switch (responseType) {
            case "arraybuffer":
            case "blob":
              blob = await response.blob();
              data = await readBlobAsBase64(blob);
              break;
            case "json":
              data = await response.json();
              break;
            case "document":
            case "text":
            default:
              data = await response.text();
          }
          const headers = {};
          response.headers.forEach((value, key) => {
            headers[key] = value;
          });
          return {
            data,
            headers,
            status: response.status,
            url: response.url
          };
        }
        /**
         * Perform an Http GET request given a set of options
         * @param options Options to build the HTTP request
         */
        async get(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
        }
        /**
         * Perform an Http POST request given a set of options
         * @param options Options to build the HTTP request
         */
        async post(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
        }
        /**
         * Perform an Http PUT request given a set of options
         * @param options Options to build the HTTP request
         */
        async put(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
        }
        /**
         * Perform an Http PATCH request given a set of options
         * @param options Options to build the HTTP request
         */
        async patch(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
        }
        /**
         * Perform an Http DELETE request given a set of options
         * @param options Options to build the HTTP request
         */
        async delete(options) {
          return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
        }
      };
      CapacitorHttp = registerPlugin("CapacitorHttp", {
        web: () => new CapacitorHttpPluginWeb()
      });
    }
  });

  // node_modules/@capacitor-community/sqlite/dist/esm/web.js
  var web_exports = {};
  __export(web_exports, {
    CapacitorSQLiteWeb: () => CapacitorSQLiteWeb
  });
  var CapacitorSQLiteWeb;
  var init_web = __esm({
    "node_modules/@capacitor-community/sqlite/dist/esm/web.js"() {
      init_dist();
      CapacitorSQLiteWeb = class extends WebPlugin {
        constructor() {
          super(...arguments);
          this.jeepSqliteElement = null;
          this.isWebStoreOpen = false;
        }
        async initWebStore() {
          await customElements.whenDefined("jeep-sqlite");
          this.jeepSqliteElement = document.querySelector("jeep-sqlite");
          this.ensureJeepSqliteIsAvailable();
          this.jeepSqliteElement.addEventListener("jeepSqliteImportProgress", (event) => {
            this.notifyListeners("sqliteImportProgressEvent", event.detail);
          });
          this.jeepSqliteElement.addEventListener("jeepSqliteExportProgress", (event) => {
            this.notifyListeners("sqliteExportProgressEvent", event.detail);
          });
          this.jeepSqliteElement.addEventListener("jeepSqliteHTTPRequestEnded", (event) => {
            this.notifyListeners("sqliteHTTPRequestEndedEvent", event.detail);
          });
          this.jeepSqliteElement.addEventListener("jeepSqlitePickDatabaseEnded", (event) => {
            this.notifyListeners("sqlitePickDatabaseEndedEvent", event.detail);
          });
          this.jeepSqliteElement.addEventListener("jeepSqliteSaveDatabaseToDisk", (event) => {
            this.notifyListeners("sqliteSaveDatabaseToDiskEvent", event.detail);
          });
          if (!this.isWebStoreOpen) {
            this.isWebStoreOpen = await this.jeepSqliteElement.isStoreOpen();
          }
          return;
        }
        async saveToStore(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.saveToStore(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async getFromLocalDiskToStore(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.getFromLocalDiskToStore(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async saveToLocalDisk(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.saveToLocalDisk(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async echo(options) {
          this.ensureJeepSqliteIsAvailable();
          const echoResult = await this.jeepSqliteElement.echo(options);
          return echoResult;
        }
        async createConnection(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.createConnection(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async open(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.open(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async closeConnection(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.closeConnection(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async getVersion(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const versionResult = await this.jeepSqliteElement.getVersion(options);
            return versionResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async checkConnectionsConsistency(options) {
          this.ensureJeepSqliteIsAvailable();
          try {
            const consistencyResult = await this.jeepSqliteElement.checkConnectionsConsistency(options);
            return consistencyResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async close(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.close(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async beginTransaction(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const changes = await this.jeepSqliteElement.beginTransaction(options);
            return changes;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async commitTransaction(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const changes = await this.jeepSqliteElement.commitTransaction(options);
            return changes;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async rollbackTransaction(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const changes = await this.jeepSqliteElement.rollbackTransaction(options);
            return changes;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async isTransactionActive(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const result = await this.jeepSqliteElement.isTransactionActive(options);
            return result;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async getTableList(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const tableListResult = await this.jeepSqliteElement.getTableList(options);
            return tableListResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async execute(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const executeResult = await this.jeepSqliteElement.execute(options);
            return executeResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async executeSet(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const executeResult = await this.jeepSqliteElement.executeSet(options);
            return executeResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async run(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const runResult = await this.jeepSqliteElement.run(options);
            return runResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async query(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const queryResult = await this.jeepSqliteElement.query(options);
            return queryResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async isDBExists(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const dbExistsResult = await this.jeepSqliteElement.isDBExists(options);
            return dbExistsResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async isDBOpen(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const isDBOpenResult = await this.jeepSqliteElement.isDBOpen(options);
            return isDBOpenResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async isDatabase(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const isDatabaseResult = await this.jeepSqliteElement.isDatabase(options);
            return isDatabaseResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async isTableExists(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const tableExistsResult = await this.jeepSqliteElement.isTableExists(options);
            return tableExistsResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async deleteDatabase(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.deleteDatabase(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async isJsonValid(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const isJsonValidResult = await this.jeepSqliteElement.isJsonValid(options);
            return isJsonValidResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async importFromJson(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const importFromJsonResult = await this.jeepSqliteElement.importFromJson(options);
            return importFromJsonResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async exportToJson(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const exportToJsonResult = await this.jeepSqliteElement.exportToJson(options);
            return exportToJsonResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async createSyncTable(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const createSyncTableResult = await this.jeepSqliteElement.createSyncTable(options);
            return createSyncTableResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async setSyncDate(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.setSyncDate(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async getSyncDate(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const getSyncDateResult = await this.jeepSqliteElement.getSyncDate(options);
            return getSyncDateResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async deleteExportedRows(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.deleteExportedRows(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async addUpgradeStatement(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.addUpgradeStatement(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async copyFromAssets(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.copyFromAssets(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async getFromHTTPRequest(options) {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            await this.jeepSqliteElement.getFromHTTPRequest(options);
            return;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        async getDatabaseList() {
          this.ensureJeepSqliteIsAvailable();
          this.ensureWebstoreIsOpen();
          try {
            const databaseListResult = await this.jeepSqliteElement.getDatabaseList();
            return databaseListResult;
          } catch (err) {
            throw new Error(`${err}`);
          }
        }
        /**
         * Checks if the `jeep-sqlite` element is present in the DOM.
         * If it's not in the DOM, this method throws an Error.
         *
         * Attention: This will always fail, if the `intWebStore()` method wasn't called before.
         */
        ensureJeepSqliteIsAvailable() {
          if (this.jeepSqliteElement === null) {
            throw new Error(`The jeep-sqlite element is not present in the DOM! Please check the @capacitor-community/sqlite documentation for instructions regarding the web platform.`);
          }
        }
        ensureWebstoreIsOpen() {
          if (!this.isWebStoreOpen) {
            throw new Error('WebStore is not open yet. You have to call "initWebStore()" first.');
          }
        }
        ////////////////////////////////////
        ////// UNIMPLEMENTED METHODS
        ////////////////////////////////////
        async getUrl() {
          throw this.unimplemented("Not implemented on web.");
        }
        async getMigratableDbList(options) {
          console.log("getMigratableDbList", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async addSQLiteSuffix(options) {
          console.log("addSQLiteSuffix", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async deleteOldDatabases(options) {
          console.log("deleteOldDatabases", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async moveDatabasesAndAddSuffix(options) {
          console.log("moveDatabasesAndAddSuffix", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async isSecretStored() {
          throw this.unimplemented("Not implemented on web.");
        }
        async setEncryptionSecret(options) {
          console.log("setEncryptionSecret", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async changeEncryptionSecret(options) {
          console.log("changeEncryptionSecret", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async clearEncryptionSecret() {
          console.log("clearEncryptionSecret");
          throw this.unimplemented("Not implemented on web.");
        }
        async checkEncryptionSecret(options) {
          console.log("checkEncryptionPassPhrase", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async getNCDatabasePath(options) {
          console.log("getNCDatabasePath", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async createNCConnection(options) {
          console.log("createNCConnection", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async closeNCConnection(options) {
          console.log("closeNCConnection", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async isNCDatabase(options) {
          console.log("isNCDatabase", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async isDatabaseEncrypted(options) {
          console.log("isDatabaseEncrypted", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async isInConfigEncryption() {
          throw this.unimplemented("Not implemented on web.");
        }
        async isInConfigBiometricAuth() {
          throw this.unimplemented("Not implemented on web.");
        }
        async loadExtension(options) {
          console.log("loadExtension", options);
          throw this.unimplemented("Not implemented on web.");
        }
        async enableLoadExtension(options) {
          console.log("enableLoadExtension", options);
          throw this.unimplemented("Not implemented on web.");
        }
      };
    }
  });

  // src/native-bridge.js
  init_dist();

  // node_modules/@capacitor-community/sqlite/dist/esm/index.js
  init_dist();

  // node_modules/@capacitor-community/sqlite/dist/esm/definitions.js
  var SQLiteConnection = class {
    constructor(sqlite) {
      this.sqlite = sqlite;
      this._connectionDict = /* @__PURE__ */ new Map();
    }
    async initWebStore() {
      try {
        await this.sqlite.initWebStore();
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async saveToStore(database) {
      try {
        await this.sqlite.saveToStore({ database });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async saveToLocalDisk(database) {
      try {
        await this.sqlite.saveToLocalDisk({ database });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getFromLocalDiskToStore(overwrite) {
      const mOverwrite = overwrite != null ? overwrite : true;
      try {
        await this.sqlite.getFromLocalDiskToStore({ overwrite: mOverwrite });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async echo(value) {
      try {
        const res = await this.sqlite.echo({ value });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isSecretStored() {
      try {
        const res = await this.sqlite.isSecretStored();
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async setEncryptionSecret(passphrase) {
      try {
        await this.sqlite.setEncryptionSecret({ passphrase });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async changeEncryptionSecret(passphrase, oldpassphrase) {
      try {
        await this.sqlite.changeEncryptionSecret({
          passphrase,
          oldpassphrase
        });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async clearEncryptionSecret() {
      try {
        await this.sqlite.clearEncryptionSecret();
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async checkEncryptionSecret(passphrase) {
      try {
        const res = await this.sqlite.checkEncryptionSecret({
          passphrase
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async addUpgradeStatement(database, upgrade) {
      try {
        if (database.endsWith(".db"))
          database = database.slice(0, -3);
        await this.sqlite.addUpgradeStatement({
          database,
          upgrade
        });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async createConnection(database, encrypted, mode, version, readonly) {
      try {
        if (database.endsWith(".db"))
          database = database.slice(0, -3);
        await this.sqlite.createConnection({
          database,
          encrypted,
          mode,
          version,
          readonly
        });
        const conn = new SQLiteDBConnection(database, readonly, this.sqlite);
        const connName = readonly ? `RO_${database}` : `RW_${database}`;
        this._connectionDict.set(connName, conn);
        return Promise.resolve(conn);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async closeConnection(database, readonly) {
      try {
        if (database.endsWith(".db"))
          database = database.slice(0, -3);
        await this.sqlite.closeConnection({ database, readonly });
        const connName = readonly ? `RO_${database}` : `RW_${database}`;
        this._connectionDict.delete(connName);
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isConnection(database, readonly) {
      const res = {};
      if (database.endsWith(".db"))
        database = database.slice(0, -3);
      const connName = readonly ? `RO_${database}` : `RW_${database}`;
      res.result = this._connectionDict.has(connName);
      return Promise.resolve(res);
    }
    async retrieveConnection(database, readonly) {
      if (database.endsWith(".db"))
        database = database.slice(0, -3);
      const connName = readonly ? `RO_${database}` : `RW_${database}`;
      if (this._connectionDict.has(connName)) {
        const conn = this._connectionDict.get(connName);
        if (typeof conn != "undefined")
          return Promise.resolve(conn);
        else {
          return Promise.reject(`Connection ${database} is undefined`);
        }
      } else {
        return Promise.reject(`Connection ${database} does not exist`);
      }
    }
    async getNCDatabasePath(path, database) {
      try {
        const databasePath = await this.sqlite.getNCDatabasePath({
          path,
          database
        });
        return Promise.resolve(databasePath);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async createNCConnection(databasePath, version) {
      try {
        await this.sqlite.createNCConnection({
          databasePath,
          version
        });
        const conn = new SQLiteDBConnection(databasePath, true, this.sqlite);
        const connName = `RO_${databasePath})`;
        this._connectionDict.set(connName, conn);
        return Promise.resolve(conn);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async closeNCConnection(databasePath) {
      try {
        await this.sqlite.closeNCConnection({ databasePath });
        const connName = `RO_${databasePath})`;
        this._connectionDict.delete(connName);
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isNCConnection(databasePath) {
      const res = {};
      const connName = `RO_${databasePath})`;
      res.result = this._connectionDict.has(connName);
      return Promise.resolve(res);
    }
    async retrieveNCConnection(databasePath) {
      if (this._connectionDict.has(databasePath)) {
        const connName = `RO_${databasePath})`;
        const conn = this._connectionDict.get(connName);
        if (typeof conn != "undefined")
          return Promise.resolve(conn);
        else {
          return Promise.reject(`Connection ${databasePath} is undefined`);
        }
      } else {
        return Promise.reject(`Connection ${databasePath} does not exist`);
      }
    }
    async isNCDatabase(databasePath) {
      try {
        const res = await this.sqlite.isNCDatabase({ databasePath });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async retrieveAllConnections() {
      return this._connectionDict;
    }
    async closeAllConnections() {
      const delDict = /* @__PURE__ */ new Map();
      try {
        for (const key of this._connectionDict.keys()) {
          const database = key.substring(3);
          const readonly = key.substring(0, 3) === "RO_" ? true : false;
          await this.sqlite.closeConnection({ database, readonly });
          delDict.set(key, null);
        }
        for (const key of delDict.keys()) {
          this._connectionDict.delete(key);
        }
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async checkConnectionsConsistency() {
      try {
        const keys = [...this._connectionDict.keys()];
        const openModes = [];
        const dbNames = [];
        for (const key of keys) {
          openModes.push(key.substring(0, 2));
          dbNames.push(key.substring(3));
        }
        const res = await this.sqlite.checkConnectionsConsistency({
          dbNames,
          openModes
        });
        if (!res.result)
          this._connectionDict = /* @__PURE__ */ new Map();
        return Promise.resolve(res);
      } catch (err) {
        this._connectionDict = /* @__PURE__ */ new Map();
        return Promise.reject(err);
      }
    }
    async importFromJson(jsonstring) {
      try {
        const ret = await this.sqlite.importFromJson({ jsonstring });
        return Promise.resolve(ret);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isJsonValid(jsonstring) {
      try {
        const ret = await this.sqlite.isJsonValid({ jsonstring });
        return Promise.resolve(ret);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async copyFromAssets(overwrite) {
      const mOverwrite = overwrite != null ? overwrite : true;
      try {
        await this.sqlite.copyFromAssets({ overwrite: mOverwrite });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getFromHTTPRequest(url, overwrite) {
      const mOverwrite = overwrite != null ? overwrite : true;
      try {
        await this.sqlite.getFromHTTPRequest({ url, overwrite: mOverwrite });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isDatabaseEncrypted(database) {
      if (database.endsWith(".db"))
        database = database.slice(0, -3);
      try {
        const res = await this.sqlite.isDatabaseEncrypted({ database });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isInConfigEncryption() {
      try {
        const res = await this.sqlite.isInConfigEncryption();
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isInConfigBiometricAuth() {
      try {
        const res = await this.sqlite.isInConfigBiometricAuth();
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isDatabase(database) {
      if (database.endsWith(".db"))
        database = database.slice(0, -3);
      try {
        const res = await this.sqlite.isDatabase({ database });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getDatabaseList() {
      try {
        const res = await this.sqlite.getDatabaseList();
        const values = res.values;
        values.sort();
        const ret = { values };
        return Promise.resolve(ret);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getMigratableDbList(folderPath) {
      const path = folderPath ? folderPath : "default";
      try {
        const res = await this.sqlite.getMigratableDbList({
          folderPath: path
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async addSQLiteSuffix(folderPath, dbNameList) {
      const path = folderPath ? folderPath : "default";
      const dbList = dbNameList ? dbNameList : [];
      try {
        const res = await this.sqlite.addSQLiteSuffix({
          folderPath: path,
          dbNameList: dbList
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async deleteOldDatabases(folderPath, dbNameList) {
      const path = folderPath ? folderPath : "default";
      const dbList = dbNameList ? dbNameList : [];
      try {
        const res = await this.sqlite.deleteOldDatabases({
          folderPath: path,
          dbNameList: dbList
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async moveDatabasesAndAddSuffix(folderPath, dbNameList) {
      const path = folderPath ? folderPath : "default";
      const dbList = dbNameList ? dbNameList : [];
      return this.sqlite.moveDatabasesAndAddSuffix({
        folderPath: path,
        dbNameList: dbList
      });
    }
  };
  var SQLiteDBConnection = class {
    constructor(dbName, readonly, sqlite) {
      this.dbName = dbName;
      this.readonly = readonly;
      this.sqlite = sqlite;
    }
    getConnectionDBName() {
      return this.dbName;
    }
    getConnectionReadOnly() {
      return this.readonly;
    }
    async open() {
      try {
        await this.sqlite.open({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async close() {
      try {
        await this.sqlite.close({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async beginTransaction() {
      try {
        const changes = await this.sqlite.beginTransaction({
          database: this.dbName
        });
        return Promise.resolve(changes);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async commitTransaction() {
      try {
        const changes = await this.sqlite.commitTransaction({
          database: this.dbName
        });
        return Promise.resolve(changes);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async rollbackTransaction() {
      try {
        const changes = await this.sqlite.rollbackTransaction({
          database: this.dbName
        });
        return Promise.resolve(changes);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isTransactionActive() {
      try {
        const result = await this.sqlite.isTransactionActive({
          database: this.dbName
        });
        return Promise.resolve(result);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async loadExtension(path) {
      try {
        await this.sqlite.loadExtension({
          database: this.dbName,
          path,
          readonly: this.readonly
        });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async enableLoadExtension(toggle) {
      try {
        await this.sqlite.enableLoadExtension({
          database: this.dbName,
          toggle,
          readonly: this.readonly
        });
        return Promise.resolve();
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getUrl() {
      try {
        const res = await this.sqlite.getUrl({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getVersion() {
      try {
        const version = await this.sqlite.getVersion({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve(version);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getTableList() {
      try {
        const res = await this.sqlite.getTableList({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async execute(statements, transaction = true, isSQL92 = true) {
      try {
        if (!this.readonly) {
          if (Array.isArray(transaction)) {
          return this.run(Array.isArray(statements) ? statements.filter(Boolean).join(";\n") : String(statements || ""), transaction);
        }
        const _sql = Array.isArray(statements) ? statements.filter(Boolean).join(";\n") : String(statements || "");
        const res = await this.sqlite.execute({
          database: this.dbName,
          statements: _sql,
          transaction: Boolean(transaction),
          readonly: false,
          isSQL92
        });
          return Promise.resolve(res);
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async query(statement, values, isSQL92 = true) {
      let res;
      try {
        if (values && values.length > 0) {
          res = await this.sqlite.query({
            database: this.dbName,
            statement,
            values,
            readonly: this.readonly,
            isSQL92: true
          });
        } else {
          res = await this.sqlite.query({
            database: this.dbName,
            statement,
            values: [],
            readonly: this.readonly,
            isSQL92
          });
        }
        res = await this.reorderRows(res);
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async run(statement, values, transaction = true, returnMode = "no", isSQL92 = true) {
      let res;
      try {
        if (!this.readonly) {
          if (values && values.length > 0) {
            res = await this.sqlite.run({
              database: this.dbName,
              statement,
              values,
              transaction,
              readonly: false,
              returnMode,
              isSQL92: true
            });
          } else {
            res = await this.sqlite.run({
              database: this.dbName,
              statement,
              values: [],
              transaction,
              readonly: false,
              returnMode,
              isSQL92
            });
          }
          res.changes = await this.reorderRows(res.changes);
          return Promise.resolve(res);
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async executeSet(set, transaction = true, returnMode = "no", isSQL92 = true) {
      let res;
      try {
        if (!this.readonly) {
          res = await this.sqlite.executeSet({
            database: this.dbName,
            set,
            transaction,
            readonly: false,
            returnMode,
            isSQL92
          });
          res.changes = await this.reorderRows(res.changes);
          return Promise.resolve(res);
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isExists() {
      try {
        const res = await this.sqlite.isDBExists({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isTable(table) {
      try {
        const res = await this.sqlite.isTableExists({
          database: this.dbName,
          table,
          readonly: this.readonly
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async isDBOpen() {
      try {
        const res = await this.sqlite.isDBOpen({
          database: this.dbName,
          readonly: this.readonly
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async delete() {
      try {
        if (!this.readonly) {
          await this.sqlite.deleteDatabase({
            database: this.dbName,
            readonly: false
          });
          return Promise.resolve();
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async createSyncTable() {
      try {
        if (!this.readonly) {
          const res = await this.sqlite.createSyncTable({
            database: this.dbName,
            readonly: false
          });
          return Promise.resolve(res);
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async setSyncDate(syncdate) {
      try {
        if (!this.readonly) {
          await this.sqlite.setSyncDate({
            database: this.dbName,
            syncdate,
            readonly: false
          });
          return Promise.resolve();
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async getSyncDate() {
      try {
        const res = await this.sqlite.getSyncDate({
          database: this.dbName,
          readonly: this.readonly
        });
        let retDate = "";
        if (res.syncDate > 0)
          retDate = new Date(res.syncDate * 1e3).toISOString();
        return Promise.resolve(retDate);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async exportToJson(mode, encrypted = false) {
      try {
        const res = await this.sqlite.exportToJson({
          database: this.dbName,
          jsonexportmode: mode,
          readonly: this.readonly,
          encrypted
        });
        return Promise.resolve(res);
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async deleteExportedRows() {
      try {
        if (!this.readonly) {
          await this.sqlite.deleteExportedRows({
            database: this.dbName,
            readonly: false
          });
          return Promise.resolve();
        } else {
          return Promise.reject("not allowed in read-only mode");
        }
      } catch (err) {
        return Promise.reject(err);
      }
    }
    async executeTransaction(txn, isSQL92 = true) {
      let changes = 0;
      let isActive = false;
      if (!this.readonly) {
        await this.sqlite.beginTransaction({
          database: this.dbName
        });
        isActive = await this.sqlite.isTransactionActive({
          database: this.dbName
        });
        if (!isActive) {
          return Promise.reject("After Begin Transaction, no transaction active");
        }
        try {
          for (const task of txn) {
            if (typeof task !== "object" || !("statement" in task)) {
              throw new Error("Error a task.statement must be provided");
            }
            if ("values" in task && task.values && task.values.length > 0) {
              const retMode = task.statement.toUpperCase().includes("RETURNING") ? "all" : "no";
              const ret = await this.sqlite.run({
                database: this.dbName,
                statement: task.statement,
                values: task.values,
                transaction: false,
                readonly: false,
                returnMode: retMode,
                isSQL92
              });
              if (ret.changes.changes < 0) {
                throw new Error("Error in transaction method run ");
              }
              changes += ret.changes.changes;
            } else {
              const ret = await this.sqlite.execute({
                database: this.dbName,
                statements: task.statement,
                transaction: false,
                readonly: false
              });
              if (ret.changes.changes < 0) {
                throw new Error("Error in transaction method execute ");
              }
              changes += ret.changes.changes;
            }
          }
          const retC = await this.sqlite.commitTransaction({
            database: this.dbName
          });
          changes += retC.changes.changes;
          const retChanges = { changes: { changes } };
          return Promise.resolve(retChanges);
        } catch (err) {
          const msg = err.message ? err.message : err;
          await this.sqlite.rollbackTransaction({
            database: this.dbName
          });
          return Promise.reject(msg);
        }
      } else {
        return Promise.reject("not allowed in read-only mode");
      }
    }
    async reorderRows(res) {
      const retRes = res;
      if (res?.values && typeof res.values[0] === "object") {
        if (Object.keys(res.values[0]).includes("ios_columns")) {
          const columnList = res.values[0]["ios_columns"];
          const iosRes = [];
          for (let i = 1; i < res.values.length; i++) {
            const rowJson = res.values[i];
            const resRowJson = {};
            for (const item of columnList) {
              resRowJson[item] = rowJson[item];
            }
            iosRes.push(resRowJson);
          }
          retRes["values"] = iosRes;
        }
      }
      return Promise.resolve(retRes);
    }
  };

  // node_modules/@capacitor-community/sqlite/dist/esm/index.js
  var CapacitorSQLite = registerPlugin("CapacitorSQLite", {
    web: () => Promise.resolve().then(() => (init_web(), web_exports)).then((m) => new m.CapacitorSQLiteWeb()),
    electron: () => window.CapacitorCustomPlatform.plugins.CapacitorSQLite
  });

  // node_modules/@capawesome/capacitor-file-picker/dist/esm/index.js
  init_dist();

  // node_modules/@capawesome/capacitor-file-picker/dist/esm/web.js
  init_dist();
  var FilePickerWeb = class extends WebPlugin {
    constructor() {
      super(...arguments);
      this.ERROR_PICK_FILE_CANCELED = "pickFiles canceled.";
    }
    async checkPermissions() {
      throw this.unimplemented("Not implemented on web.");
    }
    async convertHeicToJpeg(_options) {
      throw this.unimplemented("Not implemented on web.");
    }
    async pickFiles(options) {
      const pickedFiles = await this.openFilePicker(options);
      if (!pickedFiles) {
        throw new Error(this.ERROR_PICK_FILE_CANCELED);
      }
      const result = {
        files: []
      };
      for (const pickedFile of pickedFiles) {
        const file = {
          blob: pickedFile,
          modifiedAt: pickedFile.lastModified,
          mimeType: this.getMimeTypeFromUrl(pickedFile),
          name: this.getNameFromUrl(pickedFile),
          path: void 0,
          size: this.getSizeFromUrl(pickedFile)
        };
        if (options === null || options === void 0 ? void 0 : options.readData) {
          file.data = await this.getDataFromFile(pickedFile);
        }
        result.files.push(file);
      }
      return result;
    }
    async pickDirectory() {
      throw this.unimplemented("Not implemented on web.");
    }
    async pickImages(options) {
      return this.pickFiles(Object.assign({ types: ["image/*"] }, options));
    }
    async pickMedia(options) {
      return this.pickFiles(Object.assign({ types: ["image/*", "video/*"] }, options));
    }
    async pickVideos(options) {
      return this.pickFiles(Object.assign({ types: ["video/*"] }, options));
    }
    async requestPermissions(_options) {
      throw this.unimplemented("Not implemented on web.");
    }
    async openFilePicker(options) {
      var _a;
      const accept = ((_a = options === null || options === void 0 ? void 0 : options.types) === null || _a === void 0 ? void 0 : _a.join(",")) || "";
      const limit = (options === null || options === void 0 ? void 0 : options.limit) === void 0 ? 0 : options.limit;
      return new Promise((resolve) => {
        let onChangeFired = false;
        const input = document.createElement("input");
        input.type = "file";
        input.accept = accept;
        input.multiple = limit === 0;
        input.addEventListener("change", () => {
          onChangeFired = true;
          const files = Array.from(input.files || []);
          resolve(files);
        }, { once: true });
        window.addEventListener("focus", async () => {
          await this.wait(1e3);
          if (onChangeFired) {
            return;
          }
          resolve(void 0);
        }, { once: true });
        input.click();
      });
    }
    async getDataFromFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          const result = typeof reader.result === "string" ? reader.result : "";
          const splittedResult = result.split("base64,");
          const base64 = splittedResult[1] || "";
          resolve(base64);
        };
        reader.onerror = (error) => {
          reject(error);
        };
      });
    }
    getNameFromUrl(file) {
      return file.name;
    }
    getMimeTypeFromUrl(file) {
      return file.type;
    }
    getSizeFromUrl(file) {
      return file.size;
    }
    async wait(delayMs) {
      return new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  };

  // node_modules/@capawesome/capacitor-file-picker/dist/esm/index.js
  var FilePicker = registerPlugin("FilePicker", {
    web: () => new FilePickerWeb()
  });

  // ../frontend/data/timeline_anchors.json
  var timeline_anchors_default = [
    { id: "a01", name: "\u5546\u9785\u53D8\u6CD5", year: -356, era: "\u5148\u79E6", note: "\u79E6\u56FD\u4EE5\u6CD5\u6CBB\u56FD\uFF0C\u4E3A\u7EDF\u4E00\u5960\u57FA" },
    { id: "a02", name: "\u79E6\u7EDF\u4E00\u516D\u56FD", year: -221, era: "\u79E6\u6C49", note: "\u4E2D\u56FD\u5386\u53F2\u4E0A\u7B2C\u4E00\u4E2A\u5927\u4E00\u7EDF\u738B\u671D" },
    { id: "a03", name: "\u5F20\u9A9E\u51FA\u4F7F\u897F\u57DF", year: -138, era: "\u79E6\u6C49", note: "\u51FF\u7A7A\u897F\u57DF\uFF0C\u4E1D\u7EF8\u4E4B\u8DEF\u5F00\u542F" },
    { id: "a04", name: "\u6C49\u6B66\u5E1D\u76D0\u94C1\u5B98\u8425", year: -117, era: "\u79E6\u6C49", note: "\u56FD\u5BB6\u7ECF\u8425\u76D0\u94C1\uFF0C\u5145\u5B9E\u8D22\u653F" },
    { id: "a05", name: "\u6606\u9633\u4E4B\u6218", year: 23, era: "\u79E6\u6C49", note: "\u5218\u79C0\u4EE5\u5C11\u80DC\u591A\uFF0C\u65B0\u83BD\u5D29\u6E83" },
    { id: "a06", name: "\u5F20\u8861\u9020\u5730\u52A8\u4EEA", year: 132, era: "\u79E6\u6C49", note: "\u4E1C\u6C49\u79D1\u6280\u9AD8\u5CF0" },
    { id: "a07", name: "\u9EC4\u5DFE\u8D77\u4E49", year: 184, era: "\u79E6\u6C49", note: "\u4E1C\u6C49\u7EDF\u6CBB\u8D70\u5411\u74E6\u89E3" },
    { id: "a08", name: "\u8D64\u58C1\u4E4B\u6218", year: 208, era: "\u79E6\u6C49", note: "\u5B59\u5218\u8054\u519B\u5927\u7834\u66F9\u64CD" },
    { id: "a09", name: "\u897F\u664B\u706D\u5434", year: 280, era: "\u9B4F\u664B\u5357\u5317\u671D", note: "\u4E09\u56FD\u5F52\u664B\uFF0C\u77ED\u6682\u7EDF\u4E00" },
    { id: "a10", name: "\u6DDD\u6C34\u4E4B\u6218", year: 383, era: "\u9B4F\u664B\u5357\u5317\u671D", note: "\u4E1C\u664B\u4EE5\u5C11\u80DC\u591A\uFF0C\u5357\u5317\u5BF9\u5CD9\u5EF6\u7EED" },
    { id: "a11", name: "\u5317\u9B4F\u5B5D\u6587\u5E1D\u8FC1\u90FD\u6D1B\u9633", year: 494, era: "\u9B4F\u664B\u5357\u5317\u671D", note: "\u63A8\u884C\u6C49\u5316\u6539\u9769" },
    { id: "a12", name: "\u968B\u7EDF\u4E00\u5357\u5317", year: 589, era: "\u968B\u5510", note: "\u7ED3\u675F\u6570\u767E\u5E74\u5206\u88C2" },
    { id: "a13", name: "\u5927\u8FD0\u6CB3\u5F00\u51FF", year: 605, era: "\u968B\u5510", note: "\u8D2F\u901A\u5357\u5317\u7ECF\u6D4E\u547D\u8109" },
    { id: "a14", name: "\u5510\u671D\u5EFA\u7ACB", year: 618, era: "\u968B\u5510", note: "\u674E\u6E0A\u79F0\u5E1D\uFF0C\u5B9A\u90FD\u957F\u5B89" },
    { id: "a15", name: "\u7384\u6B66\u95E8\u4E4B\u53D8", year: 626, era: "\u968B\u5510", note: "\u674E\u4E16\u6C11\u5373\u4F4D\uFF0C\u5F00\u542F\u8D1E\u89C2\u4E4B\u6CBB" },
    { id: "a16", name: "\u5B89\u53F2\u4E4B\u4E71", year: 755, era: "\u968B\u5510", note: "\u5510\u671D\u7531\u76DB\u8F6C\u8870" },
    { id: "a17", name: "\u9EC4\u5DE2\u8D77\u4E49", year: 875, era: "\u968B\u5510", note: "\u5510\u672B\u6C11\u53D8\uFF0C\u52A0\u901F\u5510\u4EA1" },
    { id: "a18", name: "\u6FB6\u6E0A\u4E4B\u76DF", year: 1005, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u5B8B\u8FBD\u7ED3\u675F\u957F\u671F\u6218\u4E89" },
    { id: "a19", name: "\u738B\u5B89\u77F3\u53D8\u6CD5", year: 1069, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u5317\u5B8B\u5BCC\u56FD\u5F3A\u5175\u6539\u9769" },
    { id: "a20", name: "\u9756\u5EB7\u4E4B\u53D8", year: 1127, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u91D1\u706D\u5317\u5B8B\uFF0C\u5357\u5B8B\u5EFA\u7ACB" },
    { id: "a21", name: "\u8499\u53E4\u706D\u5357\u5B8B", year: 1279, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u5D16\u5C71\u6D77\u6218\uFF0C\u5143\u671D\u7EDF\u4E00\u5168\u56FD" },
    { id: "a22", name: "\u6731\u5143\u748B\u5EFA\u7ACB\u660E\u671D", year: 1368, era: "\u660E\u6E05", note: "\u9A71\u9010\u5143\u5EF7\uFF0C\u5B9A\u90FD\u5E94\u5929" },
    { id: "a23", name: "\u90D1\u548C\u4E0B\u897F\u6D0B", year: 1405, era: "\u660E\u6E05", note: "\u5927\u822A\u6D77\u65F6\u4EE3\u4E4B\u524D\u7684\u8FDC\u6D0B\u5916\u4EA4" },
    { id: "a24", name: "\u660E\u4EA1\u6E05\u5174", year: 1644, era: "\u660E\u6E05", note: "\u674E\u81EA\u6210\u5165\u4EAC\uFF0C\u6E05\u519B\u5165\u5173" },
    { id: "a25", name: "\u5EB7\u7199\u5E73\u5B9A\u4E09\u85E9", year: 1681, era: "\u660E\u6E05", note: "\u6E05\u671D\u5B8C\u6210\u5185\u5730\u7EDF\u4E00" },
    { id: "a26", name: "\u9E26\u7247\u6218\u4E89", year: 1840, era: "\u8FD1\u73B0\u4EE3", note: "\u4E2D\u56FD\u8FD1\u4EE3\u53F2\u5F00\u7AEF" },
    { id: "a27", name: "\u7532\u5348\u6218\u4E89", year: 1894, era: "\u8FD1\u73B0\u4EE3", note: "\u5317\u6D0B\u6C34\u5E08\u8986\u6CA1\uFF0C\u6C11\u65CF\u5371\u673A\u52A0\u6DF1" },
    { id: "a28", name: "\u8F9B\u4EA5\u9769\u547D", year: 1911, era: "\u8FD1\u73B0\u4EE3", note: "\u63A8\u7FFB\u5E1D\u5236\uFF0C\u5EFA\u7ACB\u5171\u548C" },
    { id: "a29", name: "\u4E94\u56DB\u8FD0\u52A8", year: 1919, era: "\u8FD1\u73B0\u4EE3", note: "\u65B0\u6C11\u4E3B\u4E3B\u4E49\u9769\u547D\u5F00\u7AEF" },
    { id: "a30", name: "\u65B0\u4E2D\u56FD\u6210\u7ACB", year: 1949, era: "\u8FD1\u73B0\u4EE3", note: "\u4E2D\u534E\u4EBA\u6C11\u5171\u548C\u56FD\u6210\u7ACB" },
    { id: "a31", name: "\u80E1\u592B\u91D1\u5B57\u5854", year: -2560, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u53E4\u57C3\u53CA\u6587\u660E\u7684\u8C61\u5F81" },
    { id: "a32", name: "\u6C49\u8C1F\u62C9\u6BD4\u6CD5\u5178", year: -1754, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u53E4\u5DF4\u6BD4\u4F26\u6210\u6587\u6CD5" },
    { id: "a33", name: "\u7279\u6D1B\u4F0A\u6218\u4E89", year: -1200, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u8377\u9A6C\u53F2\u8BD7\u7684\u5386\u53F2\u80CC\u666F" },
    { id: "a34", name: "\u7F57\u9A6C\u5171\u548C\u56FD\u5EFA\u7ACB", year: -509, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u7F57\u9A6C\u5171\u548C\u653F\u6CBB\u5F00\u59CB" },
    { id: "a35", name: "\u4E9A\u5386\u5C71\u5927\u4E1C\u5F81", year: -334, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u5E0C\u814A\u5316\u65F6\u4EE3\u7684\u5F00\u7AEF" },
    { id: "a36", name: "\u7F57\u9A6C\u5E1D\u56FD\u5EFA\u7ACB", year: -27, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u5C4B\u5927\u7EF4\u79F0\u5965\u53E4\u65AF\u90FD" },
    { id: "a37", name: "\u541B\u58EB\u5766\u4E01\u5821\u5EFA\u7ACB", year: 330, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u4E1C\u7F57\u9A6C\u5E1D\u56FD\u90FD\u57CE" },
    { id: "a38", name: "\u963F\u62C9\u4F2F\u5E1D\u56FD\u5EFA\u7ACB", year: 632, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u4F0A\u65AF\u5170\u52BF\u529B\u8FC5\u901F\u6269\u5F20" },
    { id: "a39", name: "\u5341\u5B57\u519B\u4E1C\u5F81", year: 1096, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u4E1C\u897F\u6587\u660E\u51B2\u7A81\u4E0E\u4EA4\u6D41" },
    { id: "a40", name: "\u6587\u827A\u590D\u5174", year: 1300, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u4EBA\u6587\u4E3B\u4E49\u89C9\u9192" },
    { id: "a41", name: "\u54E5\u4F26\u5E03\u5230\u8FBE\u7F8E\u6D32", year: 1492, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u5927\u822A\u6D77\u65F6\u4EE3" },
    { id: "a42", name: "\u82F1\u56FD\u5DE5\u4E1A\u9769\u547D", year: 1760, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u673A\u5668\u751F\u4EA7\u65F6\u4EE3\u5230\u6765" },
    { id: "a43", name: "\u6CD5\u56FD\u5927\u9769\u547D", year: 1789, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u81EA\u7531\u3001\u5E73\u7B49\u3001\u535A\u7231" },
    { id: "a44", name: "\u7B2C\u4E00\u6B21\u4E16\u754C\u5927\u6218", year: 1914, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u5168\u7403\u6027\u6218\u4E89" },
    { id: "a45", name: "\u7B2C\u4E8C\u6B21\u4E16\u754C\u5927\u6218", year: 1939, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u53CD\u6CD5\u897F\u65AF\u6218\u4E89" },
    { id: "a46", name: "\u8054\u5408\u56FD\u6210\u7ACB", year: 1945, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u6218\u540E\u56FD\u9645\u79E9\u5E8F" },
    { id: "a47", name: "\u4E2D\u56FD\u52A0\u5165\u4E16\u754C\u8D38\u6613\u7EC4\u7EC7", year: 2001, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u4E2D\u56FD\u6DF1\u5EA6\u878D\u5165\u5168\u7403\u5316" }
  ];

  // ../frontend/data/map_landmarks.json
  var map_landmarks_default = [
    { id: "m01", name: "\u957F\u5B89", modern: "\u897F\u5B89", x: 700, y: 255, era: "\u968B\u5510", note: "\u5341\u4E09\u671D\u53E4\u90FD\uFF0C\u4E1D\u7EF8\u4E4B\u8DEF\u4E1C\u65B9\u8D77\u70B9", fact: "\u5510\u4EE3\u957F\u5B89\u57CE\u9762\u79EF\u7EA6 84 \u5E73\u65B9\u516C\u91CC\uFF0C\u662F\u5F53\u65F6\u4E16\u754C\u6700\u5927\u57CE\u5E02\u4E4B\u4E00\u3002" },
    { id: "m02", name: "\u6D1B\u9633", modern: "\u6D1B\u9633", x: 728, y: 266, era: "\u738B\u671D\u4E0E\u653F\u6CBB\u53F2", note: "\u6CB3\u6D1B\u4E4B\u95F4\uFF0C\u5341\u4E09\u671D\u53E4\u90FD", fact: "\u6D1B\u9633\u662F\u4E1C\u6C49\u3001\u66F9\u9B4F\u3001\u5317\u9B4F\u3001\u968B\u5510\u7B49\u738B\u671D\u7684\u90FD\u57CE\u3002" },
    { id: "m03", name: "\u5317\u4EAC", modern: "\u5317\u4EAC", x: 765, y: 210, era: "\u660E\u6E05", note: "\u5143\u660E\u6E05\u90FD\u57CE\uFF0C\u4E2D\u8F74\u7EBF\u4E4B\u57CE", fact: "\u7D2B\u7981\u57CE\u5EFA\u6210\u4E8E\u660E\u6C38\u4E50\u5341\u516B\u5E74\uFF081420\uFF09\u3002" },
    { id: "m04", name: "\u5357\u4EAC", modern: "\u5357\u4EAC", x: 776, y: 300, era: "\u660E\u6E05", note: "\u516D\u671D\u53E4\u90FD\uFF0C\u660E\u521D\u5E94\u5929", fact: "\u660E\u592A\u7956\u6731\u5143\u748B\u5B9A\u90FD\u5E94\u5929\uFF0C\u540E\u6539\u79F0\u5357\u4EAC\u3002" },
    { id: "m05", name: "\u676D\u5DDE", modern: "\u676D\u5DDE", x: 790, y: 324, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u5357\u5B8B\u4E34\u5B89\uFF0C\u897F\u6E56\u70DF\u96E8", fact: "\u5357\u5B8B\u4EE5\u4E34\u5B89\u4E3A\u884C\u5728\uFF0C\u676D\u5DDE\u6210\u4E3A\u653F\u6CBB\u7ECF\u6D4E\u4E2D\u5FC3\u3002" },
    { id: "m06", name: "\u82CF\u5DDE", modern: "\u82CF\u5DDE", x: 796, y: 311, era: "\u660E\u6E05", note: "\u5434\u95E8\u70DF\u6C34\uFF0C\u56ED\u6797\u7532\u5929\u4E0B", fact: "\u82CF\u5DDE\u53E4\u5178\u56ED\u6797\u88AB\u5217\u5165\u4E16\u754C\u6587\u5316\u9057\u4EA7\u3002" },
    { id: "m07", name: "\u6210\u90FD", modern: "\u6210\u90FD", x: 673, y: 300, era: "\u5148\u79E6", note: "\u4E09\u661F\u5806\u3001\u91D1\u6C99\u4E0E\u5929\u5E9C\u4E4B\u56FD", fact: "\u6210\u90FD\u5E73\u539F\u7684\u90FD\u6C5F\u5830\u4F7F\u8700\u5730\u6210\u4E3A\u201C\u5929\u5E9C\u4E4B\u56FD\u201D\u3002" },
    { id: "m08", name: "\u6566\u714C", modern: "\u6566\u714C", x: 612, y: 238, era: "\u968B\u5510", note: "\u534E\u620E\u6240\u4EA4\uFF0C\u83AB\u9AD8\u7A9F\u58C1\u753B", fact: "\u83AB\u9AD8\u7A9F\u4FDD\u5B58\u4E86\u516C\u5143 4 \u81F3 14 \u4E16\u7EAA\u7684\u58C1\u753B\u548C\u5851\u50CF\u3002" },
    { id: "m09", name: "\u8D64\u58C1", modern: "\u54B8\u5B81", x: 725, y: 315, era: "\u79E6\u6C49", note: "\u8D64\u58C1\u4E4B\u6218\uFF0C\u4E09\u5206\u5929\u4E0B", fact: "\u8D64\u58C1\u4E4B\u6218\u53D1\u751F\u5728\u4E1C\u6C49\u5EFA\u5B89\u5341\u4E09\u5E74\uFF08208\uFF09\u3002" },
    { id: "m10", name: "\u66F2\u961C", modern: "\u66F2\u961C", x: 750, y: 253, era: "\u5148\u79E6", note: "\u5B54\u5B50\u6545\u91CC\uFF0C\u793C\u4E50\u6E90\u5934", fact: "\u66F2\u961C\u5B54\u5E99\u4E0E\u5B54\u5E9C\u3001\u5B54\u6797\u5E76\u79F0\u201C\u4E09\u5B54\u201D\u3002" },
    { id: "m11", name: "\u5F00\u5C01", modern: "\u5F00\u5C01", x: 740, y: 275, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u4E1C\u4EAC\u68A6\u534E\uFF0C\u5317\u5B8B\u6C74\u4EAC", fact: "\u300A\u6E05\u660E\u4E0A\u6CB3\u56FE\u300B\u63CF\u7ED8\u4E86\u5317\u5B8B\u4E1C\u4EAC\u6C74\u6881\u7684\u5E02\u4E95\u751F\u6D3B\u3002" },
    { id: "m12", name: "\u6CC9\u5DDE", modern: "\u6CC9\u5DDE", x: 790, y: 355, era: "\u5B8B\u8FBD\u91D1\u5143", note: "\u523A\u6850\u6E2F\uFF0C\u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF", fact: "\u6CC9\u5DDE\u5728\u5B8B\u5143\u65F6\u671F\u662F\u4E16\u754C\u91CD\u8981\u7684\u6D77\u6D0B\u8D38\u6613\u6E2F\u53E3\u3002" },
    { id: "m13", name: "\u5E7F\u5DDE", modern: "\u5E7F\u5DDE", x: 758, y: 375, era: "\u8FD1\u73B0\u4EE3", note: "\u5343\u5E74\u5546\u90FD\uFF0C\u901A\u6D77\u95E8\u6237", fact: "\u5E7F\u5DDE\u662F\u6D77\u4E0A\u4E1D\u7EF8\u4E4B\u8DEF\u7684\u91CD\u8981\u6E2F\u53E3\u3002" },
    { id: "m14", name: "\u62C9\u8428", modern: "\u62C9\u8428", x: 607, y: 300, era: "\u968B\u5510", note: "\u9AD8\u539F\u5723\u57CE\uFF0C\u5E03\u8FBE\u62C9\u5BAB", fact: "\u5E03\u8FBE\u62C9\u5BAB\u59CB\u5EFA\u4E8E\u516C\u5143 7 \u4E16\u7EAA\u5410\u8543\u738B\u671D\u65F6\u671F\u3002" },
    { id: "m15", name: "\u957F\u57CE", modern: "\u4E07\u91CC\u957F\u57CE", x: 730, y: 220, era: "\u79E6\u6C49", note: "\u519C\u8015\u4E0E\u8349\u539F\u7684\u8FB9\u754C", fact: "\u957F\u57CE\u5E76\u975E\u4E00\u6761\u7EBF\uFF0C\u800C\u662F\u5386\u4EE3\u4FEE\u7B51\u7684\u9632\u5FA1\u4F53\u7CFB\u3002" },
    { id: "m16", name: "\u79E6\u59CB\u7687\u9675", modern: "\u897F\u5B89\u4E34\u6F7C", x: 689, y: 272, era: "\u79E6\u6C49", note: "\u5175\u9A6C\u4FD1\uFF0C\u5730\u4E0B\u519B\u56E2", fact: "\u79E6\u59CB\u7687\u9675\u5175\u9A6C\u4FD1\u88AB\u8A89\u4E3A\u201C\u4E16\u754C\u7B2C\u516B\u5927\u5947\u8FF9\u201D\u3002" },
    { id: "m17", name: "\u6BB7\u589F", modern: "\u5B89\u9633", x: 735, y: 250, era: "\u5148\u79E6", note: "\u7532\u9AA8\u6587\u7684\u6545\u4E61", fact: "\u6BB7\u589F\u51FA\u571F\u7684\u7532\u9AA8\u6587\u662F\u76EE\u524D\u6240\u89C1\u6700\u65E9\u6210\u4F53\u7CFB\u7684\u6C49\u5B57\u3002" },
    { id: "m18", name: "\u826F\u6E1A\u53E4\u57CE", modern: "\u676D\u5DDE\u4F59\u676D", x: 786, y: 320, era: "\u5148\u79E6", note: "\u4E94\u5343\u5E74\u6587\u660E\u5B9E\u8BC1", fact: "\u826F\u6E1A\u53E4\u57CE\u9057\u5740\u5C55\u73B0\u4E86\u8DDD\u4ECA\u7EA6 5000 \u5E74\u7684\u65E9\u671F\u56FD\u5BB6\u5F62\u6001\u3002" },
    { id: "m19", name: "\u4E09\u661F\u5806", modern: "\u5E7F\u6C49", x: 660, y: 308, era: "\u5148\u79E6", note: "\u9752\u94DC\u9762\u5177\uFF0C\u53E4\u8700\u6587\u660E", fact: "\u4E09\u661F\u5806\u9057\u5740\u51FA\u571F\u4E86\u9752\u94DC\u795E\u6811\u3001\u9EC4\u91D1\u9762\u5177\u7B49\u73CD\u8D35\u6587\u7269\u3002" },
    { id: "m20", name: "\u5927\u6CB3\u6751", modern: "\u90D1\u5DDE", x: 721, y: 270, era: "\u5148\u79E6", note: "\u5F69\u9676\u4E0A\u7684\u661F\u8C61", fact: "\u5927\u6CB3\u6751\u9057\u5740\u51FA\u571F\u5F69\u9676\u4E0A\u7ED8\u6709\u592A\u9633\u7EB9\u7B49\u56FE\u6848\u3002" },
    { id: "m21", name: "\u96C5\u5178", modern: "\u96C5\u5178", x: 530, y: 292, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u6C11\u4E3B\u7684\u6447\u7BEE\uFF0C\u5E15\u7279\u519C\u795E\u5E99", fact: "\u96C5\u5178\u536B\u57CE\u662F\u53E4\u5E0C\u814A\u6587\u660E\u7684\u8C61\u5F81\u3002" },
    { id: "m22", name: "\u7F57\u9A6C", modern: "\u7F57\u9A6C", x: 492, y: 292, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u6761\u6761\u5927\u8DEF\u901A\u7F57\u9A6C", fact: "\u7F57\u9A6C\u6597\u517D\u573A\u5EFA\u4E8E\u516C\u5143 1 \u4E16\u7EAA\u3002" },
    { id: "m23", name: "\u541B\u58EB\u5766\u4E01\u5821", modern: "\u4F0A\u65AF\u5766\u5E03\u5C14", x: 555, y: 288, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u4E1C\u7F57\u9A6C\u5E1D\u56FD\u5343\u5E74\u90FD\u57CE", fact: "\u541B\u58EB\u5766\u4E01\u5821\u627C\u5B88\u535A\u65AF\u666E\u9C81\u65AF\u6D77\u5CE1\u3002" },
    { id: "m24", name: "\u4E9A\u5386\u5C71\u5927\u6E2F", modern: "\u4E9A\u5386\u5C71\u5927", x: 548, y: 348, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u5730\u4E2D\u6D77\u706F\u5854\u4E0E\u56FE\u4E66\u9986", fact: "\u4E9A\u5386\u5C71\u5927\u706F\u5854\u662F\u53E4\u4EE3\u4E16\u754C\u4E03\u5927\u5947\u8FF9\u4E4B\u4E00\u3002" },
    { id: "m25", name: "\u5F00\u7F57", modern: "\u5F00\u7F57", x: 545, y: 356, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u5C3C\u7F57\u6CB3\u7554\uFF0C\u91D1\u5B57\u5854\u7FA4", fact: "\u5409\u8428\u91D1\u5B57\u5854\u7FA4\u4F4D\u4E8E\u5F00\u7F57\u897F\u5357\u7684\u5409\u8428\u9AD8\u539F\u3002" },
    { id: "m26", name: "\u5DF4\u6BD4\u4F26", modern: "\u5DF4\u683C\u8FBE\u9644\u8FD1", x: 592, y: 322, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u7A7A\u4E2D\u82B1\u56ED\u4E0E\u6954\u5F62\u6587\u5B57", fact: "\u300A\u6C49\u8C1F\u62C9\u6BD4\u6CD5\u5178\u300B\u662F\u53E4\u5DF4\u6BD4\u4F26\u8457\u540D\u7684\u6210\u6587\u6CD5\u3002" },
    { id: "m27", name: "\u6CE2\u65AF\u6CE2\u5229\u65AF", modern: "\u8BBE\u62C9\u5B50\u9644\u8FD1", x: 618, y: 326, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u963F\u5951\u7F8E\u5C3C\u5FB7\u738B\u671D\u793C\u4EEA\u90FD\u57CE", fact: "\u6CE2\u65AF\u6CE2\u5229\u65AF\u9057\u5740\u53EF\u89C1\u4E07\u56FD\u95E8\u4E0E\u767E\u67F1\u5BAB\u3002" },
    { id: "m28", name: "\u8036\u8DEF\u6492\u51B7", modern: "\u8036\u8DEF\u6492\u51B7", x: 565, y: 338, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u4E09\u5927\u5B97\u6559\u5723\u57CE", fact: "\u8036\u8DEF\u6492\u51B7\u8001\u57CE\u540C\u65F6\u662F\u72B9\u592A\u6559\u3001\u57FA\u7763\u6559\u548C\u4F0A\u65AF\u5170\u6559\u5723\u5730\u3002" },
    { id: "m29", name: "\u7279\u6D1B\u4F0A", modern: "\u571F\u8033\u5176\u5E0C\u8428\u5229\u514B", x: 540, y: 300, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u6728\u9A6C\u4E0E\u8377\u9A6C\u53F2\u8BD7", fact: "\u7279\u6D1B\u4F0A\u6218\u4E89\u662F\u8377\u9A6C\u53F2\u8BD7\u300A\u4F0A\u5229\u4E9A\u7279\u300B\u7684\u80CC\u666F\u3002" },
    { id: "m30", name: "\u514B\u91CC\u7279\u5C9B", modern: "\u514B\u91CC\u7279", x: 530, y: 322, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u7C73\u8BFA\u65AF\u6587\u660E\uFF0C\u8FF7\u5BAB\u4F20\u8BF4", fact: "\u514B\u8BFA\u7D22\u65AF\u5BAB\u4E0E\u7C73\u8BFA\u65AF\u6587\u660E\u5BC6\u5207\u76F8\u5173\u3002" },
    { id: "m31", name: "\u4F26\u6566", modern: "\u4F26\u6566", x: 448, y: 268, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u5DE5\u4E1A\u9769\u547D\u4E0E\u8BAE\u4F1A\u4E4B\u6BCD", fact: "\u4F26\u6566\u5927\u82F1\u535A\u7269\u9986\u6536\u85CF\u4E86\u5927\u91CF\u4E16\u754C\u6587\u660E\u6587\u7269\u3002" },
    { id: "m32", name: "\u5DF4\u9ECE", modern: "\u5DF4\u9ECE", x: 465, y: 288, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u542F\u8499\u8FD0\u52A8\u4E0E\u5362\u6D6E\u5BAB", fact: "\u5362\u6D6E\u5BAB\u662F\u4E16\u754C\u8457\u540D\u7684\u827A\u672F\u535A\u7269\u9986\u3002" },
    { id: "m33", name: "\u67CF\u6797", modern: "\u67CF\u6797", x: 483, y: 268, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u52C3\u5170\u767B\u5821\u95E8\u4E0E\u8FD1\u73B0\u4EE3\u53F2", fact: "\u67CF\u6797\u5899\u4E8E 1989 \u5E74\u88AB\u63A8\u5012\u3002" },
    { id: "m34", name: "\u83AB\u65AF\u79D1", modern: "\u83AB\u65AF\u79D1", x: 532, y: 250, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u514B\u91CC\u59C6\u6797\u5BAB\u4E0E\u7EA2\u573A", fact: "\u83AB\u65AF\u79D1\u514B\u91CC\u59C6\u6797\u5BAB\u662F\u4FC4\u7F57\u65AF\u5386\u53F2\u4E0E\u653F\u6CBB\u4E2D\u5FC3\u3002" },
    { id: "m35", name: "\u5A01\u5C3C\u65AF", modern: "\u5A01\u5C3C\u65AF", x: 502, y: 300, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u6C34\u57CE\u4E0E\u5730\u4E2D\u6D77\u5546\u8DEF", fact: "\u5A01\u5C3C\u65AF\u662F\u6587\u827A\u590D\u5174\u65F6\u671F\u7684\u91CD\u8981\u5546\u4E1A\u4E0E\u827A\u672F\u4E2D\u5FC3\u3002" },
    { id: "m36", name: "\u4F5B\u7F57\u4F26\u8428", modern: "\u4F5B\u7F57\u4F26\u8428", x: 497, y: 306, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u6587\u827A\u590D\u5174\u7684\u6447\u7BEE", fact: "\u4F46\u4E01\u3001\u8FBE\xB7\u82AC\u5947\u3001\u7C73\u5F00\u6717\u57FA\u7F57\u90FD\u4E0E\u4F5B\u7F57\u4F26\u8428\u6709\u5173\u3002" },
    { id: "m37", name: "\u7EBD\u7EA6", modern: "\u7EBD\u7EA6", x: 300, y: 286, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u81EA\u7531\u5973\u795E\u4E0E\u6469\u5929\u5927\u697C", fact: "\u81EA\u7531\u5973\u795E\u50CF\u4E8E 1886 \u5E74\u843D\u6210\u3002" },
    { id: "m38", name: "\u534E\u76DB\u987F", modern: "\u534E\u76DB\u987F", x: 290, y: 300, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u7F8E\u56FD\u9996\u90FD\u4E0E\u56FD\u4F1A\u5C71", fact: "\u534E\u76DB\u987F\u54E5\u4F26\u6BD4\u4E9A\u7279\u533A\u4E8E 1790 \u5E74\u8BBE\u7ACB\u3002" },
    { id: "m39", name: "\u58A8\u897F\u54E5\u57CE", modern: "\u58A8\u897F\u54E5\u57CE", x: 260, y: 356, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u7279\u8BFA\u5947\u8482\u7279\u5170\uFF0C\u963F\u5179\u7279\u514B", fact: "\u58A8\u897F\u54E5\u57CE\u5EFA\u7ACB\u5728\u963F\u5179\u7279\u514B\u90FD\u57CE\u7279\u8BFA\u5947\u8482\u7279\u5170\u9057\u5740\u4E0A\u3002" },
    { id: "m40", name: "\u9A6C\u4E18\u6BD4\u4E18", modern: "\u79D8\u9C81", x: 240, y: 430, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u5370\u52A0\u5C71\u57CE\uFF0C\u5929\u7A7A\u4E4B\u57CE", fact: "\u9A6C\u4E18\u6BD4\u4E18\u5750\u843D\u5728\u5B89\u7B2C\u65AF\u5C71\u8109\uFF0C\u6D77\u62D4\u7EA6 2430 \u7C73\u3002" },
    { id: "m41", name: "\u6492\u9A6C\u5C14\u7F55", modern: "\u4E4C\u5179\u522B\u514B\u65AF\u5766", x: 620, y: 288, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u4E1D\u7EF8\u4E4B\u8DEF\u4E0A\u7684\u660E\u73E0", fact: "\u6492\u9A6C\u5C14\u7F55\u662F\u5E16\u6728\u513F\u5E1D\u56FD\u90FD\u57CE\uFF0C\u4EE5\u84DD\u8272\u5706\u9876\u5EFA\u7B51\u8457\u79F0\u3002" },
    { id: "m42", name: "\u5FB7\u91CC", modern: "\u5FB7\u91CC", x: 662, y: 342, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u83AB\u5367\u513F\u738B\u671D\u4E0E\u6CF0\u59EC\u9675", fact: "\u6CF0\u59EC\u9675\u4F4D\u4E8E\u963F\u683C\u62C9\uFF0C\u662F\u83AB\u5367\u513F\u7687\u5E1D\u6C99\u8D3E\u6C57\u4E3A\u7EAA\u5FF5\u738B\u540E\u4FEE\u5EFA\u3002" },
    { id: "m43", name: "\u5434\u54E5\u7A9F", modern: "\u67EC\u57D4\u5BE8", x: 756, y: 382, era: "\u4E16\u754C\u53E4\u4EE3", note: "\u9AD8\u68C9\u5E1D\u56FD\uFF0C\u77F3\u5BFA\u65E5\u51FA", fact: "\u5434\u54E5\u7A9F\u662F 12 \u4E16\u7EAA\u9AD8\u68C9\u5E1D\u56FD\u4FEE\u5EFA\u7684\u5370\u5EA6\u6559\u5BFA\u5E99\u3002" },
    { id: "m44", name: "\u4EAC\u90FD", modern: "\u4EAC\u90FD", x: 804, y: 288, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u5E73\u5B89\u4EAC\uFF0C\u5510\u98CE\u9057\u97F5", fact: "\u4EAC\u90FD\u4EFF\u6548\u5510\u4EE3\u957F\u5B89\u57CE\u5E03\u5C40\u5EFA\u8BBE\u3002" },
    { id: "m45", name: "\u5948\u826F", modern: "\u5948\u826F", x: 815, y: 300, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u5E73\u57CE\u4EAC\uFF0C\u4E1C\u5927\u5BFA", fact: "\u5948\u826F\u4E1C\u5927\u5BFA\u5927\u4F5B\u6BBF\u662F\u4E16\u754C\u6700\u5927\u7684\u6728\u6784\u5EFA\u7B51\u4E4B\u4E00\u3002" },
    { id: "m46", name: "\u597D\u671B\u89D2", modern: "\u5357\u975E", x: 560, y: 500, era: "\u4E16\u754C\u8FD1\u4EE3", note: "\u7ED5\u8FC7\u975E\u6D32\u901A\u5F80\u4E1C\u65B9", fact: "1488 \u5E74\u8FEA\u4E9A\u58EB\u5230\u8FBE\u597D\u671B\u89D2\u3002" },
    { id: "m47", name: "\u6089\u5C3C", modern: "\u6089\u5C3C", x: 818, y: 478, era: "\u4E16\u754C\u73B0\u4EE3", note: "\u5357\u534A\u7403\u7684\u888B\u9F20\u4E0E\u6B4C\u5267\u9662", fact: "\u6089\u5C3C\u6B4C\u5267\u9662\u4E8E 1973 \u5E74\u843D\u6210\u3002" }
  ];

  // src/local-services.js
  function createLocalServices({ query, countQuestions, normalizeQuestion, getQuestions }) {
    const STORAGE_KEY = "buhuihua_profiles_v2";
    const INTERVALS = [1, 3, 7, 14, 30];
    const RADAR = [
      ["\u53F2\u8109\u653F\u519B", ["\u738B\u671D\u4E0E\u653F\u6CBB\u53F2", "\u519B\u4E8B\u4E0E\u6218\u5F79\u53F2", "\u5236\u5EA6\u4E0E\u7ECF\u6D4E\u53F2"]],
      ["\u6587\u5B66\u8BD7\u8BCD", ["\u8BD7\u8BCD\u6B4C\u8D4B", "\u53E4\u7C4D\u4E0E\u4E2D\u5916\u540D\u8457", "\u6210\u8BED\u5178\u6545\u4E0E\u4FD7\u8BED"]],
      ["\u4EBA\u7269\u5730\u7406", ["\u4EBA\u7269\u751F\u5E73\u4E0E\u6807\u7B7E", "\u4EBA\u7269\u5173\u7CFB\u7F51", "\u5386\u53F2\u5730\u7406\u4E0E\u53E4\u4ECA\u5730\u540D"]],
      ["\u6587\u660E\u827A\u672F", ["\u4E16\u754C\u53F2\u4E0E\u4E2D\u5916\u5BF9\u7167", "\u5668\u7269\u6587\u7269\u4E0E\u4E66\u753B", "\u793E\u4F1A\u751F\u6D3B\u4E0E\u6C11\u4FD7"]],
      ["\u795E\u8BDD\u5F71\u6F2B", ["\u795E\u8BDD\u4E0E\u53F2\u8BD7\u4F20\u8BF4", "\u7ECF\u5178\u7535\u5F71\u4E0E\u52A8\u6F2B"]]
    ];
    const TOPICS = [
      { id: "three_kingdoms", name: "\u4E09\u56FD\u7FA4\u96C4\u5F55", desc: "\u66F9\u64CD\u3001\u5218\u5907\u3001\u5B59\u6743\u4E0E\u8D64\u58C1\u70FD\u706B", keywords: ["\u4E09\u56FD", "\u66F9\u64CD", "\u5218\u5907", "\u5B59\u6743", "\u8BF8\u845B\u4EAE", "\u8D64\u58C1"] },
      { id: "tang", name: "\u5927\u5510\u98CE\u534E", desc: "\u957F\u5B89\u6708\u8272\u3001\u8BD7\u9152\u4E0E\u4E07\u56FD\u6765\u671D", era: ["\u968B\u5510"] },
      { id: "myth", name: "\u8BF8\u795E\u4E0E\u53F2\u8BD7", desc: "\u5C71\u6D77\u5947\u8C2D\u4E0E\u795E\u8BDD\u4F20\u8BF4", category: ["\u795E\u8BDD\u4E0E\u53F2\u8BD7\u4F20\u8BF4"] },
      { id: "world", name: "\u4E16\u754C\u6587\u660E\u5DE1\u793C", desc: "\u4E24\u6CB3\u3001\u5730\u4E2D\u6D77\u3001\u5C3C\u7F57\u6CB3\u4E0E\u592A\u5E73\u6D0B", category: ["\u4E16\u754C\u53F2\u4E0E\u4E2D\u5916\u5BF9\u7167"] },
      { id: "screen", name: "\u94F6\u5E55\u4E0E\u4E8C\u6B21\u5143", desc: "\u5149\u5F71\u7559\u58F0\uFF0C\u52A8\u6F2B\u5DE1\u793C", category: ["\u7ECF\u5178\u7535\u5F71\u4E0E\u52A8\u6F2B"] },
      { id: "cold", name: "\u51B7\u77E5\u8BC6\u730E\u4EBA", desc: "\u6587\u7269\u56FE\u3001\u4E09\u7EBF\u7D22\u3001\u65F6\u95F4\u8F74\u4E0E\u6B63\u53F2\u8F9F\u8C23", q_type: ["image_guess", "three_clues", "fact_check", "odd_one_out"] }
    ];
    const SHOP = [
      { id: "title_three_kingdoms", type: "title", name: "\u4E09\u56FD\u901A", desc: "\u8C08\u7B11\u95F4\uFF0C\u6A2F\u6A79\u7070\u98DE\u70DF\u706D\u3002", cost: 120, value: "\u4E09\u56FD\u901A" },
      { id: "title_tang", type: "title", name: "\u76DB\u5510\u96C5\u58EB", desc: "\u957F\u5B89\u4E00\u7247\u6708\uFF0C\u4E07\u6237\u6363\u8863\u58F0\u3002", cost: 180, value: "\u76DB\u5510\u96C5\u58EB" },
      { id: "title_timeline", type: "title", name: "\u65F6\u95F4\u7EBF\u5927\u5E08", desc: "\u628A\u5386\u53F2\u653E\u56DE\u5B83\u8BE5\u5728\u7684\u4F4D\u7F6E\u3002", cost: 220, value: "\u65F6\u95F4\u7EBF\u5927\u5E08" },
      { id: "title_myth", type: "title", name: "\u8BF8\u795E\u5B66\u8005", desc: "\u5C71\u6D77\u4E4B\u95F4\uFF0C\u8BF8\u795E\u4F4E\u8BED\u3002", cost: 260, value: "\u8BF8\u795E\u5B66\u8005" },
      { id: "frame_jade", type: "frame", name: "\u9752\u7389\u5934\u50CF\u6846", desc: "\u6E29\u6DA6\u9752\u7389\uFF0C\u4E66\u5377\u6C14\u3002", cost: 150, value: "jade" },
      { id: "frame_gold", type: "frame", name: "\u938F\u91D1\u5934\u50CF\u6846", desc: "\u91D1\u7EBF\u7ED5\u6881\uFF0C\u529F\u540D\u5728\u671B\u3002", cost: 200, value: "gold" },
      { id: "frame_starlight", type: "frame", name: "\u661F\u8F89\u5934\u50CF\u6846", desc: "\u6765\u81EA\u661F\u9645\u6DF1\u84DD\u7684\u5FAE\u5149\u3002", cost: 240, value: "starlight" },
      { id: "badge_bronze", type: "badge", name: "\u9752\u94DC\u5FBD\u7AE0", desc: "\u9752\u94DC\u94F8\u53F2\uFF0C\u793C\u5668\u4E3A\u8BC1\u3002", cost: 80, value: "\u9752\u94DC\u5FBD\u7AE0" },
      { id: "badge_silk", type: "badge", name: "\u4E1D\u8DEF\u5370\u7AE0", desc: "\u9A7C\u94C3\u5411\u897F\uFF0C\u6587\u660E\u4EA4\u6C47\u3002", cost: 120, value: "\u4E1D\u8DEF\u5370\u7AE0" },
      { id: "seal_han", type: "seal", name: "\u5927\u6C49\u65F6\u4EE3\u5370\u7AE0", desc: "\u51FF\u7A7A\u897F\u57DF\uFF0C\u5C01\u72FC\u5C45\u80E5\u3002", cost: 100, value: "\u5927\u6C49\u65F6\u4EE3\u5370\u7AE0" },
      { id: "seal_tang", type: "seal", name: "\u5927\u5510\u65F6\u4EE3\u5370\u7AE0", desc: "\u4E07\u56FD\u6765\u671D\uFF0C\u8BD7\u9152\u98CE\u6D41\u3002", cost: 100, value: "\u5927\u5510\u65F6\u4EE3\u5370\u7AE0" },
      { id: "seal_myth", type: "seal", name: "\u795E\u8BDD\u65F6\u4EE3\u5370\u7AE0", desc: "\u8865\u5929\u5C04\u65E5\uFF0C\u9010\u9E7F\u6D2A\u8352\u3002", cost: 160, value: "\u795E\u8BDD\u65F6\u4EE3\u5370\u7AE0" }
    ];
    const isoNow = () => (/* @__PURE__ */ new Date()).toISOString();
    const plusDays = (days) => new Date(Date.now() + days * 864e5).toISOString();
    const response = (payload, status = 200) => new Response(JSON.stringify(payload), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
    const textResponse = (text) => new Response(text, {
      status: 200,
      headers: { "Content-Type": "text/markdown; charset=utf-8" }
    });
    const hashPin = (pin) => {
      let hash = 2166136261;
      for (const char of String(pin || "")) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
      }
      return String(hash >>> 0);
    };
    const defaultStore = () => ({
      accounts: [],
      attempts: {},
      wrong: {},
      favorites: {},
      notes: {},
      campaign: {},
      collection: {},
      achievements: {},
      daily: {},
      nextAccount: 1,
      nextNote: 1,
      nextCollection: 1
    });
    const load = () => {
      try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
        if (data && Array.isArray(data.accounts)) return data;
      } catch (_) {
      }
      return defaultStore();
    };
    let store = load();
    const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    const publicAccount = (account) => {
      const copy = { ...account };
      const hasPin = Boolean(copy.pin_hash);
      delete copy.pin_hash;
      copy.has_pin = hasPin;
      return copy;
    };
    const withCounts = (account) => {
      const id = account.account_id;
      return {
        ...publicAccount(account),
        wrong: Object.keys(store.wrong[id] || {}).length,
        favorites: Object.keys(store.favorites[id] || {}).length,
        notes: (store.notes[id] || []).length
      };
    };
    const ensureDefault = () => {
      if (!store.accounts.length) {
        store.accounts.push({
          account_id: "default",
          username: "default",
          nickname: "\u8BBF\u5BA2",
          avatar_emoji: "\u{1F9D1}\u200D\u{1F393}",
          avatar_style: "default",
          title: "\u521D\u5165\u53F2\u9014",
          pin_hash: "",
          coins: 120,
          xp: 0,
          level: 1,
          streak_days: 0,
          created_at: isoNow(),
          last_login_at: isoNow()
        });
        save();
      }
      return store.accounts[0];
    };
    const findAccount = (id) => store.accounts.find((item) => item.account_id === id);
    const touchLogin = (account) => {
      const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const last = (account.last_login_at || "").slice(0, 10);
      if (last !== today) {
        const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
        account.streak_days = last === yesterday ? (account.streak_days || 0) + 1 : 1;
      }
      account.last_login_at = isoNow();
      save();
    };
    const award = (account, coins, xp) => {
      account.coins = (account.coins || 0) + coins;
      account.xp = (account.xp || 0) + xp;
      account.level = 1 + Math.floor((account.xp || 0) / 200);
      save();
    };
    const topicCount = async (topic) => {
      const clauses = [];
      const values = [];
      if (topic.keywords) {
        const parts = [];
        for (const keyword of topic.keywords) {
          parts.push("(question LIKE ? OR options_json LIKE ? OR explanation LIKE ?)");
          const pattern = `%${keyword}%`;
          values.push(pattern, pattern, pattern);
        }
        clauses.push(`(${parts.join(" OR ")})`);
      }
      for (const [key, column] of [["category", "category_l1"], ["era", "era"], ["q_type", "q_type"]]) {
        if (topic[key]) {
          clauses.push(`${column} IN (${topic[key].map(() => "?").join(",")})`);
          values.push(...topic[key]);
        }
      }
      const where = clauses.length ? ` AND ${clauses.join(" AND ")}` : "";
      const result = await query(`SELECT COUNT(*) AS count FROM questions WHERE status=1${where}`, values);
      return Number(result.values?.[0]?.count || 0);
    };
    const topics = async () => {
      const result = [];
      for (const topic of TOPICS) {
        const count = await topicCount(topic);
        result.push({ id: topic.id, name: topic.name, desc: topic.desc, count, available: count > 0 });
      }
      return result;
    };
    const radar = (accountId) => {
      const attempts = store.attempts[accountId] || [];
      const dimensions = RADAR.map(([name, categories]) => {
        const subset = attempts.filter((item) => categories.includes(item.category_l1));
        const correct = subset.filter((item) => item.is_correct).length;
        const distinct = new Set(subset.map((item) => item.question_id)).size;
        const recent = subset.slice(-30);
        const recentAccuracy = recent.length ? recent.filter((item) => item.is_correct).length / recent.length : 0;
        const accuracy = subset.length ? correct / subset.length : 0;
        const score = subset.length ? Math.round(100 * (0.65 * accuracy + 0.2 * Math.min(1, distinct / 50) + 0.15 * recentAccuracy)) : 0;
        return {
          name,
          score,
          attempts: subset.length,
          correct,
          accuracy: Math.round(accuracy * 100),
          recent_accuracy: Math.round(recentAccuracy * 100),
          coverage: Math.round(Math.min(1, distinct / 50) * 100),
          explored: subset.length > 0
        };
      });
      const dynastyMap = {};
      const typeMap = {};
      for (const item of attempts) {
        for (const [map, key] of [[dynastyMap, item.dynasty || "\u672A\u77E5"], [typeMap, item.q_type || "\u672A\u77E5"]]) {
          const entry = map[key] || (map[key] = { name: key, attempts: 0, correct: 0 });
          entry.attempts += 1;
          entry.correct += item.is_correct ? 1 : 0;
        }
      }
      const sortItems = (map) => Object.values(map).map((item) => ({
        ...item,
        accuracy: item.attempts ? Math.round(item.correct / item.attempts * 100) : 0
      })).sort((a, b) => b.attempts - a.attempts || b.accuracy - a.accuracy);
      const explored = dimensions.filter((item) => item.explored);
      const unexplored = dimensions.filter((item) => !item.explored);
      const weak = (explored.length ? [...explored].sort((a, b) => a.score - b.score) : unexplored).slice(0, 2);
      let diagnosis = "\u5C1A\u672A\u5F00\u59CB\u7B54\u9898\u3002\u5148\u53BB\u5B8C\u6210\u4E00\u5C40\u65F6\u7A7A\u95EF\u5173\uFF0C\u4E94\u7EF4\u80FD\u529B\u56FE\u4F1A\u81EA\u52A8\u751F\u957F\u3002";
      if (explored.length) {
        diagnosis = "\u5F53\u524D\u6700\u9700\u8865\u5F3A\uFF1A" + weak.map((item) => `\u300C${item.name}\u300D${item.explored ? `${item.score} \u5206\uFF08\u6B63\u786E\u7387 ${item.accuracy}%\uFF09` : "\u5C1A\u672A\u63A2\u7D22"}`).join("\uFF1B") + "\u3002\u5EFA\u8BAE\u4ECE\u5F85\u590D\u4E60\u9519\u9898\u548C\u8BE5\u7EF4\u5EA6\u5F00\u59CB\u3002";
      }
      return {
        radar: dimensions,
        dynasties: sortItems(dynastyMap),
        q_types: sortItems(typeMap),
        weak,
        diagnosis,
        total_attempts: attempts.length,
        total_correct: attempts.filter((item) => item.is_correct).length
      };
    };
    const overview = async (accountId) => {
      const account = findAccount(accountId);
      if (!account) throw new Error("\u8D26\u53F7\u4E0D\u5B58\u5728");
      const wrong = store.wrong[accountId] || {};
      const favorites = store.favorites[accountId] || {};
      const notes = store.notes[accountId] || [];
      const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      return {
        account: {
          ...withCounts(account),
          wrong: Object.keys(wrong).length,
          favorites: Object.keys(favorites).length,
          notes: notes.length
        },
        radar: radar(accountId),
        due_wrong: Object.values(wrong).filter((item) => item.next_review_at <= isoNow()).length,
        wrong_total: Object.keys(wrong).length,
        favorites: Object.keys(favorites).length,
        notes_count: notes.length,
        campaign: store.campaign[accountId] || [],
        collection: store.collection[accountId] || [],
        achievements: store.achievements[accountId] || [],
        shop: SHOP,
        daily_done: store.daily[accountId]?.[today] || null,
        topics: await topics()
      };
    };
    const attachQuestions = async (rows) => {
      const ids = rows.map((row) => row.question_id).filter(Boolean);
      const questions = ids.length ? await getQuestions(ids) : [];
      const byId = Object.fromEntries(questions.map((question) => [question.id, question]));
      return rows.map((row) => ({ ...row, question: byId[row.question_id] || null }));
    };
    const ensurePin = (account, pin) => !account.pin_hash || account.pin_hash === hashPin(pin);
    const handleAccount = async (url, init, id) => {
      const path = url.pathname;
      const method = (init?.method || "GET").toUpperCase();
      const account = findAccount(id);
      if (!account) return response({ detail: "\u8D26\u53F7\u4E0D\u5B58\u5728" }, 404);
      const body = init?.body ? JSON.parse(init.body) : {};
      if (path === "/api/accounts" && method === "GET") {
        return response({ accounts: store.accounts.map(withCounts) });
      }
      if (path === "/api/accounts/import" && method === "POST") {
        const created = {
          ...body.account,
          account_id: "u" + Math.random().toString(16).slice(2, 14),
          pin_hash: "",
          created_at: isoNow(),
          last_login_at: isoNow()
        };
        delete created.has_pin;
        store.accounts.push(created);
        const tableAliases = {
          attempts: "account_attempts",
          wrong: "account_wrong_book",
          favorites: "account_favorites",
          notes: "account_notes",
          campaign: "account_campaign",
          collection: "account_collection",
          achievements: "account_achievements",
          daily: "account_daily"
        };
        for (const [table, alias] of Object.entries(tableAliases)) {
          const rows = body.tables?.[table] || body.tables?.[alias];
          if (!rows) continue;
          if (table === "attempts") store.attempts[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
          if (table === "wrong") store.wrong[created.account_id] = Object.fromEntries(rows.map((item) => [item.question_id, { ...item, account_id: created.account_id }]));
          if (table === "favorites") store.favorites[created.account_id] = Object.fromEntries(rows.map((item) => [item.question_id, { ...item, account_id: created.account_id }]));
          if (table === "notes") store.notes[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
          if (table === "campaign") store.campaign[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
          if (table === "collection") store.collection[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
          if (table === "achievements") store.achievements[created.account_id] = rows.map((item) => ({ ...item, account_id: created.account_id }));
          if (table === "daily") store.daily[created.account_id] = Object.fromEntries(rows.map((item) => [item.date, { ...item, account_id: created.account_id }]));
        }
        save();
        return response({ account: withCounts(created) });
      }
      if (path === "/api/accounts" && method === "POST") {
        const created = {
          account_id: "u" + Math.random().toString(16).slice(2, 14),
          username: body.username || "u" + Date.now(),
          nickname: String(body.nickname || "").trim(),
          avatar_emoji: body.avatar_emoji || "\u{1F9D1}\u200D\u{1F393}",
          avatar_style: "default",
          title: "\u521D\u5165\u53F2\u9014",
          pin_hash: body.pin ? hashPin(body.pin) : "",
          coins: 120,
          xp: 0,
          level: 1,
          streak_days: 0,
          created_at: isoNow(),
          last_login_at: isoNow()
        };
        if (!created.nickname) return response({ detail: "\u6635\u79F0\u4E0D\u80FD\u4E3A\u7A7A" }, 400);
        store.accounts.push(created);
        save();
        return response({ account: withCounts(created) });
      }
      if (path === `/api/accounts/${id}` && method === "GET") {
        touchLogin(account);
        return response({ account: withCounts(account) });
      }
      if (path === `/api/accounts/${id}` && method === "PATCH") {
        for (const key of ["nickname", "avatar_emoji", "avatar_style", "title"]) {
          if (body[key] !== void 0) account[key] = body[key];
        }
        if (body.pin !== void 0) account.pin_hash = body.pin ? hashPin(body.pin) : "";
        save();
        return response({ account: withCounts(account) });
      }
      if (path === `/api/accounts/${id}` && method === "DELETE") {
        if (store.accounts.length <= 1) return response({ detail: "\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u8D26\u53F7" }, 400);
        store.accounts = store.accounts.filter((item) => item.account_id !== id);
        for (const table of ["attempts", "wrong", "favorites", "notes", "campaign", "collection", "achievements", "daily"]) {
          delete store[table][id];
        }
        save();
        return response({ ok: true });
      }
      if (path === `/api/accounts/${id}/reset` && method === "POST") {
        for (const table of ["attempts", "wrong", "favorites", "notes", "campaign", "collection", "achievements", "daily"]) {
          store[table][id] = table === "attempts" || table === "notes" || table === "campaign" || table === "collection" || table === "achievements" ? [] : {};
        }
        account.coins = 120;
        account.xp = 0;
        account.level = 1;
        account.streak_days = 0;
        account.title = "\u521D\u5165\u53F2\u9014";
        account.avatar_style = "default";
        save();
        return response({ account: withCounts(account) });
      }
      if (path === `/api/accounts/${id}/verify-pin` && method === "POST") {
        return response({ ok: ensurePin(account, body.pin) });
      }
      if (path === `/api/accounts/${id}/overview` && method === "GET") {
        return response(await overview(id));
      }
      if (path === `/api/accounts/${id}/radar` && method === "GET") {
        return response(radar(id));
      }
      if (path === `/api/accounts/${id}/attempts` && method === "POST") {
        const item = {
          question_id: body.question_id,
          category_l1: body.category_l1 || "",
          dynasty: body.dynasty || "",
          q_type: body.q_type || "",
          is_correct: Boolean(body.is_correct),
          elapsed_ms: Number(body.elapsed_ms || 0),
          created_at: isoNow()
        };
        (store.attempts[id] || (store.attempts[id] = [])).push(item);
        const wrong = store.wrong[id] || (store.wrong[id] = {});
        if (item.is_correct) {
          const existing = wrong[item.question_id];
          if (existing) {
            const nextStage = Number(existing.stage || 0) + 1;
            if (nextStage >= INTERVALS.length) delete wrong[item.question_id];
            else {
              existing.stage = nextStage;
              existing.next_review_at = plusDays(INTERVALS[nextStage]);
            }
          }
          award(account, 2, 12);
        } else {
          const existing = wrong[item.question_id];
          if (existing) {
            existing.wrong_count = (existing.wrong_count || 1) + 1;
            existing.stage = 0;
            existing.next_review_at = plusDays(1);
            existing.last_wrong_at = isoNow();
          } else {
            wrong[item.question_id] = {
              question_id: item.question_id,
              category_l1: item.category_l1,
              dynasty: item.dynasty,
              q_type: item.q_type,
              wrong_count: 1,
              stage: 0,
              next_review_at: plusDays(1),
              last_wrong_at: isoNow()
            };
          }
          award(account, 0, 2);
        }
        save();
        return response({ account: { ...withCounts(account), reward: { xp: item.is_correct ? 12 : 2, coins: item.is_correct ? 2 : 0 } } });
      }
      if (path === `/api/accounts/${id}/wrong` && method === "GET") {
        const dueOnly = url.searchParams.get("due_only") === "true";
        const rows = Object.values(store.wrong[id] || {}).filter((item) => !dueOnly || item.next_review_at <= isoNow());
        return response({ items: await attachQuestions(rows) });
      }
      if (path === `/api/accounts/${id}/wrong` && method === "POST") {
        const wrong = store.wrong[id] || (store.wrong[id] = {});
        const existing = wrong[body.question_id];
        if (existing) {
          existing.wrong_count = (existing.wrong_count || 1) + 1;
          existing.stage = 0;
          existing.next_review_at = plusDays(1);
        } else {
          wrong[body.question_id] = {
            question_id: body.question_id,
            category_l1: body.category_l1 || "",
            dynasty: body.dynasty || body.era || "",
            q_type: body.q_type || "",
            wrong_count: 1,
            stage: 0,
            next_review_at: plusDays(1),
            last_wrong_at: isoNow()
          };
        }
        save();
        return response({ ok: true, question_id: body.question_id });
      }
      if (path === `/api/accounts/${id}/favorites` && method === "GET") {
        return response({ items: await attachQuestions(Object.values(store.favorites[id] || {})) });
      }
      const favoriteMatch = path.match(/^\/api\/accounts\/([^/]+)\/favorites\/([^/]+)$/);
      if (favoriteMatch) {
        const favoriteId = decodeURIComponent(favoriteMatch[2]);
        const favorites = store.favorites[id] || (store.favorites[id] = {});
        if (method === "POST") {
          favorites[favoriteId] = { question_id: favoriteId, created_at: isoNow() };
          save();
          return response({ ok: true, question_id: favoriteId, favorited: true });
        }
        if (method === "DELETE") {
          delete favorites[favoriteId];
          save();
          return response({ ok: true, question_id: favoriteId, favorited: false });
        }
      }
      if (path === `/api/accounts/${id}/notes` && method === "GET") {
        const keyword = url.searchParams.get("q") || "";
        const rows = (store.notes[id] || []).filter((note) => !keyword || note.content.includes(keyword));
        const withQuestions = await attachQuestions(rows);
        return response({ items: rows.map((row, index) => ({ note: row, question: withQuestions[index]?.question || null })) });
      }
      if (path === `/api/accounts/${id}/notes` && method === "POST") {
        const note = {
          id: store.nextNote++,
          account_id: id,
          question_id: body.question_id || "",
          content: String(body.content || "").trim(),
          created_at: isoNow(),
          updated_at: isoNow()
        };
        (store.notes[id] || (store.notes[id] = [])).push(note);
        save();
        return response({ note });
      }
      const noteMatch = path.match(/^\/api\/accounts\/([^/]+)\/notes\/(\d+)$/);
      if (noteMatch) {
        const noteId = Number(noteMatch[2]);
        const notes = store.notes[id] || [];
        const note = notes.find((item) => Number(item.id) === noteId);
        if (!note) return response({ detail: "\u7B14\u8BB0\u4E0D\u5B58\u5728" }, 404);
        if (method === "PATCH") {
          note.content = String(body.content || "").trim();
          note.updated_at = isoNow();
          save();
          return response({ note });
        }
        if (method === "DELETE") {
          store.notes[id] = notes.filter((item) => Number(item.id) !== noteId);
          save();
          return response({ ok: true });
        }
      }
      if (path === `/api/accounts/${id}/notes/export` && method === "GET") {
        const notes = store.notes[id] || [];
        const lines = [`# ${account.nickname} \xB7 \u5386\u53F2\u7B14\u8BB0\u672C`, ""];
        for (const note of notes) {
          lines.push(`## ${note.updated_at.slice(0, 10)}`, "", note.content, "");
        }
        return textResponse(lines.join("\n"));
      }
      if (path === `/api/accounts/${id}/campaign` && method === "GET") {
        return response({ items: store.campaign[id] || [] });
      }
      if (path === `/api/accounts/${id}/campaign` && method === "POST") {
        const list = store.campaign[id] || (store.campaign[id] = []);
        const existing = list.find((item) => item.chapter_id === body.chapter_id && item.node_id === body.node_id);
        const oldStars = existing ? Number(existing.stars || 0) : 0;
        if (existing) {
          existing.stars = Math.max(existing.stars || 0, body.stars || 0);
          existing.accuracy = Math.max(existing.accuracy || 0, body.accuracy || 0);
        } else {
          list.push({
            account_id: id,
            chapter_id: body.chapter_id,
            node_id: body.node_id,
            stars: body.stars || 0,
            accuracy: body.accuracy || 0,
            difficulty: body.difficulty || "normal",
            completed: 1,
            updated_at: isoNow()
          });
        }
        const rewardCoins = Math.max(0, (Number(body.stars || 0) - oldStars) * 30);
        const rewardXp = Math.max(0, (Number(body.stars || 0) - oldStars) * 20);
        award(account, rewardCoins, rewardXp);
        save();
        return response({ ok: true, chapter_id: body.chapter_id, node_id: body.node_id, stars: body.stars || 0, reward: { coins: rewardCoins, xp: rewardXp }, account: withCounts(account) });
      }
      if (path === `/api/accounts/${id}/collection` && method === "GET") {
        return response({ items: store.collection[id] || [] });
      }
      if (path === `/api/accounts/${id}/collection` && method === "POST") {
        const list = store.collection[id] || (store.collection[id] = []);
        const card = {
          id: store.nextCollection++,
          account_id: id,
          card_id: body.card_id || `c${Date.now()}`,
          card_type: body.card_type || "card",
          category: body.category || "",
          name: body.name || "\u672A\u547D\u540D\u6536\u85CF",
          description: body.description || "",
          source_ref: body.source_ref || "",
          unlocked_at: isoNow()
        };
        if (!list.some((item) => item.card_id === card.card_id)) list.push(card);
        save();
        return response({ ok: true, new: true, card });
      }
      if (path === `/api/accounts/${id}/collection/drop` && method === "POST") {
        const clauses = ["status=1"];
        const values = [];
        if (body.category) {
          clauses.push("category_l1=?");
          values.push(body.category);
        }
        if (body.era) {
          clauses.push("era=?");
          values.push(body.era);
        }
        const result = await query(`SELECT * FROM questions WHERE ${clauses.join(" AND ")} ORDER BY RANDOM() LIMIT 1`, values);
        const row = result.values?.[0];
        if (!row) return response({ detail: "\u6682\u65E0\u53EF\u6389\u843D\u5361\u724C" }, 404);
        const question = normalizeQuestion(row);
        const type = ["\u5668\u7269\u6587\u7269\u4E0E\u4E66\u753B", "\u793E\u4F1A\u751F\u6D3B\u4E0E\u6C11\u4FD7"].includes(question.category_l1) ? "\u6587\u7269\u5361" : question.category_l1 === "\u7ECF\u5178\u7535\u5F71\u4E0E\u52A8\u6F2B" ? "\u5F71\u6F2B\u5361" : ["\u8BD7\u8BCD\u6B4C\u8D4B", "\u6210\u8BED\u5178\u6545\u4E0E\u4FD7\u8BED", "\u53E4\u7C4D\u4E0E\u4E2D\u5916\u540D\u8457"].includes(question.category_l1) ? "\u5178\u6545\u5361" : "\u4E8B\u4EF6\u5361";
        const card = {
          card_id: `q_${question.id}`,
          card_type: type,
          category: question.category_l1,
          name: String(question.options[question.answer] || question.question).slice(0, 40),
          description: String(question.explanation || question.question).slice(0, 160),
          source_ref: question.source_ref || ""
        };
        const list = store.collection[id] || (store.collection[id] = []);
        const existing = list.find((item) => item.card_id === card.card_id);
        if (existing) return response({ ok: true, new: false, card: existing });
        const added = { id: store.nextCollection++, account_id: id, ...card, unlocked_at: isoNow() };
        list.push(added);
        save();
        return response({ ok: true, new: true, card: added });
      }
      if (path === `/api/accounts/${id}/achievements` && method === "GET") {
        return response({ items: store.achievements[id] || [] });
      }
      if (path === `/api/accounts/${id}/achievements` && method === "POST") {
        const list = store.achievements[id] || (store.achievements[id] = []);
        if (!list.some((item) => item.achievement_id === body.achievement_id)) {
          list.push({ account_id: id, achievement_id: body.achievement_id, unlocked_at: isoNow() });
          save();
        }
        return response({ ok: true });
      }
      if (path === `/api/accounts/${id}/spend` && method === "POST") {
        const amount = Number(body.amount || 0);
        if ((account.coins || 0) < amount) return response({ detail: "\u53F2\u5E01\u4E0D\u8DB3" }, 400);
        account.coins -= amount;
        save();
        return response({ account: { ...withCounts(account), spent: amount } });
      }
      if (path === `/api/accounts/${id}/reward` && method === "POST") {
        award(account, Number(body.coins || 0), Number(body.xp || 0));
        return response({ account: withCounts(account) });
      }
      if (path === `/api/accounts/${id}/daily` && method === "POST") {
        const day = body.date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        const daily = store.daily[id] || (store.daily[id] = {});
        if (!daily[day]) award(account, 40, 50);
        daily[day] = { date: day, score: body.score || 0, correct: body.correct || 0, total: body.total || 0, created_at: isoNow() };
        save();
        return response({ ok: true, date: day, account: withCounts(account) });
      }
      if (path === `/api/accounts/${id}/export` && method === "GET") {
        const tables = {};
        for (const table of ["attempts", "wrong", "favorites", "notes", "campaign", "collection", "achievements", "daily"]) {
          const value = store[table][id];
          if (table === "attempts") tables.account_attempts = value || [];
          if (table === "wrong") tables.account_wrong_book = Object.values(value || {});
          if (table === "favorites") tables.account_favorites = Object.values(value || {});
          if (table === "notes") tables.account_notes = value || [];
          if (table === "campaign") tables.account_campaign = value || [];
          if (table === "collection") tables.account_collection = value || [];
          if (table === "achievements") tables.account_achievements = value || [];
          if (table === "daily") tables.account_daily = Object.values(value || {});
        }
        return response({ app: "\u4E0D\u4F1A\u8BF4\u8BDD\u7684\u5386\u53F2", version: 2, account: withCounts(account), tables });
      }
      if (path === `/api/accounts/${id}/legacy` && method === "POST") {
        if (body.total_correct) award(account, Math.min(2e3, Number(body.total_correct) * 2), Number(body.total_correct) * 10);
        for (const favorite of body.favorite_ids || []) {
          (store.favorites[id] || (store.favorites[id] = {}))[favorite] = { question_id: favorite, created_at: isoNow() };
        }
        for (const wrongId of body.wrong_ids || []) {
          const wrong = store.wrong[id] || (store.wrong[id] = {});
          if (!wrong[wrongId]) wrong[wrongId] = { question_id: wrongId, wrong_count: 1, stage: 0, next_review_at: plusDays(1), last_wrong_at: isoNow() };
        }
        for (const achievement of body.achievements || []) {
          const list = store.achievements[id] || (store.achievements[id] = []);
          if (!list.some((item) => item.achievement_id === achievement)) list.push({ account_id: id, achievement_id: achievement, unlocked_at: isoNow() });
        }
        save();
        return response({ ok: true, account: withCounts(account) });
      }
      const shopMatch = path.match(/^\/api\/accounts\/([^/]+)\/shop\/([^/]+)$/);
      if (shopMatch && method === "POST") {
        const item = SHOP.find((shop) => shop.id === shopMatch[2]);
        if (!item) return response({ detail: "\u5546\u54C1\u4E0D\u5B58\u5728" }, 404);
        if ((account.coins || 0) < item.cost) return response({ detail: "\u53F2\u5E01\u4E0D\u8DB3" }, 400);
        account.coins -= item.cost;
        if (item.type === "title") account.title = item.value;
        if (item.type === "frame") account.avatar_style = item.value;
        const list = store.collection[id] || (store.collection[id] = []);
        if (!list.some((card) => card.card_id === item.id)) {
          list.push({ id: store.nextCollection++, account_id: id, card_id: item.id, card_type: item.type, category: "\u85CF\u9986", name: item.name, description: item.desc, source_ref: "\u53F2\u5E01\u5151\u6362", unlocked_at: isoNow() });
        }
        save();
        return response({ ok: true, new: true, item, account: withCounts(account) });
      }
      return null;
    };
    const buildDetective = (questions) => {
      const cases = [];
      for (const question of questions) {
        const options = question.options || [];
        const answer = Number(question.answer || 0);
        if (!options[answer]) continue;
        const answerText = String(options[answer]);
        let redacted = String(question.explanation || "").replace(answerText, "____");
        if (!redacted) redacted = `\u4E0E\u300C${question.category_l2 || question.category_l1 || "\u5386\u53F2"}\u300D\u6709\u5173\u3002`;
        const wrong = options.map((_, index) => index).filter((index) => index !== answer);
        cases.push({
          id: question.id,
          question: question.question,
          options,
          answer,
          q_type: question.q_type,
          category_l1: question.category_l1,
          category_l2: question.category_l2,
          era: question.era,
          explanation: question.explanation,
          source_ref: question.source_ref,
          clues: [
            [question.era, question.category_l1, question.category_l2].filter(Boolean).join(" \xB7 "),
            redacted,
            question.question,
            "\u53EA\u5269\u4E24\u4E2A\u9009\u9879\uFF0C\u4E8C\u9009\u4E00\uFF1A"
          ],
          final_options: [answer, wrong[Math.floor(Math.random() * wrong.length)]],
          scores: [300, 200, 120, 80]
        });
        if (cases.length >= 5) break;
      }
      return cases;
    };
    const buildBeforeAfter = (questions) => questions.map((question) => {
      const options = question.options || [];
      return {
        id: question.id,
        base: String(options[0] || ""),
        challenge: String(options[1] || ""),
        correct: Number(question.answer) === 0 ? "after" : "before",
        explanation: question.explanation,
        source_ref: question.source_ref,
        era: question.era,
        category_l1: question.category_l1
      };
    });
    const buildMatching = (questions) => {
      const pairs = [];
      const usedLeft = /* @__PURE__ */ new Set();
      const usedRight = /* @__PURE__ */ new Set();
      for (const question of questions) {
        const right = String(question.options?.[question.answer] || "").trim();
        let left = String(question.question || "").trim();
        const titleMatch = left.match(/补全\s*([^《：:]{1,20})《([^》]+)》/);
        if (titleMatch) left = `${titleMatch[1].trim()}\u300A${titleMatch[2].trim()}\u300B`;
        else {
          const quoteMatch = left.match(/[「“"'](.+?)[」”"']/);
          if (quoteMatch) left = quoteMatch[1].trim();
        }
        if (left.length > 38) left = left.slice(0, 38) + "\u2026";
        if (!left || !right || usedLeft.has(left) || usedRight.has(right)) continue;
        usedLeft.add(left);
        usedRight.add(right);
        pairs.push({ id: question.id, left, right, category_l1: question.category_l1, era: question.era, explanation: question.explanation, source_ref: question.source_ref });
        if (pairs.length >= 4) break;
      }
      return pairs;
    };
    const handleModes = async (url) => {
      const path = url.pathname;
      if (path === "/api/topics") {
        return response({ topics: await topics() });
      }
      if (path === "/api/quiz/topic") {
        const topic = TOPICS.find((item) => item.id === url.searchParams.get("topic"));
        if (!topic) return response({ detail: "\u4E3B\u9898\u4E0D\u5B58\u5728" }, 404);
        const clauses = [];
        const values = [];
        if (topic.keywords) {
          const parts = [];
          for (const keyword of topic.keywords) {
            parts.push("(question LIKE ? OR options_json LIKE ? OR explanation LIKE ?)");
            const pattern = `%${keyword}%`;
            values.push(pattern, pattern, pattern);
          }
          clauses.push(`(${parts.join(" OR ")})`);
        }
        for (const [key, column] of [["category", "category_l1"], ["era", "era"], ["q_type", "q_type"]]) {
          if (topic[key]) {
            clauses.push(`${column} IN (${topic[key].map(() => "?").join(",")})`);
            values.push(...topic[key]);
          }
        }
        const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 10), 1), 50);
        const result = await query(`SELECT * FROM questions WHERE status=1 AND ${clauses.join(" AND ")} ORDER BY RANDOM() LIMIT ?`, [...values, limit]);
        return response({ topic, returned: result.values?.length || 0, questions: (result.values || []).map(normalizeQuestion) });
      }
      if (path === "/api/modes/map") return response({ landmarks: map_landmarks_default });
      if (path === "/api/modes/detective" || path === "/api/modes/timeline/before-after" || path === "/api/modes/matching") {
        const type = path.endsWith("detective") ? ["single_choice", "fact_check", "three_clues"] : path.endsWith("before-after") ? ["timeline_vs"] : ["single_choice"];
        const limit = path.endsWith("matching") ? 260 : 100;
        const result = await query(`SELECT * FROM questions WHERE status=1 AND q_type IN (${type.map(() => "?").join(",")}) ORDER BY RANDOM() LIMIT ?`, [...type, limit]);
        const questions = (result.values || []).map(normalizeQuestion);
        if (path.endsWith("detective")) return response({ mode: "detective", cases: buildDetective(questions) });
        if (path.endsWith("before-after")) return response({ mode: "before_after", rounds: buildBeforeAfter(questions) });
        return response({ mode: "matching", pairs: buildMatching(questions) });
      }
      if (path === "/api/modes/timeline/ordering") {
        const count = Math.min(Math.max(Number(url.searchParams.get("count") || 8), 1), 20);
        const size = Math.min(Math.max(Number(url.searchParams.get("size") || 5), 4), 6);
        const rounds = [];
        for (let index = 0; index < count; index += 1) {
          const picked = [...timeline_anchors_default].sort(() => Math.random() - 0.5).slice(0, size);
          const ordered = [...picked].sort((a, b) => a.year - b.year);
          rounds.push({
            round: index + 1,
            events: picked,
            correct_order: ordered.map((item) => item.id),
            explanation: ordered.map((item) => `${item.name}\uFF08${item.year}\uFF09`).join(" \u2192 ")
          });
        }
        return response({ mode: "ordering", rounds });
      }
      return null;
    };
    return {
      async handle(url, init) {
        const path = url.pathname;
        const method = (init?.method || "GET").toUpperCase();
        if (path === "/api/accounts" && method === "GET") {
          ensureDefault();
          return response({ accounts: store.accounts.map(withCounts) });
        }
        if (path === "/api/accounts" && method === "POST") {
          ensureDefault();
          return handleAccount(url, init, "default");
        }
        if (path === "/api/accounts/import" && method === "POST") {
          ensureDefault();
          return handleAccount(url, init, "default");
        }
        if (path === "/api/shop" && method === "GET") return response({ items: SHOP });
        if (path === "/api/quiz/topic" || path === "/api/topics" || path.startsWith("/api/modes/")) {
          return handleModes(url);
        }
        const accountMatch = path.match(/^\/api\/accounts\/([^/]+)(?:\/.*)?$/);
        if (accountMatch) {
          ensureDefault();
          return handleAccount(url, init, decodeURIComponent(accountMatch[1]));
        }
        return null;
      }
    };
  }

  // src/native-bridge.js
  var DB_NAME = "history_lit_quiz.db";
  var STORAGE_MODE = "buhuihua_source_mode";
  var STORAGE_SERVER = "buhuihua_server_url";
  var LEGACY_STORAGE_MODE = "qingjian_source_mode";
  var LEGACY_STORAGE_SERVER = "qingjian_server_url";
  var CATEGORY_ORDER = [
    "\u738B\u671D\u4E0E\u653F\u6CBB\u53F2",
    "\u519B\u4E8B\u4E0E\u6218\u5F79\u53F2",
    "\u5236\u5EA6\u4E0E\u7ECF\u6D4E\u53F2",
    "\u4E16\u754C\u53F2\u4E0E\u4E2D\u5916\u5BF9\u7167",
    "\u4EBA\u7269\u751F\u5E73\u4E0E\u6807\u7B7E",
    "\u4EBA\u7269\u5173\u7CFB\u7F51",
    "\u8BD7\u8BCD\u6B4C\u8D4B",
    "\u53E4\u7C4D\u4E0E\u4E2D\u5916\u540D\u8457",
    "\u6210\u8BED\u5178\u6545\u4E0E\u4FD7\u8BED",
    "\u5386\u53F2\u5730\u7406\u4E0E\u53E4\u4ECA\u5730\u540D",
    "\u5668\u7269\u6587\u7269\u4E0E\u4E66\u753B",
    "\u793E\u4F1A\u751F\u6D3B\u4E0E\u6C11\u4FD7"
  ];
  var ERA_ORDER = ["\u5148\u79E6", "\u79E6\u6C49", "\u9B4F\u664B\u5357\u5317\u671D", "\u968B\u5510", "\u5B8B\u8FBD\u91D1\u5143", "\u660E\u6E05", "\u8FD1\u73B0\u4EE3", "\u4E16\u754C\u53E4\u4EE3", "\u4E16\u754C\u8FD1\u4EE3", "\u4E16\u754C\u73B0\u4EE3"];
  var Q_TYPE_ORDER = ["single_choice", "timeline_vs", "fact_check", "three_clues", "odd_one_out", "image_guess"];
  var POPULARITY_ORDER = [1, 2, 3, 4, 5];
  var STAGE_POPULARITY = { 1: [1, 2], 2: [2, 3], 3: [3, 4, 5] };
  var SCHEMA_STATEMENTS = [
    `CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    category_l1 TEXT NOT NULL,
    category_l2 TEXT DEFAULT '',
    era TEXT NOT NULL,
    popularity INTEGER NOT NULL DEFAULT 3,
    source_type TEXT DEFAULT '\u6B63\u53F2\u8BB0\u8F7D',
    q_type TEXT NOT NULL DEFAULT 'single_choice',
    tone TEXT DEFAULT '\u6B63\u7EDF\u79D1\u666E',
    question TEXT NOT NULL,
    options_json TEXT NOT NULL,
    answer INTEGER NOT NULL,
    clues_json TEXT DEFAULT '[]',
    media_url TEXT DEFAULT '',
    explanation TEXT DEFAULT '',
    source_ref TEXT DEFAULT '',
    license TEXT DEFAULT '',
    origin TEXT NOT NULL,
    question_hash TEXT UNIQUE,
    report_count INTEGER DEFAULT 0,
    status INTEGER DEFAULT 1,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
    `CREATE INDEX IF NOT EXISTS idx_filter_main ON questions (category_l1, era, popularity, q_type, status)`,
    `CREATE TABLE IF NOT EXISTS question_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question_id TEXT NOT NULL,
    reason TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`
  ];
  var ExternalDbImporter = registerPlugin("ExternalDbImporter");
  if (Capacitor.isNativePlatform()) {
    let jsonResponse = function(payload, status = 200) {
      return new Response(JSON.stringify(payload), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8" }
      });
    }, safeJsonArray = function(value) {
      try {
        const parsed = JSON.parse(value || "[]");
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    }, normalizeQuestion = function(row, includeStatus = true) {
      const question = {
        ...row,
        options: safeJsonArray(row.options_json),
        clues: safeJsonArray(row.clues_json)
      };
      if (!includeStatus) {
        delete question.status;
        delete question.report_count;
      }
      return question;
    }, hashString = function(value) {
      let hash = 2166136261;
      for (let index = 0; index < value.length; index += 1) {
        hash ^= value.charCodeAt(index);
        hash = Math.imul(hash, 16777619);
      }
      return hash >>> 0;
    }, mulberry32 = function(seed) {
      let value = seed >>> 0;
      return () => {
        value += 1831565813;
        let t = value;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }, splitCsv = function(value) {
      return (value || "").split(",").map((part) => part.trim()).filter(Boolean);
    };
    const sqlite = new SQLiteConnection(CapacitorSQLite);
    let db = null;
    let initPromise = null;
    let configuredMode = localStorage.getItem(STORAGE_MODE) || localStorage.getItem(LEGACY_STORAGE_MODE) || "local";
    let serverUrl = localStorage.getItem(STORAGE_SERVER) || localStorage.getItem(LEGACY_STORAGE_SERVER) || "";
    if (configuredMode === "server" && !serverUrl) configuredMode = "local";
    const localMode = configuredMode !== "server";
    const realFetch = window.fetch.bind(window);
    if (!localMode) {
      window.QINGJIAN_CONFIG = window.QINGJIAN_CONFIG || {};
      window.QINGJIAN_CONFIG.apiBase = serverUrl.replace(/\/$/, "");
    }
    async function ensureDb() {
      if (db) return db;
      if (!initPromise) {
        initPromise = (async () => {
          /* __AUTO_COPY_ASSETS_V4__ */
          try {
            const _ex = await sqlite.isDatabase(DB_NAME);
            if (!_ex || !_ex.result) { await sqlite.copyFromAssets(false); }
          } catch (_ce) {}
          db = await sqlite.createConnection(DB_NAME, false, "no-encryption", 1, false);
          await db.open();
          await db.execute(Array.isArray(SCHEMA_STATEMENTS) ? SCHEMA_STATEMENTS.filter(Boolean).join(";\n") : String(SCHEMA_STATEMENTS || ""));
          try {
            const _cntRes = await db.query("SELECT COUNT(*) AS c FROM questions");
            const _cnt = Number(_cntRes?.values?.[0]?.c || 0);
            if (_cnt === 0) {
              await db.close();
              await sqlite.closeConnection(DB_NAME, false);
              await sqlite.copyFromAssets(true);
              db = await sqlite.createConnection(DB_NAME, false, "no-encryption", 1, false);
              await db.open();
            }
          } catch (_se) {}
          return db;
        })();
      }
      return initPromise;
    }
    async function closeDb() {
      if (db) {
        try {
          await db.close();
        } catch (_) {
        }
      }
      try {
        await sqlite.closeConnection(DB_NAME, false);
      } catch (_) {
      }
      db = null;
      initPromise = null;
    }
    async function countQuestions() {
      await ensureDb();
      const result = await db.query("SELECT COUNT(*) AS count FROM questions WHERE status=1");
      return Number(result.values?.[0]?.count || 0);
    }
    async function questionById(questionId, includeHidden = false) {
      await ensureDb();
      const statusSql = includeHidden ? "" : " AND status=1";
      const result = await db.query(`SELECT * FROM questions WHERE id=?${statusSql}`, [questionId]);
      if (!result.values?.length) return null;
      return normalizeQuestion(result.values[0]);
    }
    async function getCategories() {
      await ensureDb();
      const categoryResult = await db.query(
        "SELECT category_l1, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY category_l1"
      );
      const eraResult = await db.query(
        "SELECT era, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY era"
      );
      const qTypeResult = await db.query(
        "SELECT q_type, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY q_type"
      );
      const popularityResult = await db.query(
        "SELECT popularity, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY popularity"
      );
      const categoryCounts = Object.fromEntries((categoryResult.values || []).map((row) => [row.category_l1, Number(row.count)]));
      const eraCounts = Object.fromEntries((eraResult.values || []).map((row) => [row.era, Number(row.count)]));
      const qTypeCounts = Object.fromEntries((qTypeResult.values || []).map((row) => [row.q_type, Number(row.count)]));
      const popCounts = Object.fromEntries((popularityResult.values || []).map((row) => [String(row.popularity), Number(row.count)]));
      const total = await countQuestions();
      const categoryNames = [...CATEGORY_ORDER];
      for (const [name] of Object.entries(categoryCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))) {
        if (name && !categoryNames.includes(name)) categoryNames.push(name);
      }
      const eraNames = [...ERA_ORDER];
      for (const [name] of Object.entries(eraCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))) {
        if (name && !eraNames.includes(name)) eraNames.push(name);
      }
      return {
        total,
        categories: categoryNames.map((name) => ({ name, subcategories: [], count: categoryCounts[name] || 0 })),
        eras: eraNames.map((name) => ({ name, count: eraCounts[name] || 0 })),
        q_types: Q_TYPE_ORDER.map((name) => ({ name, count: qTypeCounts[name] || 0 })),
        popularities: POPULARITY_ORDER.map((value) => ({ value, count: popCounts[String(value)] || 0 }))
      };
    }
    async function getBatch(url) {
      await ensureDb();
      const params = url.searchParams;
      const categories = splitCsv(params.get("category"));
      const eras = splitCsv(params.get("era"));
      const qTypes = splitCsv(params.get("q_type"));
      let popularities = splitCsv(params.get("popularity")).map(Number).filter(Number.isFinite);
      const stage = Number(params.get("stage") || 0);
      if (stage && !popularities.length) popularities = STAGE_POPULARITY[stage] || [];
      const exclude = splitCsv(params.get("exclude"));
      const limit = Math.min(Math.max(Number(params.get("limit") || 10) || 10, 1), 50);
      const clauses = ["status=1"];
      const values = [];
      function addIn(column, items) {
        if (!items.length) return;
        clauses.push(`${column} IN (${items.map(() => "?").join(",")})`);
        values.push(...items);
      }
      addIn("category_l1", categories);
      addIn("era", eras);
      addIn("q_type", qTypes);
      addIn("popularity", popularities);
      if (exclude.length) {
        clauses.push(`id NOT IN (${exclude.map(() => "?").join(",")})`);
        values.push(...exclude);
      }
      const result = await db.query(
        `SELECT id, category_l1, category_l2, era, popularity, source_type, q_type, tone,
              question, options_json, answer, clues_json, media_url, explanation,
              source_ref, license, origin
       FROM questions WHERE ${clauses.join(" AND ")} ORDER BY RANDOM() LIMIT ?`,
        [...values, limit]
      );
      const total = await countQuestions();
      const questions = (result.values || []).map((row) => normalizeQuestion(row));
      return {
        total_pool: total,
        returned: questions.length,
        filters: {
          category: categories,
          era: eras,
          q_type: qTypes,
          popularity: popularities,
          stage: stage || null
        },
        questions
      };
    }
    async function getQuestion(questionId) {
      return questionById(questionId, false);
    }
    async function dailyQuestions(date) {
      await ensureDb();
      const rng = mulberry32(hashString(`daily-${date}`));
      const categoryResult = await db.query(
        "SELECT category_l1, COUNT(*) AS count FROM questions WHERE status=1 GROUP BY category_l1"
      );
      const categories = (categoryResult.values || []).filter((row) => row.category_l1).map((row) => ({ name: row.category_l1, count: Number(row.count || 0) })).sort((a, b) => b.count - a.count || String(a.name).localeCompare(String(b.name), "zh-CN"));
      const rows = [];
      const chosen = /* @__PURE__ */ new Set();
      for (const category of categories) {
        if (rows.length >= 15 || category.count <= 0) break;
        const offset = Math.floor(rng() * category.count);
        const result = await db.query(
          "SELECT * FROM questions WHERE status=1 AND category_l1=? ORDER BY id LIMIT 1 OFFSET ?",
          [category.name, offset]
        );
        const row = result.values?.[0];
        if (row) {
          chosen.add(row.id);
          rows.push(normalizeQuestion(row));
        }
      }
      const total = await countQuestions();
      while (rows.length < 15) {
        const remaining = total - chosen.size;
        if (remaining <= 0) break;
        const offset = Math.floor(rng() * remaining);
        const ids = Array.from(chosen);
        const placeholders = ids.map(() => "?").join(",");
        const sql = `SELECT * FROM questions WHERE status=1${ids.length ? ` AND id NOT IN (${placeholders})` : ""} ORDER BY id LIMIT 1 OFFSET ?`;
        const result = await db.query(sql, [...ids, offset]);
        const row = result.values?.[0];
        if (!row) break;
        chosen.add(row.id);
        rows.push(normalizeQuestion(row));
      }
      return { date, total: rows.length, questions: rows };
    }
    async function questionsByIds(ids, includeHidden = false) {
      await ensureDb();
      const cleaned = ids.map((id) => String(id || "").trim()).filter(Boolean).slice(0, 100);
      if (!cleaned.length) return [];
      const placeholders = cleaned.map(() => "?").join(",");
      const statusSql = includeHidden ? "" : " AND status=1";
      const result = await db.query(
        `SELECT * FROM questions WHERE id IN (${placeholders})${statusSql}`,
        cleaned
      );
      const byId = new Map((result.values || []).map((row) => [row.id, normalizeQuestion(row)]));
      return cleaned.map((id) => byId.get(id)).filter(Boolean);
    }
    async function reviewQuestions(url) {
      await ensureDb();
      const params = url.searchParams;
      const limit = Math.min(Math.max(Number(params.get("limit") || 20) || 20, 1), 50);
      const category = params.get("category");
      const includeHidden = params.get("include_hidden") !== "0";
      const clauses = [];
      const values = [];
      if (category) {
        clauses.push("category_l1 = ?");
        values.push(category);
      }
      if (!includeHidden) clauses.push("status = 1");
      const where = clauses.length ? ` WHERE ${clauses.join(" AND ")}` : "";
      const result = await db.query(`SELECT * FROM questions${where} ORDER BY RANDOM() LIMIT ?`, [...values, limit]);
      return (result.values || []).map((row) => normalizeQuestion(row));
    }
    async function searchQuestions(url) {
      await ensureDb();
      const params = url.searchParams;
      const keyword = String(params.get("q") || "").trim();
      if (!keyword) return [];
      const limit = Math.min(Math.max(Number(params.get("limit") || 20) || 20, 1), 50);
      const includeHidden = params.get("include_hidden") !== "0";
      const pattern = `%${keyword}%`;
      const clauses = ["(question LIKE ? OR options_json LIKE ? OR explanation LIKE ? OR category_l1 LIKE ?)"];
      const values = [pattern, pattern, pattern, pattern];
      if (!includeHidden) clauses.push("status = 1");
      const result = await db.query(
        `SELECT * FROM questions WHERE ${clauses.join(" AND ")} LIMIT ?`,
        [...values, limit]
      );
      return (result.values || []).map((row) => normalizeQuestion(row));
    }
    async function hideQuestion(questionId) {
      await ensureDb();
      const existing = await db.query("SELECT id FROM questions WHERE id=?", [questionId]);
      if (!existing.values?.length) return { status: 404, payload: { detail: "\u9898\u76EE\u4E0D\u5B58\u5728" } };
      await db.execute("UPDATE questions SET status = 0 WHERE id = ?", [questionId]);
      return { status: 200, payload: { ok: true, question_id: questionId, status: 0 } };
    }
    async function restoreQuestion(questionId) {
      await ensureDb();
      const existing = await db.query("SELECT id FROM questions WHERE id=?", [questionId]);
      if (!existing.values?.length) return { status: 404, payload: { detail: "\u9898\u76EE\u4E0D\u5B58\u5728" } };
      await db.execute("UPDATE questions SET status = 1 WHERE id = ?", [questionId]);
      return { status: 200, payload: { ok: true, question_id: questionId, status: 1 } };
    }
    async function editQuestion(questionId, body) {
      await ensureDb();
      const payload = JSON.parse(body || "{}");
      const question = String(payload.question || "").trim();
      const options = Array.isArray(payload.options) ? payload.options.map((option) => String(option || "").trim()) : [];
      const answer = Number(payload.answer);
      const explanation = String(payload.explanation || "").trim();
      if (question.length < 4) return { status: 400, payload: { detail: "\u9898\u5E72\u81F3\u5C11\u9700\u8981 4 \u4E2A\u5B57" } };
      if (!options.length || options.some((option) => !option) || new Set(options).size !== options.length) {
        return { status: 400, payload: { detail: "\u9009\u9879\u4E0D\u80FD\u4E3A\u7A7A\u6216\u91CD\u590D" } };
      }
      const existing = await db.query("SELECT * FROM questions WHERE id=?", [questionId]);
      if (!existing.values?.length) return { status: 404, payload: { detail: "\u9898\u76EE\u4E0D\u5B58\u5728" } };
      const row = existing.values[0];
      const expected = row.q_type === "fact_check" || row.q_type === "timeline_vs" ? 2 : 4;
      if (options.length !== expected) return { status: 400, payload: { detail: `\u8BE5\u9898\u578B\u9700\u8981 ${expected} \u4E2A\u9009\u9879` } };
      if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
        return { status: 400, payload: { detail: "\u6B63\u786E\u7B54\u6848\u4E0B\u6807\u8D8A\u754C" } };
      }
      await db.execute(
        "UPDATE questions SET question=?, options_json=?, answer=?, explanation=? WHERE id=?",
        [question, JSON.stringify(options), answer, explanation, questionId]
      );
      return { status: 200, payload: await questionById(questionId, true) };
    }
    async function reportQuestion(body) {
      await ensureDb();
      const { question_id: questionId, reason = "\u7528\u6237\u53CD\u9988\u9898\u76EE\u6709\u8BEF" } = JSON.parse(body || "{}");
      if (!questionId) return { status: 400, payload: { detail: "\u7F3A\u5C11 question_id" } };
      const exists = await db.query("SELECT report_count FROM questions WHERE id=?", [questionId]);
      if (!exists.values?.length) return { status: 404, payload: { detail: "\u9898\u76EE\u4E0D\u5B58\u5728" } };
      await db.execute("INSERT INTO question_reports (question_id, reason) VALUES (?, ?)", [questionId, reason]);
      await db.execute(
        "UPDATE questions SET report_count = COALESCE(report_count, 0) + 1 WHERE id = ?",
        [questionId]
      );
      const countResult = await db.query("SELECT report_count FROM questions WHERE id=?", [questionId]);
      const count = Number(countResult.values?.[0]?.report_count || 0);
      let disabled = false;
      if (count >= 3) {
        await db.execute("UPDATE questions SET status = 0 WHERE id = ?", [questionId]);
        disabled = true;
      }
      return { status: 200, payload: { ok: true, question_id: questionId, report_count: count, disabled } };
    }
    const localServices = createLocalServices({
      query: async (sql, values = []) => {
        await ensureDb();
        return db.query(sql, values);
      },
      countQuestions,
      normalizeQuestion,
      getQuestions: (ids) => questionsByIds(ids, true)
    });
    async function handleLocalApi(url, init) {
      const method = (init?.method || "GET").toUpperCase();
      const path = url.pathname;
      const serviceResponse = await localServices.handle(url, init);
      if (serviceResponse) return serviceResponse;
      if (path === "/api/health" && method === "GET") {
        return jsonResponse({ ok: true, total: await countQuestions(), loaded_at: (/* @__PURE__ */ new Date()).toISOString(), db: DB_NAME, journal_mode: "wal" });
      }
      if (path === "/api/meta" && method === "GET") {
        return jsonResponse({
          name: "\u4E0D\u4F1A\u8BF4\u8BDD\u7684\u5386\u53F2",
          version: "2.0.0",
          api_version: 2,
          total: await countQuestions(),
          capabilities: ["batch", "report", "pwa", "game_event", "import_db", "offline_sqlite", "daily", "review", "search", "edit", "hide", "accounts", "radar", "modes", "shop", "notes", "campaign"],
          desktop: false,
          tauri_ready: true,
          game_ready: true,
          local_url: "",
          lan_url: "",
          lan_share: false,
          db_path: DB_NAME,
          db_external: true,
          game_api: { event: "POST /api/game/event", config: "GET /api/meta" }
        });
      }
      if (path === "/api/categories" && method === "GET") return jsonResponse(await getCategories());
      if (path === "/api/quiz/batch" && method === "GET") return jsonResponse(await getBatch(url));
      if (path === "/api/daily" && method === "GET") {
        const date = url.searchParams.get("date") || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        return jsonResponse(await dailyQuestions(date));
      }
      if (path === "/api/questions/by_ids" && method === "GET") {
        const ids = splitCsv(url.searchParams.get("ids"));
        const includeHidden = url.searchParams.get("include_hidden") === "1";
        const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 50) || 50, 1), 100);
        const list = (await questionsByIds(ids, includeHidden)).slice(0, limit);
        return jsonResponse({ returned: list.length, questions: list });
      }
      if (path === "/api/questions/review" && method === "GET") {
        const list = await reviewQuestions(url);
        return jsonResponse({ returned: list.length, questions: list });
      }
      if (path === "/api/questions/search" && method === "GET") {
        const list = await searchQuestions(url);
        return jsonResponse({ returned: list.length, questions: list });
      }
      const questionParts = path.split("/").filter(Boolean);
      if (questionParts[0] === "api" && questionParts[1] === "questions" && questionParts.length === 4 && method === "POST") {
        const questionId = decodeURIComponent(questionParts[2]);
        if (questionParts[3] === "hide") {
          const result = await hideQuestion(questionId);
          return jsonResponse(result.payload, result.status);
        }
        if (questionParts[3] === "restore") {
          const result = await restoreQuestion(questionId);
          return jsonResponse(result.payload, result.status);
        }
      }
      if (questionParts[0] === "api" && questionParts[1] === "questions" && questionParts.length === 3 && method === "PATCH") {
        const result = await editQuestion(decodeURIComponent(questionParts[2]), init?.body || "{}");
        return jsonResponse(result.payload, result.status);
      }
      if (path.startsWith("/api/quiz/question/") && method === "GET") {
        const question = await getQuestion(decodeURIComponent(path.split("/").pop() || ""));
        return question ? jsonResponse(question) : jsonResponse({ detail: "\u9898\u76EE\u4E0D\u5B58\u5728\u6216\u5DF2\u4E0B\u67B6" }, 404);
      }
      if (path === "/api/quiz/report" && method === "POST") {
        const result = await reportQuestion(init?.body || "{}");
        return jsonResponse(result.payload, result.status);
      }
      if (path === "/api/game/event" && method === "POST") {
        const body = JSON.parse(init?.body || "{}");
        return jsonResponse({ ok: true, type: body.type || "unknown", received: body.payload || {} });
      }
      if (path === "/api/lan_qr") return jsonResponse({ detail: "\u79BB\u7EBF\u6A21\u5F0F\u6CA1\u6709\u5C40\u57DF\u7F51\u4E8C\u7EF4\u7801" }, 404);
      return jsonResponse({ detail: "\u672A\u77E5\u63A5\u53E3" }, 404);
    }
    if (localMode) {
      window.fetch = async (input, init) => {
        const requestUrl = new URL(typeof input === "string" ? input : input.url, window.location.href);
        if (requestUrl.pathname.startsWith("/api/")) {
          try {
            return await handleLocalApi(requestUrl, init);
          } catch (error) {
            return jsonResponse({ detail: String(error?.message || error) }, 500);
          }
        }
        return realFetch(input, init);
      };
    }
    async function importDb() {
      const picked = await FilePicker.pickFiles({ types: ["*/*"], limit: 1, readData: false });
      const file = picked.files?.[0];
      if (!file) return { cancelled: true };
      if (!/\.(db|sqlite|sqlite3)$/i.test(file.name || "")) {
        throw new Error("\u624B\u673A\u79BB\u7EBF\u5BFC\u5165\u8BF7\u9009\u62E9 .db \u8D44\u6E90\u5E93\uFF1B.json \u8BF7\u8FDE\u63A5\u7535\u8111\u7AEF\u540E\u5BFC\u5165");
      }
      const path = file.path || file.uri;
      if (!path) throw new Error("\u672A\u83B7\u53D6\u5230\u6587\u4EF6\u8DEF\u5F84");
      await closeDb();
      await ExternalDbImporter.importDatabase({ path, databaseName: DB_NAME });
      await ensureDb();
      const total = await countQuestions();
      if (!total) throw new Error("\u5BFC\u5165\u7684\u6570\u636E\u5E93\u4E2D\u6CA1\u6709 questions \u8868\u6216\u6CA1\u6709\u6709\u6548\u9898\u76EE");
      return { imported: total, skipped: 0, total };
    }
    window.QINGJIAN_NATIVE = {
      available: true,
      platform: Capacitor.getPlatform(),
      isLocal: localMode,
      importDb,
      getSourceConfig: () => ({ mode: localMode ? "local" : "server", serverUrl }),
      setSource: (mode, url) => {
        if (mode === "server" && !url) throw new Error("\u7535\u8111\u7AEF\u5730\u5740\u4E0D\u80FD\u4E3A\u7A7A");
        localStorage.setItem(STORAGE_MODE, mode === "server" ? "server" : "local");
        if (mode === "server") localStorage.setItem(STORAGE_SERVER, url.replace(/\/$/, ""));
        else localStorage.removeItem(STORAGE_SERVER);
        localStorage.removeItem(LEGACY_STORAGE_MODE);
        localStorage.removeItem(LEGACY_STORAGE_SERVER);
      }
    };
  }
})();
/*! Bundled license information:

@capacitor/core/dist/index.js:
  (*! Capacitor: https://capacitorjs.com/ - MIT License *)
*/

;(function(){
  window.QINGJIAN_IMPORT_JSON = async function(items) {
    if (!Array.isArray(items) || !items.length) throw new Error("JSON题库为空");
    const conn = await ensureDb();
    let added = 0;
    for (const q of items) {
      const qtext = String(q.question || "").trim();
      if (!qtext) continue;
      const opts = Array.isArray(q.options) ? JSON.stringify(q.options) : String(q.options_json || "[]");
      const ans = Number.isFinite(Number(q.answer)) ? Number(q.answer) : 0;
      const qh = String(q.question_hash || ("js_" + hashString(qtext)));
      try {
        await conn.run(
          "INSERT OR IGNORE INTO questions (category_l1,category_l2,era,popularity,source_type,q_type,tone,question,options_json,answer,clues_json,media_url,explanation,source_ref,license,origin,question_hash,verified,verify_note,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
          [q.category_l1||"历史", q.category_l2||"", q.era||"", Number(q.popularity||2), q.source_type||"json_import", q.q_type||"单选", q.tone||"", qtext, opts, ans, q.clues_json||"[]", q.media_url||"", q.explanation||"", q.source_ref||"JSON导入", q.license||"", q.origin||"json", qh, 1, "json_import", 1]
        );
        added++;
      } catch (_e) {}
    }
    return added;
  };
})();
