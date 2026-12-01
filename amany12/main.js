(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../opt/files/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l2 = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w2 = /* @__PURE__ */ Symbol.for("react.suspense");
      var x2 = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z3 = Symbol.iterator;
      function A2(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z3 && a[z3] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B2 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D2 = {};
      function E3(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B2;
      }
      E3.prototype.isReactComponent = {};
      E3.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E3.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F2() {
      }
      F2.prototype = E3.prototype;
      function G2(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B2;
      }
      var H2 = G2.prototype = new F2();
      H2.constructor = G2;
      C(H2, E3.prototype);
      H2.isPureReactComponent = true;
      var I3 = Array.isArray;
      var J2 = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L2 = { key: true, ref: true, __self: true, __source: true };
      function M2(a, b, e2) {
        var d, c = {}, k3 = null, h2 = null;
        if (null != b) for (d in void 0 !== b.ref && (h2 = b.ref), void 0 !== b.key && (k3 = "" + b.key), b) J2.call(b, d) && !L2.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e2;
        else if (1 < g) {
          for (var f2 = Array(g), m = 0; m < g; m++) f2[m] = arguments[m + 2];
          c.children = f2;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l2, type: a, key: k3, ref: h2, props: c, _owner: K2.current };
      }
      function N3(a, b) {
        return { $$typeof: l2, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O2(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l2;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P2 = /\/+/g;
      function Q2(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R3(a, b, e2, d, c) {
        var k3 = typeof a;
        if ("undefined" === k3 || "boolean" === k3) a = null;
        var h2 = false;
        if (null === a) h2 = true;
        else switch (k3) {
          case "string":
          case "number":
            h2 = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l2:
              case n:
                h2 = true;
            }
        }
        if (h2) return h2 = a, c = c(h2), a = "" === d ? "." + Q2(h2, 0) : d, I3(c) ? (e2 = "", null != a && (e2 = a.replace(P2, "$&/") + "/"), R3(c, b, e2, "", function(a2) {
          return a2;
        })) : null != c && (O2(c) && (c = N3(c, e2 + (!c.key || h2 && h2.key === c.key ? "" : ("" + c.key).replace(P2, "$&/") + "/") + a)), b.push(c)), 1;
        h2 = 0;
        d = "" === d ? "." : d + ":";
        if (I3(a)) for (var g = 0; g < a.length; g++) {
          k3 = a[g];
          var f2 = d + Q2(k3, g);
          h2 += R3(k3, b, e2, f2, c);
        }
        else if (f2 = A2(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k3 = a.next()).done; ) k3 = k3.value, f2 = d + Q2(k3, g++), h2 += R3(k3, b, e2, f2, c);
        else if ("object" === k3) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h2;
      }
      function S(a, b, e2) {
        if (null == a) return a;
        var d = [], c = 0;
        R3(a, d, "", "", function(a2) {
          return b.call(e2, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U3 = { current: null };
      var V2 = { transition: null };
      var W3 = { ReactCurrentDispatcher: U3, ReactCurrentBatchConfig: V2, ReactCurrentOwner: K2 };
      function X3() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e2) {
        S(a, function() {
          b.apply(this, arguments);
        }, e2);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O2(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E3;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G2;
      exports.StrictMode = q2;
      exports.Suspense = w2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W3;
      exports.act = X3;
      exports.cloneElement = function(a, b, e2) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k3 = a.ref, h2 = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k3 = b.ref, h2 = K2.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f2 in b) J2.call(b, f2) && !L2.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
        }
        var f2 = arguments.length - 2;
        if (1 === f2) d.children = e2;
        else if (1 < f2) {
          g = Array(f2);
          for (var m = 0; m < f2; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l2, type: a.type, key: c, ref: k3, props: d, _owner: h2 };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M2;
      exports.createFactory = function(a) {
        var b = M2.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O2;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x2, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V2.transition;
        V2.transition = {};
        try {
          a();
        } finally {
          V2.transition = b;
        }
      };
      exports.unstable_act = X3;
      exports.useCallback = function(a, b) {
        return U3.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U3.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U3.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U3.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U3.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e2) {
        return U3.current.useImperativeHandle(a, b, e2);
      };
      exports.useInsertionEffect = function(a, b) {
        return U3.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U3.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U3.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e2) {
        return U3.current.useReducer(a, b, e2);
      };
      exports.useRef = function(a) {
        return U3.current.useRef(a);
      };
      exports.useState = function(a) {
        return U3.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e2) {
        return U3.current.useSyncExternalStore(a, b, e2);
      };
      exports.useTransition = function() {
        return U3.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../opt/files/node_modules/react/index.js
  var require_react = __commonJS({
    "../../opt/files/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f2(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e2 = a[d];
          if (0 < g(e2, b)) a[d] = b, a[c] = e2, c = d;
          else break a;
        }
      }
      function h2(a) {
        return 0 === a.length ? null : a[0];
      }
      function k3(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e2 = a.length, w2 = e2 >>> 1; d < w2; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x2 = a[n];
            if (0 > g(C, c)) n < e2 && 0 > g(x2, C) ? (a[d] = x2, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e2 && 0 > g(x2, c)) a[d] = x2, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l2 = performance;
        exports.unstable_now = function() {
          return l2.now();
        };
      } else {
        p = Date, q2 = p.now();
        exports.unstable_now = function() {
          return p.now() - q2;
        };
      }
      var l2;
      var p;
      var q2;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z3 = false;
      var A2 = false;
      var B2 = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E3 = "function" === typeof clearTimeout ? clearTimeout : null;
      var F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G2(a) {
        for (var b = h2(t); null !== b; ) {
          if (null === b.callback) k3(t);
          else if (b.startTime <= a) k3(t), b.sortIndex = b.expirationTime, f2(r, b);
          else break;
          b = h2(t);
        }
      }
      function H2(a) {
        B2 = false;
        G2(a);
        if (!A2) if (null !== h2(r)) A2 = true, I3(J2);
        else {
          var b = h2(t);
          null !== b && K2(H2, b.startTime - a);
        }
      }
      function J2(a, b) {
        A2 = false;
        B2 && (B2 = false, E3(L2), L2 = -1);
        z3 = true;
        var c = y;
        try {
          G2(b);
          for (v = h2(r); null !== v && (!(v.expirationTime > b) || a && !M2()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e2 = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e2 ? v.callback = e2 : v === h2(r) && k3(r);
              G2(b);
            } else k3(r);
            v = h2(r);
          }
          if (null !== v) var w2 = true;
          else {
            var m = h2(t);
            null !== m && K2(H2, m.startTime - b);
            w2 = false;
          }
          return w2;
        } finally {
          v = null, y = c, z3 = false;
        }
      }
      var N3 = false;
      var O2 = null;
      var L2 = -1;
      var P2 = 5;
      var Q2 = -1;
      function M2() {
        return exports.unstable_now() - Q2 < P2 ? false : true;
      }
      function R3() {
        if (null !== O2) {
          var a = exports.unstable_now();
          Q2 = a;
          var b = true;
          try {
            b = O2(true, a);
          } finally {
            b ? S() : (N3 = false, O2 = null);
          }
        } else N3 = false;
      }
      var S;
      if ("function" === typeof F2) S = function() {
        F2(R3);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U3 = T.port2;
        T.port1.onmessage = R3;
        S = function() {
          U3.postMessage(null);
        };
      } else S = function() {
        D2(R3, 0);
      };
      var T;
      var U3;
      function I3(a) {
        O2 = a;
        N3 || (N3 = true, S());
      }
      function K2(a, b) {
        L2 = D2(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z3 || (A2 = true, I3(J2));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h2(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e2 = -1;
            break;
          case 2:
            e2 = 250;
            break;
          case 5:
            e2 = 1073741823;
            break;
          case 4:
            e2 = 1e4;
            break;
          default:
            e2 = 5e3;
        }
        e2 = c + e2;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e2, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f2(t, a), null === h2(r) && a === h2(t) && (B2 ? (E3(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e2, f2(r, a), A2 || z3 || (A2 = true, I3(J2)));
        return a;
      };
      exports.unstable_shouldYield = M2;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // ../../opt/files/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../opt/files/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa2 = require_react();
      var ca2 = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da2 = /* @__PURE__ */ new Set();
      var ea2 = {};
      function fa2(a, b) {
        ha2(a, b);
        ha2(a + "Capture", b);
      }
      function ha2(a, b) {
        ea2[a] = b;
        for (a = 0; a < b.length; a++) da2.add(b[a]);
      }
      var ia2 = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka2 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la2 = {};
      var ma2 = {};
      function oa2(a) {
        if (ja.call(ma2, a)) return true;
        if (ja.call(la2, a)) return false;
        if (ka2.test(a)) return ma2[a] = true;
        la2[a] = true;
        return false;
      }
      function pa2(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa2(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa2(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e2, f2, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e2;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f2;
        this.removeEmptyString = g;
      }
      var z3 = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z3[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z3[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z3[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z3[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z3[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z3[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z3[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z3[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z3[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra2 = /[\-:]([a-z])/g;
      function sa2(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra2,
          sa2
        );
        z3[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra2, sa2);
        z3[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra2, sa2);
        z3[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z3[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z3.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z3[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta2(a, b, c, d) {
        var e2 = z3.hasOwnProperty(b) ? z3[b] : null;
        if (null !== e2 ? 0 !== e2.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa2(b, c, e2, d) && (c = null), d || null === e2 ? oa2(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e2.mustUseProperty ? a[e2.propertyName] = null === c ? 3 === e2.type ? false : "" : c : (b = e2.attributeName, d = e2.attributeNamespace, null === c ? a.removeAttribute(b) : (e2 = e2.type, c = 3 === e2 || 4 === e2 && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua2 = aa2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va2 = /* @__PURE__ */ Symbol.for("react.element");
      var wa2 = /* @__PURE__ */ Symbol.for("react.portal");
      var ya2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var za2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa2 = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba2 = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca2 = /* @__PURE__ */ Symbol.for("react.context");
      var Da2 = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea2 = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa2 = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga2 = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha2 = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia2 = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja2 = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja2 && a[Ja2] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A2 = Object.assign;
      var La2;
      function Ma2(a) {
        if (void 0 === La2) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La2 = b && b[1] || "";
        }
        return "\n" + La2 + a;
      }
      var Na2 = false;
      function Oa2(a, b) {
        if (!a || Na2) return "";
        Na2 = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l2) {
              var d = l2;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l2) {
              d = l2;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l2) {
              d = l2;
            }
            a();
          }
        } catch (l2) {
          if (l2 && d && "string" === typeof l2.stack) {
            for (var e2 = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e2.length - 1, h2 = f2.length - 1; 1 <= g && 0 <= h2 && e2[g] !== f2[h2]; ) h2--;
            for (; 1 <= g && 0 <= h2; g--, h2--) if (e2[g] !== f2[h2]) {
              if (1 !== g || 1 !== h2) {
                do
                  if (g--, h2--, 0 > h2 || e2[g] !== f2[h2]) {
                    var k3 = "\n" + e2[g].replace(" at new ", " at ");
                    a.displayName && k3.includes("<anonymous>") && (k3 = k3.replace("<anonymous>", a.displayName));
                    return k3;
                  }
                while (1 <= g && 0 <= h2);
              }
              break;
            }
          }
        } finally {
          Na2 = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma2(a) : "";
      }
      function Pa2(a) {
        switch (a.tag) {
          case 5:
            return Ma2(a.type);
          case 16:
            return Ma2("Lazy");
          case 13:
            return Ma2("Suspense");
          case 19:
            return Ma2("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa2(a.type, false), a;
          case 11:
            return a = Oa2(a.type.render, false), a;
          case 1:
            return a = Oa2(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa2(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya2:
            return "Fragment";
          case wa2:
            return "Portal";
          case Aa2:
            return "Profiler";
          case za2:
            return "StrictMode";
          case Ea2:
            return "Suspense";
          case Fa2:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca2:
            return (a.displayName || "Context") + ".Consumer";
          case Ba2:
            return (a._context.displayName || "Context") + ".Provider";
          case Da2:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga2:
            return b = a.displayName || null, null !== b ? b : Qa2(a.type) || "Memo";
          case Ha2:
            b = a._payload;
            a = a._init;
            try {
              return Qa2(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra2(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa2(b);
          case 8:
            return b === za2 ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa2(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta2(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta2(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e2 = c.get, f2 = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e2.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f2.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va2(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa2(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta2(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa2(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya2(a, b) {
        var c = b.checked;
        return A2({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa2(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta2(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa2(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa2(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa2(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e2 = 0; e2 < c.length; e2++) b["$" + c[e2]] = true;
          for (c = 0; c < a.length; c++) e2 = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e2 && (a[c].selected = e2), e2 && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa2(c);
          b = null;
          for (e2 = 0; e2 < a.length; e2++) {
            if (a[e2].value === c) {
              a[e2].selected = true;
              d && (a[e2].defaultSelected = true);
              return;
            }
            null !== b || a[e2].disabled || (b = a[e2]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A2({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa2(c) };
      }
      function ib(a, b) {
        var c = Sa2(b.value), d = Sa2(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e2) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e2);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e2 = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e2) : a[c] = e2;
        }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia2) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e2, f2, g, h2, k3) {
        var l2 = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l2);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e2, f2, g, h2, k3) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e2, f2, g, h2, k3) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l2 = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l2);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e2 = c.return;
          if (null === e2) break;
          var f2 = e2.alternate;
          if (null === f2) {
            d = e2.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e2.child === f2.child) {
            for (f2 = e2.child; f2; ) {
              if (f2 === c) return Xb(e2), a;
              if (f2 === d) return Xb(e2), b;
              f2 = f2.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e2, d = f2;
          else {
            for (var g = false, h2 = e2.child; h2; ) {
              if (h2 === c) {
                g = true;
                c = e2;
                d = f2;
                break;
              }
              if (h2 === d) {
                g = true;
                d = e2;
                c = f2;
                break;
              }
              h2 = h2.sibling;
            }
            if (!g) {
              for (h2 = f2.child; h2; ) {
                if (h2 === c) {
                  g = true;
                  c = f2;
                  d = e2;
                  break;
                }
                if (h2 === d) {
                  g = true;
                  d = f2;
                  c = e2;
                  break;
                }
                h2 = h2.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca2.unstable_scheduleCallback;
      var bc2 = ca2.unstable_cancelCallback;
      var cc2 = ca2.unstable_shouldYield;
      var dc2 = ca2.unstable_requestPaint;
      var B2 = ca2.unstable_now;
      var ec2 = ca2.unstable_getCurrentPriorityLevel;
      var fc2 = ca2.unstable_ImmediatePriority;
      var gc2 = ca2.unstable_UserBlockingPriority;
      var hc2 = ca2.unstable_NormalPriority;
      var ic2 = ca2.unstable_LowPriority;
      var jc2 = ca2.unstable_IdlePriority;
      var kc2 = null;
      var lc2 = null;
      function mc2(a) {
        if (lc2 && "function" === typeof lc2.onCommitFiberRoot) try {
          lc2.onCommitFiberRoot(kc2, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc2 = Math.clz32 ? Math.clz32 : nc2;
      var pc2 = Math.log;
      var qc = Math.LN2;
      function nc2(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc2(a) / qc | 0) | 0;
      }
      var rc2 = 64;
      var sc2 = 4194304;
      function tc2(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc2(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e2 = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h2 = g & ~e2;
          0 !== h2 ? d = tc2(h2) : (f2 &= g, 0 !== f2 && (d = tc2(f2)));
        } else g = c & ~e2, 0 !== g ? d = tc2(g) : 0 !== f2 && (d = tc2(f2));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e2) && (e2 = d & -d, f2 = b & -b, e2 >= f2 || 16 === e2 && 0 !== (f2 & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc2(b), e2 = 1 << c, d |= a[c], b &= ~e2;
        return d;
      }
      function vc2(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc2(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e2 = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
          var g = 31 - oc2(f2), h2 = 1 << g, k3 = e2[g];
          if (-1 === k3) {
            if (0 === (h2 & c) || 0 !== (h2 & d)) e2[g] = vc2(h2, b);
          } else k3 <= b && (a.expiredLanes |= h2);
          f2 &= ~h2;
        }
      }
      function xc2(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc2() {
        var a = rc2;
        rc2 <<= 1;
        0 === (rc2 & 4194240) && (rc2 = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac2(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc2(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e2 = 31 - oc2(c), f2 = 1 << e2;
          b[e2] = 0;
          d[e2] = -1;
          a[e2] = -1;
          c &= ~f2;
        }
      }
      function Cc2(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc2(c), e2 = 1 << d;
          e2 & b | a[d] & b && (a[d] |= b);
          c &= ~e2;
        }
      }
      var C = 0;
      function Dc2(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec2;
      var Fc2;
      var Gc;
      var Hc2;
      var Ic2;
      var Jc2 = false;
      var Kc = [];
      var Lc2 = null;
      var Mc2 = null;
      var Nc2 = null;
      var Oc2 = /* @__PURE__ */ new Map();
      var Pc2 = /* @__PURE__ */ new Map();
      var Qc2 = [];
      var Rc2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc2(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc2 = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc2 = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc2 = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc2.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc2.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e2, f2) {
        if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e2] }, null !== b && (b = Cb(b), null !== b && Fc2(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e2 && -1 === b.indexOf(e2) && b.push(e2);
        return a;
      }
      function Uc2(a, b, c, d, e2) {
        switch (b) {
          case "focusin":
            return Lc2 = Tc(Lc2, a, b, c, d, e2), true;
          case "dragenter":
            return Mc2 = Tc(Mc2, a, b, c, d, e2), true;
          case "mouseover":
            return Nc2 = Tc(Nc2, a, b, c, d, e2), true;
          case "pointerover":
            var f2 = e2.pointerId;
            Oc2.set(f2, Tc(Oc2.get(f2) || null, a, b, c, d, e2));
            return true;
          case "gotpointercapture":
            return f2 = e2.pointerId, Pc2.set(f2, Tc(Pc2.get(f2) || null, a, b, c, d, e2)), true;
        }
        return false;
      }
      function Vc2(a) {
        var b = Wc2(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic2(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc2(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc2(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc2(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc2(a) && c.delete(b);
      }
      function $c() {
        Jc2 = false;
        null !== Lc2 && Xc2(Lc2) && (Lc2 = null);
        null !== Mc2 && Xc2(Mc2) && (Mc2 = null);
        null !== Nc2 && Xc2(Nc2) && (Nc2 = null);
        Oc2.forEach(Zc);
        Pc2.forEach(Zc);
      }
      function ad2(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc2 || (Jc2 = true, ca2.unstable_scheduleCallback(ca2.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad2(b2, a);
        }
        if (0 < Kc.length) {
          ad2(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc2 && ad2(Lc2, a);
        null !== Mc2 && ad2(Mc2, a);
        null !== Nc2 && ad2(Nc2, a);
        Oc2.forEach(b);
        Pc2.forEach(b);
        for (c = 0; c < Qc2.length; c++) d = Qc2[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc2.length && (c = Qc2[0], null === c.blockedOn); ) Vc2(c), null === c.blockedOn && Qc2.shift();
      }
      var cd2 = ua2.ReactCurrentBatchConfig;
      var dd = true;
      function ed2(a, b, c, d) {
        var e2 = C, f2 = cd2.transition;
        cd2.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e2, cd2.transition = f2;
        }
      }
      function gd2(a, b, c, d) {
        var e2 = C, f2 = cd2.transition;
        cd2.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e2, cd2.transition = f2;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e2 = Yc2(a, b, c, d);
          if (null === e2) hd2(a, b, d, id2, c), Sc2(a, d);
          else if (Uc2(e2, a, b, c, d)) d.stopPropagation();
          else if (Sc2(a, d), b & 4 && -1 < Rc2.indexOf(a)) {
            for (; null !== e2; ) {
              var f2 = Cb(e2);
              null !== f2 && Ec2(f2);
              f2 = Yc2(a, b, c, d);
              null === f2 && hd2(a, b, d, id2, c);
              if (f2 === e2) break;
              e2 = f2;
            }
            null !== e2 && d.stopPropagation();
          } else hd2(a, b, d, null, c);
        }
      }
      var id2 = null;
      function Yc2(a, b, c, d) {
        id2 = null;
        a = xb(d);
        a = Wc2(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id2 = a;
        return null;
      }
      function jd(a) {
        switch (a) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec2()) {
              case fc2:
                return 1;
              case gc2:
                return 4;
              case hc2:
              case ic2:
                return 16;
              case jc2:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld2 = null;
      var md2 = null;
      function nd() {
        if (md2) return md2;
        var a, b = ld2, c = b.length, d, e2 = "value" in kd ? kd.value : kd.textContent, f2 = e2.length;
        for (a = 0; a < c && b[a] === e2[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e2[f2 - d]; d++) ;
        return md2 = e2.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd2() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e2, f2, g) {
          this._reactName = b2;
          this._targetInst = e2;
          this.type = d;
          this.nativeEvent = f2;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
          this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd2 : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd2);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd2);
        }, persist: function() {
        }, isPersistent: pd2 });
        return b;
      }
      var sd2 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td2 = rd(sd2);
      var ud2 = A2({}, sd2, { view: 0, detail: 0 });
      var vd = rd(ud2);
      var wd2;
      var xd2;
      var yd;
      var Ad = A2({}, ud2, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd2 = a.screenX - yd.screenX, xd2 = a.screenY - yd.screenY) : xd2 = wd2 = 0, yd = a);
        return wd2;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd2;
      } });
      var Bd2 = rd(Ad);
      var Cd = A2({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A2({}, ud2, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A2({}, sd2, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A2({}, sd2, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A2({}, sd2, { data: 0 });
      var Ld = rd(Kd);
      var Md2 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd2(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd2;
      }
      var Qd2 = A2({}, ud2, { key: function(a) {
        if (a.key) {
          var b = Md2[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd2);
      var Sd = A2({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A2({}, ud2, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A2({}, sd2, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd2 = A2({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd2 = rd(Yd2);
      var $d = [9, 13, 27, 32];
      var ae3 = ia2 && "CompositionEvent" in window;
      var be3 = null;
      ia2 && "documentMode" in document && (be3 = document.documentMode);
      var ce3 = ia2 && "TextEvent" in window && !be3;
      var de3 = ia2 && (!ae3 || be3 && 8 < be3 && 11 >= be3);
      var ee2 = String.fromCharCode(32);
      var fe3 = false;
      function ge2(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he3(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie3 = false;
      function je3(a, b) {
        switch (a) {
          case "compositionend":
            return he3(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe3 = true;
            return ee2;
          case "textInput":
            return a = b.data, a === ee2 && fe3 ? null : a;
          default:
            return null;
        }
      }
      function ke3(a, b) {
        if (ie3) return "compositionend" === a || !ae3 && ge2(a, b) ? (a = nd(), md2 = ld2 = kd = null, ie3 = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de3 && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le3 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le3[a.type] : "textarea" === b ? true : false;
      }
      function ne3(a, b, c, d) {
        Eb(d);
        b = oe2(b, "onChange");
        0 < b.length && (c = new td2("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe3 = null;
      var qe3 = null;
      function re3(a) {
        se3(a, 0);
      }
      function te3(a) {
        var b = ue3(a);
        if (Wa2(b)) return a;
      }
      function ve3(a, b) {
        if ("change" === a) return b;
      }
      var we3 = false;
      if (ia2) {
        if (ia2) {
          ye3 = "oninput" in document;
          if (!ye3) {
            ze3 = document.createElement("div");
            ze3.setAttribute("oninput", "return;");
            ye3 = "function" === typeof ze3.oninput;
          }
          xe3 = ye3;
        } else xe3 = false;
        we3 = xe3 && (!document.documentMode || 9 < document.documentMode);
      }
      var xe3;
      var ye3;
      var ze3;
      function Ae2() {
        pe3 && (pe3.detachEvent("onpropertychange", Be3), qe3 = pe3 = null);
      }
      function Be3(a) {
        if ("value" === a.propertyName && te3(qe3)) {
          var b = [];
          ne3(b, qe3, a, xb(a));
          Jb(re3, b);
        }
      }
      function Ce3(a, b, c) {
        "focusin" === a ? (Ae2(), pe3 = b, qe3 = c, pe3.attachEvent("onpropertychange", Be3)) : "focusout" === a && Ae2();
      }
      function De2(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te3(qe3);
      }
      function Ee2(a, b) {
        if ("click" === a) return te3(b);
      }
      function Fe2(a, b) {
        if ("input" === a || "change" === a) return te3(b);
      }
      function Ge3(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He3 = "function" === typeof Object.is ? Object.is : Ge3;
      function Ie3(a, b) {
        if (He3(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e2 = c[d];
          if (!ja.call(b, e2) || !He3(a[e2], b[e2])) return false;
        }
        return true;
      }
      function Je3(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke3(a, b) {
        var c = Je3(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je3(c);
        }
      }
      function Le3(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le3(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me3() {
        for (var a = window, b = Xa2(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa2(a.document);
        }
        return b;
      }
      function Ne3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe3(a) {
        var b = Me3(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le3(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne3(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e2 = c.textContent.length, f2 = Math.min(d.start, e2);
              d = void 0 === d.end ? f2 : Math.min(d.end, e2);
              !a.extend && f2 > d && (e2 = d, d = f2, f2 = e2);
              e2 = Ke3(c, f2);
              var g = Ke3(
                c,
                d
              );
              e2 && g && (1 !== a.rangeCount || a.anchorNode !== e2.node || a.anchorOffset !== e2.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e2.node, e2.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe3 = ia2 && "documentMode" in document && 11 >= document.documentMode;
      var Qe3 = null;
      var Re3 = null;
      var Se3 = null;
      var Te3 = false;
      function Ue3(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te3 || null == Qe3 || Qe3 !== Xa2(d) || (d = Qe3, "selectionStart" in d && Ne3(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se3 && Ie3(Se3, d) || (Se3 = d, d = oe2(Re3, "onSelect"), 0 < d.length && (b = new td2("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe3)));
      }
      function Ve2(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We3 = { animationend: Ve2("Animation", "AnimationEnd"), animationiteration: Ve2("Animation", "AnimationIteration"), animationstart: Ve2("Animation", "AnimationStart"), transitionend: Ve2("Transition", "TransitionEnd") };
      var Xe3 = {};
      var Ye3 = {};
      ia2 && (Ye3 = document.createElement("div").style, "AnimationEvent" in window || (delete We3.animationend.animation, delete We3.animationiteration.animation, delete We3.animationstart.animation), "TransitionEvent" in window || delete We3.transitionend.transition);
      function Ze3(a) {
        if (Xe3[a]) return Xe3[a];
        if (!We3[a]) return a;
        var b = We3[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye3) return Xe3[a] = b[c];
        return a;
      }
      var $e3 = Ze3("animationend");
      var af = Ze3("animationiteration");
      var bf = Ze3("animationstart");
      var cf = Ze3("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa2(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e3, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha2("onMouseEnter", ["mouseout", "mouseover"]);
      ha2("onMouseLeave", ["mouseout", "mouseover"]);
      ha2("onPointerEnter", ["pointerout", "pointerover"]);
      ha2("onPointerLeave", ["pointerout", "pointerover"]);
      fa2("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa2("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa2("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa2("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se3(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e2 = d.event;
          d = d.listeners;
          a: {
            var f2 = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h2 = d[g], k3 = h2.instance, l2 = h2.currentTarget;
              h2 = h2.listener;
              if (k3 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h2, l2);
              f2 = k3;
            }
            else for (g = 0; g < d.length; g++) {
              h2 = d[g];
              k3 = h2.instance;
              l2 = h2.currentTarget;
              h2 = h2.listener;
              if (k3 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h2, l2);
              f2 = k3;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D2(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da2.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e2 = ed2;
            break;
          case 4:
            e2 = gd2;
            break;
          default:
            e2 = fd;
        }
        c = e2.bind(null, b, c, a);
        e2 = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e2 = true);
        d ? void 0 !== e2 ? a.addEventListener(b, c, { capture: true, passive: e2 }) : a.addEventListener(b, c, true) : void 0 !== e2 ? a.addEventListener(b, c, { passive: e2 }) : a.addEventListener(b, c, false);
      }
      function hd2(a, b, c, d, e2) {
        var f2 = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h2 = d.stateNode.containerInfo;
            if (h2 === e2 || 8 === h2.nodeType && h2.parentNode === e2) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k3 = g.tag;
              if (3 === k3 || 4 === k3) {
                if (k3 = g.stateNode.containerInfo, k3 === e2 || 8 === k3.nodeType && k3.parentNode === e2) return;
              }
              g = g.return;
            }
            for (; null !== h2; ) {
              g = Wc2(h2);
              if (null === g) return;
              k3 = g.tag;
              if (5 === k3 || 6 === k3) {
                d = f2 = g;
                continue a;
              }
              h2 = h2.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f2, e3 = xb(c), g2 = [];
          a: {
            var h3 = df.get(a);
            if (void 0 !== h3) {
              var k4 = td2, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k4 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k4 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k4 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k4 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k4 = Bd2;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k4 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k4 = Vd;
                  break;
                case $e3:
                case af:
                case bf:
                  k4 = Hd;
                  break;
                case cf:
                  k4 = Xd;
                  break;
                case "scroll":
                  k4 = vd;
                  break;
                case "wheel":
                  k4 = Zd2;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k4 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k4 = Td;
              }
              var t = 0 !== (b & 4), J2 = !t && "scroll" === a, x2 = t ? null !== h3 ? h3 + "Capture" : null : h3;
              t = [];
              for (var w2 = d2, u; null !== w2; ) {
                u = w2;
                var F2 = u.stateNode;
                5 === u.tag && null !== F2 && (u = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t.push(tf(w2, F2, u))));
                if (J2) break;
                w2 = w2.return;
              }
              0 < t.length && (h3 = new k4(h3, n, null, c, e3), g2.push({ event: h3, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h3 = "mouseover" === a || "pointerover" === a;
              k4 = "mouseout" === a || "pointerout" === a;
              if (h3 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc2(n) || n[uf])) break a;
              if (k4 || h3) {
                h3 = e3.window === e3 ? e3 : (h3 = e3.ownerDocument) ? h3.defaultView || h3.parentWindow : window;
                if (k4) {
                  if (n = c.relatedTarget || c.toElement, k4 = d2, n = n ? Wc2(n) : null, null !== n && (J2 = Vb(n), n !== J2 || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k4 = null, n = d2;
                if (k4 !== n) {
                  t = Bd2;
                  F2 = "onMouseLeave";
                  x2 = "onMouseEnter";
                  w2 = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
                  J2 = null == k4 ? h3 : ue3(k4);
                  u = null == n ? h3 : ue3(n);
                  h3 = new t(F2, w2 + "leave", k4, c, e3);
                  h3.target = J2;
                  h3.relatedTarget = u;
                  F2 = null;
                  Wc2(e3) === d2 && (t = new t(x2, w2 + "enter", n, c, e3), t.target = u, t.relatedTarget = J2, F2 = t);
                  J2 = F2;
                  if (k4 && n) b: {
                    t = k4;
                    x2 = n;
                    w2 = 0;
                    for (u = t; u; u = vf(u)) w2++;
                    u = 0;
                    for (F2 = x2; F2; F2 = vf(F2)) u++;
                    for (; 0 < w2 - u; ) t = vf(t), w2--;
                    for (; 0 < u - w2; ) x2 = vf(x2), u--;
                    for (; w2--; ) {
                      if (t === x2 || null !== x2 && t === x2.alternate) break b;
                      t = vf(t);
                      x2 = vf(x2);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k4 && wf(g2, h3, k4, t, false);
                  null !== n && null !== J2 && wf(g2, J2, n, t, true);
                }
              }
            }
            a: {
              h3 = d2 ? ue3(d2) : window;
              k4 = h3.nodeName && h3.nodeName.toLowerCase();
              if ("select" === k4 || "input" === k4 && "file" === h3.type) var na2 = ve3;
              else if (me3(h3)) if (we3) na2 = Fe2;
              else {
                na2 = De2;
                var xa2 = Ce3;
              }
              else (k4 = h3.nodeName) && "input" === k4.toLowerCase() && ("checkbox" === h3.type || "radio" === h3.type) && (na2 = Ee2);
              if (na2 && (na2 = na2(a, d2))) {
                ne3(g2, na2, c, e3);
                break a;
              }
              xa2 && xa2(a, h3, d2);
              "focusout" === a && (xa2 = h3._wrapperState) && xa2.controlled && "number" === h3.type && cb(h3, "number", h3.value);
            }
            xa2 = d2 ? ue3(d2) : window;
            switch (a) {
              case "focusin":
                if (me3(xa2) || "true" === xa2.contentEditable) Qe3 = xa2, Re3 = d2, Se3 = null;
                break;
              case "focusout":
                Se3 = Re3 = Qe3 = null;
                break;
              case "mousedown":
                Te3 = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te3 = false;
                Ue3(g2, c, e3);
                break;
              case "selectionchange":
                if (Pe3) break;
              case "keydown":
              case "keyup":
                Ue3(g2, c, e3);
            }
            var $a2;
            if (ae3) b: {
              switch (a) {
                case "compositionstart":
                  var ba2 = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba2 = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba2 = "onCompositionUpdate";
                  break b;
              }
              ba2 = void 0;
            }
            else ie3 ? ge2(a, c) && (ba2 = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba2 = "onCompositionStart");
            ba2 && (de3 && "ko" !== c.locale && (ie3 || "onCompositionStart" !== ba2 ? "onCompositionEnd" === ba2 && ie3 && ($a2 = nd()) : (kd = e3, ld2 = "value" in kd ? kd.value : kd.textContent, ie3 = true)), xa2 = oe2(d2, ba2), 0 < xa2.length && (ba2 = new Ld(ba2, a, null, c, e3), g2.push({ event: ba2, listeners: xa2 }), $a2 ? ba2.data = $a2 : ($a2 = he3(c), null !== $a2 && (ba2.data = $a2))));
            if ($a2 = ce3 ? je3(a, c) : ke3(a, c)) d2 = oe2(d2, "onBeforeInput"), 0 < d2.length && (e3 = new Ld("onBeforeInput", "beforeinput", null, c, e3), g2.push({ event: e3, listeners: d2 }), e3.data = $a2);
          }
          se3(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe2(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e2 = a, f2 = e2.stateNode;
          5 === e2.tag && null !== f2 && (e2 = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e2)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e2)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e2) {
        for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
          var h2 = c, k3 = h2.alternate, l2 = h2.stateNode;
          if (null !== k3 && k3 === d) break;
          5 === h2.tag && null !== l2 && (h2 = l2, e2 ? (k3 = Kb(c, f2), null != k3 && g.unshift(tf(c, k3, h2))) : e2 || (k3 = Kb(c, f2), null != k3 && g.push(tf(c, k3, h2))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e2 = c.nextSibling;
          a.removeChild(c);
          if (e2 && 8 === e2.nodeType) if (c = e2.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e2);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e2;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc2(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue3(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E3(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G2(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H2 = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e2 = {}, f2;
        for (f2 in c) e2[f2] = b[f2];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e2);
        return e2;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E3(Wf);
        E3(H2);
      }
      function ag(a, b, c) {
        if (H2.current !== Vf) throw Error(p(168));
        G2(H2, b);
        G2(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e2 in d) if (!(e2 in b)) throw Error(p(108, Ra2(a) || "Unknown", e2));
        return A2({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H2.current;
        G2(H2, a);
        G2(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E3(Wf), E3(H2), G2(H2, a)) : E3(Wf);
        G2(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e2) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc2, jg), e2;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e2 = 32 - oc2(d) - 1;
        d &= ~(1 << e2);
        c += 1;
        var f2 = 32 - oc2(b) + e2;
        if (30 < f2) {
          var g = e2 - e2 % 5;
          f2 = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e2 -= g;
          rg = 1 << 32 - oc2(b) + e2 | c << e2 | d;
          sg = f2 + a;
        } else rg = 1 << f2 | c << e2 | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I3 = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I3) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I3 = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I3 = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I3) return Fg(a), I3 = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I3 = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua2.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e2 = d, f2 = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
            b = function(a2) {
              var b2 = e2.refs;
              null === a2 ? delete b2[f2] : b2[f2] = a2;
            };
            b._stringRef = f2;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e2(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f2(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h2(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k3(a2, b2, c2, d2) {
          var f3 = c2.type;
          if (f3 === ya2) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha2 && Ng(f3) === b2.type)) return d2 = e2(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l2(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f3) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q2(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va2:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa2:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha2:
                var d2 = b2._init;
                return q2(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e3 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e3 ? null : h2(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va2:
                return c2.key === e3 ? k3(a2, b2, c2, d2) : null;
              case wa2:
                return c2.key === e3 ? l2(a2, b2, c2, d2) : null;
              case Ha2:
                return e3 = c2._init, r(
                  a2,
                  b2,
                  e3(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e3 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e3) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h2(b2, a2, "" + d2, e3);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va2:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k3(b2, a2, d2, e3);
              case wa2:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e3);
              case Ha2:
                var f3 = d2._init;
                return y(a2, b2, c2, f3(d2._payload), e3);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e3, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e3, g2, h3, k4) {
          for (var l3 = null, m2 = null, u = g2, w2 = g2 = 0, x2 = null; null !== u && w2 < h3.length; w2++) {
            u.index > w2 ? (x2 = u, u = null) : x2 = u.sibling;
            var n2 = r(e3, u, h3[w2], k4);
            if (null === n2) {
              null === u && (u = x2);
              break;
            }
            a && u && null === n2.alternate && b(e3, u);
            g2 = f2(n2, g2, w2);
            null === m2 ? l3 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x2;
          }
          if (w2 === h3.length) return c(e3, u), I3 && tg(e3, w2), l3;
          if (null === u) {
            for (; w2 < h3.length; w2++) u = q2(e3, h3[w2], k4), null !== u && (g2 = f2(u, g2, w2), null === m2 ? l3 = u : m2.sibling = u, m2 = u);
            I3 && tg(e3, w2);
            return l3;
          }
          for (u = d(e3, u); w2 < h3.length; w2++) x2 = y(u, e3, w2, h3[w2], k4), null !== x2 && (a && null !== x2.alternate && u.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m2 ? l3 = x2 : m2.sibling = x2, m2 = x2);
          a && u.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w2);
          return l3;
        }
        function t(e3, g2, h3, k4) {
          var l3 = Ka(h3);
          if ("function" !== typeof l3) throw Error(p(150));
          h3 = l3.call(h3);
          if (null == h3) throw Error(p(151));
          for (var u = l3 = null, m2 = g2, w2 = g2 = 0, x2 = null, n2 = h3.next(); null !== m2 && !n2.done; w2++, n2 = h3.next()) {
            m2.index > w2 ? (x2 = m2, m2 = null) : x2 = m2.sibling;
            var t2 = r(e3, m2, n2.value, k4);
            if (null === t2) {
              null === m2 && (m2 = x2);
              break;
            }
            a && m2 && null === t2.alternate && b(e3, m2);
            g2 = f2(t2, g2, w2);
            null === u ? l3 = t2 : u.sibling = t2;
            u = t2;
            m2 = x2;
          }
          if (n2.done) return c(
            e3,
            m2
          ), I3 && tg(e3, w2), l3;
          if (null === m2) {
            for (; !n2.done; w2++, n2 = h3.next()) n2 = q2(e3, n2.value, k4), null !== n2 && (g2 = f2(n2, g2, w2), null === u ? l3 = n2 : u.sibling = n2, u = n2);
            I3 && tg(e3, w2);
            return l3;
          }
          for (m2 = d(e3, m2); !n2.done; w2++, n2 = h3.next()) n2 = y(m2, e3, w2, n2.value, k4), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w2 : n2.key), g2 = f2(n2, g2, w2), null === u ? l3 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w2);
          return l3;
        }
        function J2(a2, d2, f3, h3) {
          "object" === typeof f3 && null !== f3 && f3.type === ya2 && null === f3.key && (f3 = f3.props.children);
          if ("object" === typeof f3 && null !== f3) {
            switch (f3.$$typeof) {
              case va2:
                a: {
                  for (var k4 = f3.key, l3 = d2; null !== l3; ) {
                    if (l3.key === k4) {
                      k4 = f3.type;
                      if (k4 === ya2) {
                        if (7 === l3.tag) {
                          c(a2, l3.sibling);
                          d2 = e2(l3, f3.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l3.elementType === k4 || "object" === typeof k4 && null !== k4 && k4.$$typeof === Ha2 && Ng(k4) === l3.type) {
                        c(a2, l3.sibling);
                        d2 = e2(l3, f3.props);
                        d2.ref = Lg(a2, l3, f3);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l3);
                      break;
                    } else b(a2, l3);
                    l3 = l3.sibling;
                  }
                  f3.type === ya2 ? (d2 = Tg(f3.props.children, a2.mode, h3, f3.key), d2.return = a2, a2 = d2) : (h3 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h3), h3.ref = Lg(a2, d2, f3), h3.return = a2, a2 = h3);
                }
                return g(a2);
              case wa2:
                a: {
                  for (l3 = f3.key; null !== d2; ) {
                    if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                      c(a2, d2.sibling);
                      d2 = e2(d2, f3.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f3, a2.mode, h3);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha2:
                return l3 = f3._init, J2(a2, d2, l3(f3._payload), h3);
            }
            if (eb(f3)) return n(a2, d2, f3, h3);
            if (Ka(f3)) return t(a2, d2, f3, h3);
            Mg(a2, f3);
          }
          return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e2(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h3), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J2;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E3(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e2 = b.interleaved;
        null === e2 ? (c.next = c, gh(b)) : (c.next = e2.next, e2.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K2 & 2)) {
          var e2 = d.pending;
          null === e2 ? b.next = b : (b.next = e2.next, e2.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e2 = d.interleaved;
        null === e2 ? (b.next = b, gh(d)) : (b.next = e2.next, e2.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc2(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e2 = null, f2 = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f2 ? e2 = f2 = g : f2 = f2.next = g;
              c = c.next;
            } while (null !== c);
            null === f2 ? e2 = f2 = b : f2 = f2.next = b;
          } else e2 = f2 = b;
          c = { baseState: d.baseState, firstBaseUpdate: e2, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e2 = a.updateQueue;
        jh = false;
        var f2 = e2.firstBaseUpdate, g = e2.lastBaseUpdate, h2 = e2.shared.pending;
        if (null !== h2) {
          e2.shared.pending = null;
          var k3 = h2, l2 = k3.next;
          k3.next = null;
          null === g ? f2 = l2 : g.next = l2;
          g = k3;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h2 = m.lastBaseUpdate, h2 !== g && (null === h2 ? m.firstBaseUpdate = l2 : h2.next = l2, m.lastBaseUpdate = k3));
        }
        if (null !== f2) {
          var q2 = e2.baseState;
          g = 0;
          m = l2 = k3 = null;
          h2 = f2;
          do {
            var r = h2.lane, y = h2.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h2.tag,
                payload: h2.payload,
                callback: h2.callback,
                next: null
              });
              a: {
                var n = a, t = h2;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q2 = n.call(y, q2, r);
                      break a;
                    }
                    q2 = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q2, r) : n;
                    if (null === r || void 0 === r) break a;
                    q2 = A2({}, q2, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h2.callback && 0 !== h2.lane && (a.flags |= 64, r = e2.effects, null === r ? e2.effects = [h2] : r.push(h2));
            } else y = { eventTime: y, lane: r, tag: h2.tag, payload: h2.payload, callback: h2.callback, next: null }, null === m ? (l2 = m = y, k3 = q2) : m = m.next = y, g |= r;
            h2 = h2.next;
            if (null === h2) if (h2 = e2.shared.pending, null === h2) break;
            else r = h2, h2 = r.next, r.next = null, e2.lastBaseUpdate = r, e2.shared.pending = null;
          } while (1);
          null === m && (k3 = q2);
          e2.baseState = k3;
          e2.firstBaseUpdate = l2;
          e2.lastBaseUpdate = m;
          b = e2.shared.interleaved;
          if (null !== b) {
            e2 = b;
            do
              g |= e2.lane, e2 = e2.next;
            while (e2 !== b);
          } else null === f2 && (e2.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q2;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e2 = d.callback;
          if (null !== e2) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e2) throw Error(p(191, e2));
            e2.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G2(wh, b);
        G2(vh, a);
        G2(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E3(uh);
        G2(uh, b);
      }
      function zh() {
        E3(uh);
        E3(vh);
        E3(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G2(vh, a), G2(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E3(uh), E3(vh));
      }
      var L2 = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua2.ReactCurrentDispatcher;
      var Gh = ua2.ReactCurrentBatchConfig;
      var Hh = 0;
      var M2 = null;
      var N3 = null;
      var O2 = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P2() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He3(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e2, f2) {
        Hh = f2;
        M2 = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e2);
        if (Jh) {
          f2 = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f2) throw Error(p(301));
            f2 += 1;
            O2 = N3 = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e2);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N3 && null !== N3.next;
        Hh = 0;
        O2 = N3 = M2 = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O2 ? M2.memoizedState = O2 = a : O2 = O2.next = a;
        return O2;
      }
      function Uh() {
        if (null === N3) {
          var a = M2.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N3.next;
        var b = null === O2 ? M2.memoizedState : O2.next;
        if (null !== b) O2 = b, N3 = a;
        else {
          if (null === a) throw Error(p(310));
          N3 = a;
          a = { memoizedState: N3.memoizedState, baseState: N3.baseState, baseQueue: N3.baseQueue, queue: N3.queue, next: null };
          null === O2 ? M2.memoizedState = O2 = a : O2 = O2.next = a;
        }
        return O2;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N3, e2 = d.baseQueue, f2 = c.pending;
        if (null !== f2) {
          if (null !== e2) {
            var g = e2.next;
            e2.next = f2.next;
            f2.next = g;
          }
          d.baseQueue = e2 = f2;
          c.pending = null;
        }
        if (null !== e2) {
          f2 = e2.next;
          d = d.baseState;
          var h2 = g = null, k3 = null, l2 = f2;
          do {
            var m = l2.lane;
            if ((Hh & m) === m) null !== k3 && (k3 = k3.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
            else {
              var q2 = {
                lane: m,
                action: l2.action,
                hasEagerState: l2.hasEagerState,
                eagerState: l2.eagerState,
                next: null
              };
              null === k3 ? (h2 = k3 = q2, g = d) : k3 = k3.next = q2;
              M2.lanes |= m;
              rh |= m;
            }
            l2 = l2.next;
          } while (null !== l2 && l2 !== f2);
          null === k3 ? g = d : k3.next = h2;
          He3(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k3;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e2 = a;
          do
            f2 = e2.lane, M2.lanes |= f2, rh |= f2, e2 = e2.next;
          while (e2 !== a);
        } else null === e2 && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e2 = c.pending, f2 = b.memoizedState;
        if (null !== e2) {
          c.pending = null;
          var g = e2 = e2.next;
          do
            f2 = a(f2, g.action), g = g.next;
          while (g !== e2);
          He3(f2, b.memoizedState) || (dh = true);
          b.memoizedState = f2;
          null === b.baseQueue && (b.baseState = f2);
          c.lastRenderedState = f2;
        }
        return [f2, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M2, d = Uh(), e2 = b(), f2 = !He3(d.memoizedState, e2);
        f2 && (d.memoizedState = e2, dh = true);
        d = d.queue;
        $h(ai2.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f2 || null !== O2 && O2.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e2, b), void 0, null);
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e2);
        }
        return e2;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei2(b) && fi(a);
      }
      function ai2(a, b, c) {
        return c(function() {
          ei2(b) && fi(a);
        });
      }
      function ei2(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He3(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi2(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii2.bind(null, M2, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji2() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e2 = Th();
        M2.flags |= a;
        e2.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e2 = Uh();
        d = void 0 === d ? null : d;
        var f2 = void 0;
        if (null !== N3) {
          var g = N3.memoizedState;
          f2 = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e2.memoizedState = bi(b, c, f2, d);
            return;
          }
        }
        M2.flags |= a;
        e2.memoizedState = bi(1 | b, c, f2, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni2(a, b) {
        return li(4, 2, a, b);
      }
      function oi2(a, b) {
        return li(4, 4, a, b);
      }
      function pi2(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi2(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi2.bind(null, b, a), c);
      }
      function ri2() {
      }
      function si2(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti2(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui2(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He3(c, b) || (c = yc2(), M2.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi2() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi2(a)) Ai2(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e2 = R3();
          gi2(c, a, d, e2);
          Bi2(c, b, d);
        }
      }
      function ii2(a, b, c) {
        var d = yi(a), e2 = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi2(a)) Ai2(b, e2);
        else {
          var f2 = a.alternate;
          if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
            var g = b.lastRenderedState, h2 = f2(g, c);
            e2.hasEagerState = true;
            e2.eagerState = h2;
            if (He3(h2, g)) {
              var k3 = b.interleaved;
              null === k3 ? (e2.next = e2, gh(b)) : (e2.next = k3.next, k3.next = e2);
              b.interleaved = e2;
              return;
            }
          } catch (l2) {
          } finally {
          }
          c = hh(a, b, e2, d);
          null !== c && (e2 = R3(), gi2(c, a, d, e2), Bi2(c, b, d));
        }
      }
      function zi2(a) {
        var b = a.alternate;
        return a === M2 || null !== b && b === M2;
      }
      function Ai2(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi2(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc2(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P2, useContext: P2, useEffect: P2, useImperativeHandle: P2, useInsertionEffect: P2, useLayoutEffect: P2, useMemo: P2, useReducer: P2, useRef: P2, useState: P2, useDebugValue: P2, useDeferredValue: P2, useTransition: P2, useMutableSource: P2, useSyncExternalStore: P2, useId: P2, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi2.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M2, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri2, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M2, e2 = Th();
        if (I3) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e2.memoizedState = c;
        var f2 = { value: c, getSnapshot: b };
        e2.queue = f2;
        mi(ai2.bind(
          null,
          d,
          f2,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f2, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q2.identifierPrefix;
        if (I3) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc2(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si2,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi2,
        useInsertionEffect: ni2,
        useLayoutEffect: oi2,
        useMemo: ti2,
        useReducer: Wh,
        useRef: ji2,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri2,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui2(b, N3.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi2,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si2, useContext: eh, useEffect: $h, useImperativeHandle: qi2, useInsertionEffect: ni2, useLayoutEffect: oi2, useMemo: ti2, useReducer: Xh, useRef: ji2, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri2, useDeferredValue: function(a) {
        var b = Uh();
        return null === N3 ? b.memoizedState = a : ui2(b, N3.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi2, unstable_isNewReconciler: false };
      function Ci2(a, b) {
        if (a && a.defaultProps) {
          b = A2({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di2(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A2({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei2 = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi2(b, a, e2, d), oh(b, a, e2));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.tag = 1;
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi2(b, a, e2, d), oh(b, a, e2));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R3(), d = yi(a), e2 = mh(c, d);
        e2.tag = 2;
        void 0 !== b && null !== b && (e2.callback = b);
        b = nh(a, e2, d);
        null !== b && (gi2(b, a, d, c), oh(b, a, d));
      } };
      function Fi2(a, b, c, d, e2, f2, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie3(c, d) || !Ie3(e2, f2) : true;
      }
      function Gi2(a, b, c) {
        var d = false, e2 = Vf;
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e2 = Zf(b) ? Xf : H2.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e2) : Vf);
        b = new b(c, f2);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei2;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e2, a.__reactInternalMemoizedMaskedChildContext = f2);
        return b;
      }
      function Hi2(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei2.enqueueReplaceState(b, b.state, null);
      }
      function Ii2(a, b, c, d) {
        var e2 = a.stateNode;
        e2.props = c;
        e2.state = a.memoizedState;
        e2.refs = {};
        kh(a);
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? e2.context = eh(f2) : (f2 = Zf(b) ? Xf : H2.current, e2.context = Yf(a, f2));
        e2.state = a.memoizedState;
        f2 = b.getDerivedStateFromProps;
        "function" === typeof f2 && (Di2(a, b, f2, c), e2.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e2.getSnapshotBeforeUpdate || "function" !== typeof e2.UNSAFE_componentWillMount && "function" !== typeof e2.componentWillMount || (b = e2.state, "function" === typeof e2.componentWillMount && e2.componentWillMount(), "function" === typeof e2.UNSAFE_componentWillMount && e2.UNSAFE_componentWillMount(), b !== e2.state && Ei2.enqueueReplaceState(e2, e2.state, null), qh(a, c, e2, d), e2.state = a.memoizedState);
        "function" === typeof e2.componentDidMount && (a.flags |= 4194308);
      }
      function Ji2(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa2(d), d = d.return;
          while (d);
          var e2 = c;
        } catch (f2) {
          e2 = "\nError generating stack: " + f2.message + "\n" + f2.stack;
        }
        return { value: a, source: b, stack: e2, digest: null };
      }
      function Ki2(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li2(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi2 = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi2 || (Oi2 = true, Pi2 = d);
          Li2(a, b);
        };
        return c;
      }
      function Qi2(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e2 = b.value;
          c.payload = function() {
            return d(e2);
          };
          c.callback = function() {
            Li2(a, b);
          };
        }
        var f2 = a.stateNode;
        null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
          Li2(a, b);
          "function" !== typeof d && (null === Ri2 ? Ri2 = /* @__PURE__ */ new Set([this]) : Ri2.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si2(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi2();
          var e2 = /* @__PURE__ */ new Set();
          d.set(b, e2);
        } else e2 = d.get(b), void 0 === e2 && (e2 = /* @__PURE__ */ new Set(), d.set(b, e2));
        e2.has(c) || (e2.add(c), a = Ti2.bind(null, a, b, c), b.then(a, a));
      }
      function Ui2(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi2(a, b, c, d, e2) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e2;
        return a;
      }
      var Wi2 = ua2.ReactCurrentOwner;
      var dh = false;
      function Xi2(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi2(a, b, c, d, e2) {
        c = c.render;
        var f2 = b.ref;
        ch(b, e2);
        d = Nh(a, b, c, d, f2, e2);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi2(a, b, e2);
        I3 && c && vg(b);
        b.flags |= 1;
        Xi2(a, b, d, e2);
        return b.child;
      }
      function $i2(a, b, c, d, e2) {
        if (null === a) {
          var f2 = c.type;
          if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e2);
          a = Rg(c.type, null, d, b, b.mode, e2);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f2 = a.child;
        if (0 === (a.lanes & e2)) {
          var g = f2.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie3;
          if (c(g, d) && a.ref === b.ref) return Zi2(a, b, e2);
        }
        b.flags |= 1;
        a = Pg(f2, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e2) {
        if (null !== a) {
          var f2 = a.memoizedProps;
          if (Ie3(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e2)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi2(a, b, e2);
        }
        return cj(a, b, c, d, e2);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e2 = d.children, f2 = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G2(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G2(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f2 ? f2.baseLanes : c;
          G2(ej, fj);
          fj |= d;
        }
        else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G2(ej, fj), fj |= d;
        Xi2(a, b, e2, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e2) {
        var f2 = Zf(c) ? Xf : H2.current;
        f2 = Yf(b, f2);
        ch(b, e2);
        c = Nh(a, b, c, d, f2, e2);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi2(a, b, e2);
        I3 && d && vg(b);
        b.flags |= 1;
        Xi2(a, b, c, e2);
        return b.child;
      }
      function hj(a, b, c, d, e2) {
        if (Zf(c)) {
          var f2 = true;
          cg(b);
        } else f2 = false;
        ch(b, e2);
        if (null === b.stateNode) ij(a, b), Gi2(b, c, d), Ii2(b, c, d, e2), d = true;
        else if (null === a) {
          var g = b.stateNode, h2 = b.memoizedProps;
          g.props = h2;
          var k3 = g.context, l2 = c.contextType;
          "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H2.current, l2 = Yf(b, l2));
          var m = c.getDerivedStateFromProps, q2 = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h2 !== d || k3 !== l2) && Hi2(b, g, d, l2);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          k3 = b.memoizedState;
          h2 !== d || r !== k3 || Wf.current || jh ? ("function" === typeof m && (Di2(b, c, m, d), k3 = b.memoizedState), (h2 = jh || Fi2(b, c, h2, d, r, k3, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k3), g.props = d, g.state = k3, g.context = l2, d = h2) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h2 = b.memoizedProps;
          l2 = b.type === b.elementType ? h2 : Ci2(b.type, h2);
          g.props = l2;
          q2 = b.pendingProps;
          r = g.context;
          k3 = c.contextType;
          "object" === typeof k3 && null !== k3 ? k3 = eh(k3) : (k3 = Zf(c) ? Xf : H2.current, k3 = Yf(b, k3));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h2 !== q2 || r !== k3) && Hi2(b, g, d, k3);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          var n = b.memoizedState;
          h2 !== q2 || r !== n || Wf.current || jh ? ("function" === typeof y && (Di2(b, c, y, d), n = b.memoizedState), (l2 = jh || Fi2(b, c, l2, d, r, n, k3) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k3), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k3)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k3, d = l2) : ("function" !== typeof g.componentDidUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h2 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f2, e2);
      }
      function jj(a, b, c, d, e2, f2) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e2 && dg(b, c, false), Zi2(a, b, f2);
        d = b.stateNode;
        Wi2.current = b;
        var h2 = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h2, f2)) : Xi2(a, b, h2, f2);
        b.memoizedState = d.state;
        e2 && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e2) {
        Ig();
        Jg(e2);
        b.flags |= 256;
        Xi2(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e2 = L2.current, f2 = false, g = 0 !== (b.flags & 128), h2;
        (h2 = g) || (h2 = null !== a && null === a.memoizedState ? false : 0 !== (e2 & 2));
        if (h2) f2 = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e2 |= 1;
        G2(L2, e2 & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e2 = a.memoizedState;
        if (null !== e2 && (h2 = e2.dehydrated, null !== h2)) return rj(a, b, g, d, h2, e2, c);
        if (f2) {
          f2 = d.fallback;
          g = b.mode;
          e2 = a.child;
          h2 = e2.sibling;
          var k3 = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e2 ? (d = b.child, d.childLanes = 0, d.pendingProps = k3, b.deletions = null) : (d = Pg(e2, k3), d.subtreeFlags = e2.subtreeFlags & 14680064);
          null !== h2 ? f2 = Pg(h2, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
          f2.return = b;
          d.return = b;
          d.sibling = f2;
          b.child = d;
          d = f2;
          f2 = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f2.memoizedState = g;
          f2.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f2 = a.child;
        a = f2.sibling;
        d = Pg(f2, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e2, f2, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki2(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f2 = d.fallback;
          e2 = b.mode;
          d = pj({ mode: "visible", children: d.children }, e2, 0, null);
          f2 = Tg(f2, e2, g, null);
          f2.flags |= 2;
          d.return = b;
          f2.return = b;
          d.sibling = f2;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f2;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e2.data) {
          d = e2.nextSibling && e2.nextSibling.dataset;
          if (d) var h2 = d.dgst;
          d = h2;
          f2 = Error(p(419));
          d = Ki2(f2, d, void 0);
          return sj(a, b, g, d);
        }
        h2 = 0 !== (g & a.childLanes);
        if (dh || h2) {
          d = Q2;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e2 = 2;
                break;
              case 16:
                e2 = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e2 = 32;
                break;
              case 536870912:
                e2 = 268435456;
                break;
              default:
                e2 = 0;
            }
            e2 = 0 !== (e2 & (d.suspendedLanes | g)) ? 0 : e2;
            0 !== e2 && e2 !== f2.retryLane && (f2.retryLane = e2, ih(a, e2), gi2(d, a, e2, -1));
          }
          tj();
          d = Ki2(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e2.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e2._reactRetry = b, null;
        a = f2.treeContext;
        yg = Lf(e2.nextSibling);
        xg = b;
        I3 = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e2) {
        var f2 = a.memoizedState;
        null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e2 } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e2);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e2 = d.revealOrder, f2 = d.tail;
        Xi2(a, b, d.children, c);
        d = L2.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G2(L2, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e2) {
          case "forwards":
            c = b.child;
            for (e2 = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e2 = c), c = c.sibling;
            c = e2;
            null === c ? (e2 = b.child, b.child = null) : (e2 = c.sibling, c.sibling = null);
            wj(b, false, e2, c, f2);
            break;
          case "backwards":
            c = null;
            e2 = b.child;
            for (b.child = null; null !== e2; ) {
              a = e2.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e2;
                break;
              }
              a = e2.sibling;
              e2.sibling = c;
              c = e2;
              e2 = a;
            }
            wj(b, true, c, null, f2);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi2(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e2 = b.memoizedProps.value;
            G2(Wg, d._currentValue);
            d._currentValue = e2;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G2(L2, L2.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G2(L2, L2.current & 1);
              a = Zi2(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G2(L2, L2.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e2 = b.memoizedState;
            null !== e2 && (e2.rendering = null, e2.tail = null, e2.lastEffect = null);
            G2(L2, L2.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi2(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e2 = a.memoizedProps;
        if (e2 !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f2 = null;
          switch (c) {
            case "input":
              e2 = Ya2(a, e2);
              d = Ya2(a, d);
              f2 = [];
              break;
            case "select":
              e2 = A2({}, e2, { value: void 0 });
              d = A2({}, d, { value: void 0 });
              f2 = [];
              break;
            case "textarea":
              e2 = gb(a, e2);
              d = gb(a, d);
              f2 = [];
              break;
            default:
              "function" !== typeof e2.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l2 in e2) if (!d.hasOwnProperty(l2) && e2.hasOwnProperty(l2) && null != e2[l2]) if ("style" === l2) {
            var h2 = e2[l2];
            for (g in h2) h2.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea2.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
          for (l2 in d) {
            var k3 = d[l2];
            h2 = null != e2 ? e2[l2] : void 0;
            if (d.hasOwnProperty(l2) && k3 !== h2 && (null != k3 || null != h2)) if ("style" === l2) if (h2) {
              for (g in h2) !h2.hasOwnProperty(g) || k3 && k3.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k3) k3.hasOwnProperty(g) && h2[g] !== k3[g] && (c || (c = {}), c[g] = k3[g]);
            } else c || (f2 || (f2 = []), f2.push(
              l2,
              c
            )), c = k3;
            else "dangerouslySetInnerHTML" === l2 ? (k3 = k3 ? k3.__html : void 0, h2 = h2 ? h2.__html : void 0, null != k3 && h2 !== k3 && (f2 = f2 || []).push(l2, k3)) : "children" === l2 ? "string" !== typeof k3 && "number" !== typeof k3 || (f2 = f2 || []).push(l2, "" + k3) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea2.hasOwnProperty(l2) ? (null != k3 && "onScroll" === l2 && D2("scroll", a), f2 || h2 === k3 || (f2 = [])) : (f2 = f2 || []).push(l2, k3));
          }
          c && (f2 = f2 || []).push("style", c);
          var l2 = f2;
          if (b.updateQueue = l2) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I3) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags & 14680064, d |= e2.flags & 14680064, e2.return = a, e2 = e2.sibling;
        else for (e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags, d |= e2.flags, e2.return = a, e2 = e2.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E3(Wf);
            E3(H2);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e2 = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e2), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f2 = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f2;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za(d, f2);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f2.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f2), D2("invalid", d);
                }
                ub(c, f2);
                e2 = null;
                for (var g in f2) if (f2.hasOwnProperty(g)) {
                  var h2 = f2[g];
                  "children" === g ? "string" === typeof h2 ? d.textContent !== h2 && (true !== f2.suppressHydrationWarning && Af(d.textContent, h2, a), e2 = ["children", h2]) : "number" === typeof h2 && d.textContent !== "" + h2 && (true !== f2.suppressHydrationWarning && Af(
                    d.textContent,
                    h2,
                    a
                  ), e2 = ["children", "" + h2]) : ea2.hasOwnProperty(g) && null != h2 && "onScroll" === g && D2("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va2(d);
                    db(d, f2, true);
                    break;
                  case "textarea":
                    Va2(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f2.onClick && (d.onclick = Bf);
                }
                d = e2;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e2.nodeType ? e2 : e2.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a);
                      D2("close", a);
                      e2 = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a);
                      e2 = d;
                      break;
                    case "video":
                    case "audio":
                      for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], a);
                      e2 = d;
                      break;
                    case "source":
                      D2("error", a);
                      e2 = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a
                      );
                      D2("load", a);
                      e2 = d;
                      break;
                    case "details":
                      D2("toggle", a);
                      e2 = d;
                      break;
                    case "input":
                      Za(a, d);
                      e2 = Ya2(a, d);
                      D2("invalid", a);
                      break;
                    case "option":
                      e2 = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e2 = A2({}, d, { value: void 0 });
                      D2("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e2 = gb(a, d);
                      D2("invalid", a);
                      break;
                    default:
                      e2 = d;
                  }
                  ub(c, e2);
                  h2 = e2;
                  for (f2 in h2) if (h2.hasOwnProperty(f2)) {
                    var k3 = h2[f2];
                    "style" === f2 ? sb(a, k3) : "dangerouslySetInnerHTML" === f2 ? (k3 = k3 ? k3.__html : void 0, null != k3 && nb(a, k3)) : "children" === f2 ? "string" === typeof k3 ? ("textarea" !== c || "" !== k3) && ob(a, k3) : "number" === typeof k3 && ob(a, "" + k3) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea2.hasOwnProperty(f2) ? null != k3 && "onScroll" === f2 && D2("scroll", a) : null != k3 && ta2(a, f2, k3, g));
                  }
                  switch (c) {
                    case "input":
                      Va2(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va2(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa2(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f2 = d.value;
                      null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e2.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f2 = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f2 && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E3(L2);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I3 && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
              else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f2) throw Error(p(318));
                  f2 = b.memoizedState;
                  f2 = null !== f2 ? f2.dehydrated : null;
                  if (!f2) throw Error(p(317));
                  f2[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f2 = false;
              } else null !== zg && (Fj(zg), zg = null), f2 = true;
              if (!f2) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L2.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E3(L2);
            f2 = b.memoizedState;
            if (null === f2) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f2.rendering;
            if (null === g) if (d) Dj(f2, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f2, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G2(L2, L2.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f2.tail && B2() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I3) return S(b), null;
              } else 2 * B2() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
              f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
            }
            if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B2(), b.sibling = null, c = L2.current, G2(L2, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E3(Wf), E3(H2), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E3(L2);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E3(L2), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U3 = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V2 = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W3(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W3(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me3();
        if (Ne3(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e2 = d.anchorOffset, f2 = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f2.nodeType;
              } catch (F2) {
                c = null;
                break a;
              }
              var g = 0, h2 = -1, k3 = -1, l2 = 0, m = 0, q2 = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q2 !== c || 0 !== e2 && 3 !== q2.nodeType || (h2 = g + e2);
                  q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k3 = g + d);
                  3 === q2.nodeType && (g += q2.nodeValue.length);
                  if (null === (y = q2.firstChild)) break;
                  r = q2;
                  q2 = y;
                }
                for (; ; ) {
                  if (q2 === a) break b;
                  r === c && ++l2 === e2 && (h2 = g);
                  r === f2 && ++m === d && (k3 = g);
                  if (null !== (y = q2.nextSibling)) break;
                  q2 = r;
                  r = q2.parentNode;
                }
                q2 = y;
              }
              c = -1 === h2 || -1 === k3 ? null : { start: h2, end: k3 };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V2 = b; null !== V2; ) if (b = V2, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V2 = a;
        else for (; null !== V2; ) {
          b = V2;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J2 = n.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci2(b.type, t), J2);
                  x2.__reactInternalSnapshotBeforeUpdate = w2;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F2) {
            W3(b, b.return, F2);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V2 = a;
            break;
          }
          V2 = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e2 = d = d.next;
          do {
            if ((e2.tag & a) === a) {
              var f2 = e2.destroy;
              e2.destroy = void 0;
              void 0 !== f2 && Mj(b, c, f2);
            }
            e2 = e2.next;
          } while (e2 !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X3 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc2 && "function" === typeof lc2.onCommitFiberUnmount) try {
          lc2.onCommitFiberUnmount(kc2, c);
        } catch (h2) {
        }
        switch (c.tag) {
          case 5:
            U3 || Lj(c, b);
          case 6:
            var d = X3, e2 = Xj;
            X3 = null;
            Yj(a, b, c);
            X3 = d;
            Xj = e2;
            null !== X3 && (Xj ? (a = X3, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X3.removeChild(c.stateNode));
            break;
          case 18:
            null !== X3 && (Xj ? (a = X3, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X3, c.stateNode));
            break;
          case 4:
            d = X3;
            e2 = Xj;
            X3 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X3 = d;
            Xj = e2;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U3 && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e2 = d = d.next;
              do {
                var f2 = e2, g = f2.destroy;
                f2 = f2.tag;
                void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
                e2 = e2.next;
              } while (e2 !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U3 && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h2) {
              W3(c, b, h2);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U3 = (d = U3) || null !== c.memoizedState, Yj(a, b, c), U3 = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e2 = c[d];
          try {
            var f2 = a, g = b, h2 = g;
            a: for (; null !== h2; ) {
              switch (h2.tag) {
                case 5:
                  X3 = h2.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X3 = h2.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X3 = h2.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h2 = h2.return;
            }
            if (null === X3) throw Error(p(160));
            Zj(f2, g, e2);
            X3 = null;
            Xj = false;
            var k3 = e2.alternate;
            null !== k3 && (k3.return = null);
            e2.return = null;
          } catch (l2) {
            W3(e2, b, l2);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W3(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e2 = a.stateNode;
              try {
                ob(e2, "");
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            if (d & 4 && (e2 = a.stateNode, null != e2)) {
              var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h2 = a.type, k3 = a.updateQueue;
              a.updateQueue = null;
              if (null !== k3) try {
                "input" === h2 && "radio" === f2.type && null != f2.name && ab(e2, f2);
                vb(h2, g);
                var l2 = vb(h2, f2);
                for (g = 0; g < k3.length; g += 2) {
                  var m = k3[g], q2 = k3[g + 1];
                  "style" === m ? sb(e2, q2) : "dangerouslySetInnerHTML" === m ? nb(e2, q2) : "children" === m ? ob(e2, q2) : ta2(e2, m, q2, l2);
                }
                switch (h2) {
                  case "input":
                    bb(e2, f2);
                    break;
                  case "textarea":
                    ib(e2, f2);
                    break;
                  case "select":
                    var r = e2._wrapperState.wasMultiple;
                    e2._wrapperState.wasMultiple = !!f2.multiple;
                    var y = f2.value;
                    null != y ? fb(e2, !!f2.multiple, y, false) : r !== !!f2.multiple && (null != f2.defaultValue ? fb(
                      e2,
                      !!f2.multiple,
                      f2.defaultValue,
                      true
                    ) : fb(e2, !!f2.multiple, f2.multiple ? [] : "", false));
                }
                e2[Pf] = f2;
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e2 = a.stateNode;
              f2 = a.memoizedProps;
              try {
                e2.nodeValue = f2;
              } catch (t) {
                W3(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W3(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e2 = a.child;
            e2.flags & 8192 && (f2 = null !== e2.memoizedState, e2.stateNode.isHidden = f2, !f2 || null !== e2.alternate && null !== e2.alternate.memoizedState || (fk = B2()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U3 = (l2 = U3) || m, ck(b, a), U3 = l2) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l2 = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l2) && !m && 0 !== (a.mode & 1)) for (V2 = a, m = a.child; null !== m; ) {
                for (q2 = V2 = m; null !== V2; ) {
                  r = V2;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W3(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q2);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V2 = y) : gk(q2);
                }
                m = m.sibling;
              }
              a: for (m = null, q2 = a; ; ) {
                if (5 === q2.tag) {
                  if (null === m) {
                    m = q2;
                    try {
                      e2 = q2.stateNode, l2 ? (f2 = e2.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h2 = q2.stateNode, k3 = q2.memoizedProps.style, g = void 0 !== k3 && null !== k3 && k3.hasOwnProperty("display") ? k3.display : null, h2.style.display = rb("display", g));
                    } catch (t) {
                      W3(a, a.return, t);
                    }
                  }
                } else if (6 === q2.tag) {
                  if (null === m) try {
                    q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
                  } catch (t) {
                    W3(a, a.return, t);
                  }
                } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
                  q2.child.return = q2;
                  q2 = q2.child;
                  continue;
                }
                if (q2 === a) break a;
                for (; null === q2.sibling; ) {
                  if (null === q2.return || q2.return === a) break a;
                  m === q2 && (m = null);
                  q2 = q2.return;
                }
                m === q2 && (m = null);
                q2.sibling.return = q2.return;
                q2 = q2.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e2 = d.stateNode;
                d.flags & 32 && (ob(e2, ""), d.flags &= -33);
                var f2 = Uj(a);
                Wj(a, f2, e2);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h2 = Uj(a);
                Vj(a, h2, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k3) {
            W3(a, a.return, k3);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V2 = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V2; ) {
          var e2 = V2, f2 = e2.child;
          if (22 === e2.tag && d) {
            var g = null !== e2.memoizedState || Jj;
            if (!g) {
              var h2 = e2.alternate, k3 = null !== h2 && null !== h2.memoizedState || U3;
              h2 = Jj;
              var l2 = U3;
              Jj = g;
              if ((U3 = k3) && !l2) for (V2 = e2; null !== V2; ) g = V2, k3 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e2) : null !== k3 ? (k3.return = g, V2 = k3) : jk(e2);
              for (; null !== f2; ) V2 = f2, ik(f2, b, c), f2 = f2.sibling;
              V2 = e2;
              Jj = h2;
              U3 = l2;
            }
            kk(a, b, c);
          } else 0 !== (e2.subtreeFlags & 8772) && null !== f2 ? (f2.return = e2, V2 = f2) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V2; ) {
          var b = V2;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U3 || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U3) if (null === c) d.componentDidMount();
                  else {
                    var e2 = b.elementType === b.type ? c.memoizedProps : Ci2(b.type, c.memoizedProps);
                    d.componentDidUpdate(e2, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f2 = b.updateQueue;
                  null !== f2 && sh(b, f2, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h2 = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h2;
                    var k3 = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k3.autoFocus && c.focus();
                        break;
                      case "img":
                        k3.src && (c.src = k3.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l2 = b.alternate;
                    if (null !== l2) {
                      var m = l2.memoizedState;
                      if (null !== m) {
                        var q2 = m.dehydrated;
                        null !== q2 && bd(q2);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U3 || b.flags & 512 && Rj(b);
            } catch (r) {
              W3(b, b.return, r);
            }
          }
          if (b === a) {
            V2 = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V2 = c;
            break;
          }
          V2 = b.return;
        }
      }
      function gk(a) {
        for (; null !== V2; ) {
          var b = V2;
          if (b === a) {
            V2 = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V2 = c;
            break;
          }
          V2 = b.return;
        }
      }
      function jk(a) {
        for (; null !== V2; ) {
          var b = V2;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k3) {
                  W3(b, c, k3);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e2 = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k3) {
                    W3(b, e2, k3);
                  }
                }
                var f2 = b.return;
                try {
                  Rj(b);
                } catch (k3) {
                  W3(b, f2, k3);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k3) {
                  W3(b, g, k3);
                }
            }
          } catch (k3) {
            W3(b, b.return, k3);
          }
          if (b === a) {
            V2 = null;
            break;
          }
          var h2 = b.sibling;
          if (null !== h2) {
            h2.return = b.return;
            V2 = h2;
            break;
          }
          V2 = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua2.ReactCurrentDispatcher;
      var nk = ua2.ReactCurrentOwner;
      var ok = ua2.ReactCurrentBatchConfig;
      var K2 = 0;
      var Q2 = null;
      var Y = null;
      var Z2 = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi2 = false;
      var Pi2 = null;
      var Ri2 = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R3() {
        return 0 !== (K2 & 6) ? B2() : -1 !== Ak ? Ak : Ak = B2();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K2 & 2) && 0 !== Z2) return Z2 & -Z2;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc2()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi2(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac2(a, c, d);
        if (0 === (K2 & 2) || a !== Q2) a === Q2 && (0 === (K2 & 2) && (qk |= c), 4 === T && Ck(a, Z2)), Dk(a, d), 1 === c && 0 === K2 && 0 === (b.mode & 1) && (Gj = B2() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc2(a, b);
        var d = uc2(a, a === Q2 ? Z2 : 0);
        if (0 === d) null !== c && bc2(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc2(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K2 & 6) && jg();
          }), c = null;
          else {
            switch (Dc2(d)) {
              case 1:
                c = fc2;
                break;
              case 4:
                c = gc2;
                break;
              case 16:
                c = hc2;
                break;
              case 536870912:
                c = jc2;
                break;
              default:
                c = hc2;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K2 & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc2(a, a === Q2 ? Z2 : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e2 = K2;
          K2 |= 2;
          var f2 = Jk();
          if (Q2 !== a || Z2 !== b) uk = null, Gj = B2() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h2) {
              Mk(a, h2);
            }
          while (1);
          $g();
          mk.current = f2;
          K2 = e2;
          null !== Y ? b = 0 : (Q2 = null, Z2 = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e2 = xc2(a), 0 !== e2 && (d = e2, b = Nk(a, e2)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B2()), c;
          if (6 === b) Ck(a, d);
          else {
            e2 = a.current.alternate;
            if (0 === (d & 30) && !Ok(e2) && (b = Ik(a, d), 2 === b && (f2 = xc2(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B2()), c;
            a.finishedWork = e2;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B2(), 10 < b)) {
                  if (0 !== uc2(a, 0)) break;
                  e2 = a.suspendedLanes;
                  if ((e2 & d) !== d) {
                    R3();
                    a.pingedLanes |= a.suspendedLanes & e2;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e2 = -1; 0 < d; ) {
                  var g = 31 - oc2(d);
                  f2 = 1 << g;
                  g = b[g];
                  g > e2 && (e2 = g);
                  d &= ~f2;
                }
                d = e2;
                d = B2() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B2());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e2 = c[d], f2 = e2.getSnapshot;
              e2 = e2.value;
              try {
                if (!He3(f2(), e2)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc2(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K2 & 6)) throw Error(p(327));
        Hk();
        var b = uc2(a, 0);
        if (0 === (b & 1)) return Dk(a, B2()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc2(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B2()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B2());
        return null;
      }
      function Qk(a, b) {
        var c = K2;
        K2 |= 1;
        try {
          return a(b);
        } finally {
          K2 = c, 0 === K2 && (Gj = B2() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K2 & 6) && Hk();
        var b = K2;
        K2 |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K2 = b, 0 === (K2 & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E3(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E3(Wf);
              E3(H2);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E3(L2);
              break;
            case 19:
              E3(L2);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q2 = a;
        Y = a = Pg(a.current, null);
        Z2 = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e2 = d.next, f2 = c.pending;
            if (null !== f2) {
              var g = f2.next;
              f2.next = e2;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M2.memoizedState; null !== d; ) {
                var e2 = d.queue;
                null !== e2 && (e2.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O2 = N3 = M2 = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f2 = a, g = c.return, h2 = c, k3 = b;
              b = Z2;
              h2.flags |= 32768;
              if (null !== k3 && "object" === typeof k3 && "function" === typeof k3.then) {
                var l2 = k3, m = h2, q2 = m.tag;
                if (0 === (m.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui2(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi2(y, g, h2, f2, b);
                  y.mode & 1 && Si2(f2, l2, b);
                  b = y;
                  k3 = l2;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k3);
                    b.updateQueue = t;
                  } else n.add(k3);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si2(f2, l2, b);
                    tj();
                    break a;
                  }
                  k3 = Error(p(426));
                }
              } else if (I3 && h2.mode & 1) {
                var J2 = Ui2(g);
                if (null !== J2) {
                  0 === (J2.flags & 65536) && (J2.flags |= 256);
                  Vi2(J2, g, h2, f2, b);
                  Jg(Ji2(k3, h2));
                  break a;
                }
              }
              f2 = k3 = Ji2(k3, h2);
              4 !== T && (T = 2);
              null === sk ? sk = [f2] : sk.push(f2);
              f2 = g;
              do {
                switch (f2.tag) {
                  case 3:
                    f2.flags |= 65536;
                    b &= -b;
                    f2.lanes |= b;
                    var x2 = Ni(f2, k3, b);
                    ph(f2, x2);
                    break a;
                  case 1:
                    h2 = k3;
                    var w2 = f2.type, u = f2.stateNode;
                    if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri2 || !Ri2.has(u)))) {
                      f2.flags |= 65536;
                      b &= -b;
                      f2.lanes |= b;
                      var F2 = Qi2(f2, h2, b);
                      ph(f2, F2);
                      break a;
                    }
                }
                f2 = f2.return;
              } while (null !== f2);
            }
            Sk(c);
          } catch (na2) {
            b = na2;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q2 || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q2, Z2);
      }
      function Ik(a, b) {
        var c = K2;
        K2 |= 2;
        var d = Jk();
        if (Q2 !== a || Z2 !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e2) {
            Mk(a, e2);
          }
        while (1);
        $g();
        K2 = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q2 = null;
        Z2 = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc2(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e2 = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e2, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K2 & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e2 = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f2 = c.lanes | c.childLanes;
        Bc(a, f2);
        a === Q2 && (Y = Q2 = null, Z2 = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc2, function() {
          Hk();
          return null;
        }));
        f2 = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f2) {
          f2 = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h2 = K2;
          K2 |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe3(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e2);
          dc2();
          K2 = h2;
          C = g;
          ok.transition = f2;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e2);
        f2 = a.pendingLanes;
        0 === f2 && (Ri2 = null);
        mc2(c.stateNode, d);
        Dk(a, B2());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e2 = b[c], d(e2.value, { componentStack: e2.stack, digest: e2.digest });
        if (Oi2) throw Oi2 = false, a = Pi2, Pi2 = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f2 = a.pendingLanes;
        0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc2(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K2 & 6)) throw Error(p(331));
              var e2 = K2;
              K2 |= 4;
              for (V2 = a.current; null !== V2; ) {
                var f2 = V2, g = f2.child;
                if (0 !== (V2.flags & 16)) {
                  var h2 = f2.deletions;
                  if (null !== h2) {
                    for (var k3 = 0; k3 < h2.length; k3++) {
                      var l2 = h2[k3];
                      for (V2 = l2; null !== V2; ) {
                        var m = V2;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f2);
                        }
                        var q2 = m.child;
                        if (null !== q2) q2.return = m, V2 = q2;
                        else for (; null !== V2; ) {
                          m = V2;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l2) {
                            V2 = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V2 = r;
                            break;
                          }
                          V2 = y;
                        }
                      }
                    }
                    var n = f2.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J2 = t.sibling;
                          t.sibling = null;
                          t = J2;
                        } while (null !== t);
                      }
                    }
                    V2 = f2;
                  }
                }
                if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V2 = g;
                else b: for (; null !== V2; ) {
                  f2 = V2;
                  if (0 !== (f2.flags & 2048)) switch (f2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f2, f2.return);
                  }
                  var x2 = f2.sibling;
                  if (null !== x2) {
                    x2.return = f2.return;
                    V2 = x2;
                    break b;
                  }
                  V2 = f2.return;
                }
              }
              var w2 = a.current;
              for (V2 = w2; null !== V2; ) {
                g = V2;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V2 = u;
                else b: for (g = w2; null !== V2; ) {
                  h2 = V2;
                  if (0 !== (h2.flags & 2048)) try {
                    switch (h2.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h2);
                    }
                  } catch (na2) {
                    W3(h2, h2.return, na2);
                  }
                  if (h2 === g) {
                    V2 = null;
                    break b;
                  }
                  var F2 = h2.sibling;
                  if (null !== F2) {
                    F2.return = h2.return;
                    V2 = F2;
                    break b;
                  }
                  V2 = h2.return;
                }
              }
              K2 = e2;
              jg();
              if (lc2 && "function" === typeof lc2.onPostCommitFiberRoot) try {
                lc2.onPostCommitFiberRoot(kc2, a);
              } catch (na2) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji2(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R3();
        null !== a && (Ac2(a, 1, b), Dk(a, b));
      }
      function W3(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri2 || !Ri2.has(d))) {
              a = Ji2(c, a);
              a = Qi2(b, a, 1);
              b = nh(b, a, 1);
              a = R3();
              null !== b && (Ac2(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti2(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R3();
        a.pingedLanes |= a.suspendedLanes & c;
        Q2 === a && (Z2 & c) === c && (4 === T || 3 === T && (Z2 & 130023424) === Z2 && 500 > B2() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc2, sc2 <<= 1, 0 === (sc2 & 130023424) && (sc2 = 4194304)));
        var c = R3();
        a = ih(a, b);
        null !== a && (Ac2(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e2 = a.memoizedState;
            null !== e2 && (c = e2.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I3 && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e2 = Yf(b, H2.current);
            ch(b, c);
            e2 = Nh(null, b, d, a, e2, c);
            var f2 = Sh();
            b.flags |= 1;
            "object" === typeof e2 && null !== e2 && "function" === typeof e2.render && void 0 === e2.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e2.state && void 0 !== e2.state ? e2.state : null, kh(b), e2.updater = Ei2, b.stateNode = e2, e2._reactInternals = b, Ii2(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I3 && f2 && vg(b), Xi2(null, b, e2, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e2 = d._init;
              d = e2(d._payload);
              b.type = d;
              e2 = b.tag = Zk(d);
              a = Ci2(d, a);
              switch (e2) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi2(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i2(null, b, d, Ci2(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), cj(a, b, d, e2, c);
          case 1:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), hj(a, b, d, e2, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f2 = b.memoizedState;
              e2 = f2.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
                e2 = Ji2(Error(p(423)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else if (d !== e2) {
                e2 = Ji2(Error(p(424)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I3 = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e2) {
                  b = Zi2(a, b, c);
                  break a;
                }
                Xi2(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e2 = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e2.children, Ef(d, e2) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi2(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi2(a, b, d, c), b.child;
          case 11:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), Yi2(a, b, d, e2, c);
          case 7:
            return Xi2(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi2(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi2(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e2 = b.pendingProps;
              f2 = b.memoizedProps;
              g = e2.value;
              G2(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f2) if (He3(f2.value, g)) {
                if (f2.children === e2.children && !Wf.current) {
                  b = Zi2(a, b, c);
                  break a;
                }
              } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
                var h2 = f2.dependencies;
                if (null !== h2) {
                  g = f2.child;
                  for (var k3 = h2.firstContext; null !== k3; ) {
                    if (k3.context === d) {
                      if (1 === f2.tag) {
                        k3 = mh(-1, c & -c);
                        k3.tag = 2;
                        var l2 = f2.updateQueue;
                        if (null !== l2) {
                          l2 = l2.shared;
                          var m = l2.pending;
                          null === m ? k3.next = k3 : (k3.next = m.next, m.next = k3);
                          l2.pending = k3;
                        }
                      }
                      f2.lanes |= c;
                      k3 = f2.alternate;
                      null !== k3 && (k3.lanes |= c);
                      bh(
                        f2.return,
                        c,
                        b
                      );
                      h2.lanes |= c;
                      break;
                    }
                    k3 = k3.next;
                  }
                } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
                else if (18 === f2.tag) {
                  g = f2.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h2 = g.alternate;
                  null !== h2 && (h2.lanes |= c);
                  bh(g, c, b);
                  g = f2.sibling;
                } else g = f2.child;
                if (null !== g) g.return = f2;
                else for (g = f2; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f2 = g.sibling;
                  if (null !== f2) {
                    f2.return = g.return;
                    g = f2;
                    break;
                  }
                  g = g.return;
                }
                f2 = g;
              }
              Xi2(a, b, e2.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e2 = b.type, d = b.pendingProps.children, ch(b, c), e2 = eh(e2), d = d(e2), b.flags |= 1, Xi2(a, b, d, c), b.child;
          case 14:
            return d = b.type, e2 = Ci2(d, b.pendingProps), e2 = Ci2(d.type, e2), $i2(a, b, d, e2, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci2(d, e2), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi2(b, d, e2), Ii2(b, d, e2, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da2) return 11;
          if (a === Ga2) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e2, f2) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya2:
            return Tg(c.children, e2, f2, b);
          case za2:
            g = 8;
            e2 |= 8;
            break;
          case Aa2:
            return a = Bg(12, c, b, e2 | 2), a.elementType = Aa2, a.lanes = f2, a;
          case Ea2:
            return a = Bg(13, c, b, e2), a.elementType = Ea2, a.lanes = f2, a;
          case Fa2:
            return a = Bg(19, c, b, e2), a.elementType = Fa2, a.lanes = f2, a;
          case Ia2:
            return pj(c, e2, f2, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba2:
                g = 10;
                break a;
              case Ca2:
                g = 9;
                break a;
              case Da2:
                g = 11;
                break a;
              case Ga2:
                g = 14;
                break a;
              case Ha2:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e2);
        b.elementType = a;
        b.type = d;
        b.lanes = f2;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia2;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al2(a, b, c, d, e2) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e2;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e2, f2, g, h2, k3) {
        a = new al2(a, b, c, h2, k3);
        1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
        f2 = Bg(3, null, null, b);
        a.current = f2;
        f2.stateNode = a;
        f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f2);
        return a;
      }
      function cl2(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa2, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl2(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el2(a, b, c, d, e2, f2, g, h2, k3) {
        a = bl(c, d, true, a, e2, f2, g, h2, k3);
        a.context = dl2(null);
        c = a.current;
        d = R3();
        e2 = yi(c);
        f2 = mh(d, e2);
        f2.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f2, e2);
        a.current.lanes = e2;
        Ac2(a, e2, d);
        Dk(a, d);
        return a;
      }
      function fl2(a, b, c, d) {
        var e2 = b.current, f2 = R3(), g = yi(e2);
        c = dl2(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f2, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e2, b, g);
        null !== a && (gi2(a, e2, g, f2), oh(a, e2, g));
        return g;
      }
      function gl2(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl2(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il2(a, b) {
        hl2(a, b);
        (a = a.alternate) && hl2(a, b);
      }
      function jl2() {
        return null;
      }
      var kl2 = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.render = ll2.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl2(a, b, null, null);
      };
      ml2.prototype.unmount = ll2.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl2(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc2();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc2.length && 0 !== b && b < Qc2[c].priority; c++) ;
          Qc2.splice(c, 0, a);
          0 === c && Vc2(a);
        }
      };
      function nl2(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol2(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl2() {
      }
      function ql2(a, b, c, d, e2) {
        if (e2) {
          if ("function" === typeof d) {
            var f2 = d;
            d = function() {
              var a2 = gl2(g);
              f2.call(a2);
            };
          }
          var g = el2(b, d, a, 0, null, false, false, "", pl2);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e2 = a.lastChild; ) a.removeChild(e2);
        if ("function" === typeof d) {
          var h2 = d;
          d = function() {
            var a2 = gl2(k3);
            h2.call(a2);
          };
        }
        var k3 = bl(a, 0, false, null, null, false, false, "", pl2);
        a._reactRootContainer = k3;
        a[uf] = k3.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl2(b, k3, c, d);
        });
        return k3;
      }
      function rl2(a, b, c, d, e2) {
        var f2 = c._reactRootContainer;
        if (f2) {
          var g = f2;
          if ("function" === typeof e2) {
            var h2 = e2;
            e2 = function() {
              var a2 = gl2(g);
              h2.call(a2);
            };
          }
          fl2(b, g, a, e2);
        } else g = ql2(c, b, a, e2, d);
        return gl2(g);
      }
      Ec2 = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc2(b.pendingLanes);
              0 !== c && (Cc2(b, c | 1), Dk(b, B2()), 0 === (K2 & 6) && (Gj = B2() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R3();
                gi2(b2, a, 1, c2);
              }
            }), il2(a, 1);
        }
      };
      Fc2 = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R3();
            gi2(b, a, 134217728, c);
          }
          il2(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R3();
            gi2(c, a, b, d);
          }
          il2(a, b);
        }
      };
      Hc2 = function() {
        return C;
      };
      Ic2 = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e2 = Db(d);
                  if (!e2) throw Error(p(90));
                  Wa2(d);
                  bb(d, e2);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl2 = { usingClientEntryPoint: false, Events: [Cb, ue3, Db, Eb, Fb, Qk] };
      var tl2 = { findFiberByHostInstance: Wc2, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul2 = { bundleType: tl2.bundleType, version: tl2.version, rendererPackageName: tl2.rendererPackageName, rendererConfig: tl2.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua2.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl2.findFiberByHostInstance || jl2, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl2 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl2.isDisabled && vl2.supportsFiber) try {
          kc2 = vl2.inject(ul2), lc2 = vl2;
        } catch (a) {
        }
      }
      var vl2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl2;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl2(b)) throw Error(p(200));
        return cl2(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl2(a)) throw Error(p(299));
        var c = false, d = "", e2 = kl2;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e2 = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e2);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll2(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol2(b)) throw Error(p(200));
        return rl2(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl2(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e2 = false, f2 = "", g = kl2;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e2 = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el2(b, null, a, 1, null != c ? c : null, e2, false, f2, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e2 = c._getVersion, e2 = e2(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e2] : b.mutableSourceEagerHydrationData.push(
          c,
          e2
        );
        return new ml2(b);
      };
      exports.render = function(a, b, c) {
        if (!ol2(b)) throw Error(p(200));
        return rl2(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol2(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl2(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol2(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl2(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../opt/files/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../opt/files/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../opt/files/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h2, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h2, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f2 = require_react();
      var k3 = /* @__PURE__ */ Symbol.for("react.element");
      var l2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q2(c, a, g) {
        var b, d = {}, e2 = null, h2 = null;
        void 0 !== g && (e2 = "" + g);
        void 0 !== a.key && (e2 = "" + a.key);
        void 0 !== a.ref && (h2 = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k3, type: c, key: e2, ref: h2, props: d, _owner: n.current };
      }
      exports.Fragment = l2;
      exports.jsx = q2;
      exports.jsxs = q2;
    }
  });

  // ../../opt/files/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../opt/files/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // ../../opt/files/kit/index.tsx
  var import_react29 = __toESM(require_react());

  // ../../opt/files/kit/components.mjs
  var x = __toESM(require_react(), 1);
  var nt = __toESM(require_react(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var import_react2 = __toESM(require_react(), 1);
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  function te(e2) {
    var t, r, o = "";
    if (typeof e2 == "string" || typeof e2 == "number") o += e2;
    else if (typeof e2 == "object") if (Array.isArray(e2)) {
      var s = e2.length;
      for (t = 0; t < s; t++) e2[t] && (r = te(e2[t])) && (o && (o += " "), o += r);
    } else for (r in e2) e2[r] && (o && (o += " "), o += r);
    return o;
  }
  function O() {
    for (var e2, t, r = 0, o = "", s = arguments.length; r < s; r++) (e2 = arguments[r]) && (t = te(e2)) && (o && (o += " "), o += t);
    return o;
  }
  var Re = (e2) => {
    let t = Ae(e2), { conflictingClassGroups: r, conflictingClassGroupModifiers: o } = e2;
    return { getClassGroupId: (a) => {
      let i = a.split("-");
      return i[0] === "" && i.length !== 1 && i.shift(), ie(i, t) || ze(a);
    }, getConflictingClassGroupIds: (a, i) => {
      let d = r[a] || [];
      return i && o[a] ? [...d, ...o[a]] : d;
    } };
  };
  var ie = (e2, t) => {
    if (e2.length === 0) return t.classGroupId;
    let r = e2[0], o = t.nextPart.get(r), s = o ? ie(e2.slice(1), o) : void 0;
    if (s) return s;
    if (t.validators.length === 0) return;
    let n = e2.join("-");
    return t.validators.find(({ validator: a }) => a(n))?.classGroupId;
  };
  var re = /^\[(.+)\]$/;
  var ze = (e2) => {
    if (re.test(e2)) {
      let t = re.exec(e2)[1], r = t?.substring(0, t.indexOf(":"));
      if (r) return "arbitrary.." + r;
    }
  };
  var Ae = (e2) => {
    let { theme: t, prefix: r } = e2, o = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
    return Me(Object.entries(e2.classGroups), r).forEach(([n, a]) => {
      X(a, o, n, t);
    }), o;
  };
  var X = (e2, t, r, o) => {
    e2.forEach((s) => {
      if (typeof s == "string") {
        let n = s === "" ? t : oe(t, s);
        n.classGroupId = r;
        return;
      }
      if (typeof s == "function") {
        if (Pe(s)) {
          X(s(o), t, r, o);
          return;
        }
        t.validators.push({ validator: s, classGroupId: r });
        return;
      }
      Object.entries(s).forEach(([n, a]) => {
        X(a, oe(t, n), r, o);
      });
    });
  };
  var oe = (e2, t) => {
    let r = e2;
    return t.split("-").forEach((o) => {
      r.nextPart.has(o) || r.nextPart.set(o, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), r = r.nextPart.get(o);
    }), r;
  };
  var Pe = (e2) => e2.isThemeGetter;
  var Me = (e2, t) => t ? e2.map(([r, o]) => {
    let s = o.map((n) => typeof n == "string" ? t + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([a, i]) => [t + a, i])) : n);
    return [r, s];
  }) : e2;
  var Te = (e2) => {
    if (e2 < 1) return { get: () => {
    }, set: () => {
    } };
    let t = 0, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (n, a) => {
      r.set(n, a), t++, t > e2 && (t = 0, o = r, r = /* @__PURE__ */ new Map());
    };
    return { get(n) {
      let a = r.get(n);
      if (a !== void 0) return a;
      if ((a = o.get(n)) !== void 0) return s(n, a), a;
    }, set(n, a) {
      r.has(n) ? r.set(n, a) : s(n, a);
    } };
  };
  var _e = (e2) => {
    let { separator: t, experimentalParseClassName: r } = e2, o = t.length === 1, s = t[0], n = t.length, a = (i) => {
      let d = [], c = 0, u = 0, m;
      for (let p = 0; p < i.length; p++) {
        let y = i[p];
        if (c === 0) {
          if (y === s && (o || i.slice(p, p + n) === t)) {
            d.push(i.slice(u, p)), u = p + n;
            continue;
          }
          if (y === "/") {
            m = p;
            continue;
          }
        }
        y === "[" ? c++ : y === "]" && c--;
      }
      let h2 = d.length === 0 ? i : i.substring(u), S = h2.startsWith("!"), v = S ? h2.substring(1) : h2, g = m && m > u ? m - u : void 0;
      return { modifiers: d, hasImportantModifier: S, baseClassName: v, maybePostfixModifierPosition: g };
    };
    return r ? (i) => r({ className: i, parseClassName: a }) : a;
  };
  var Ne = (e2) => {
    if (e2.length <= 1) return e2;
    let t = [], r = [];
    return e2.forEach((o) => {
      o[0] === "[" ? (t.push(...r.sort(), o), r = []) : r.push(o);
    }), t.push(...r.sort()), t;
  };
  var Be = (e2) => ({ cache: Te(e2.cacheSize), parseClassName: _e(e2), ...Re(e2) });
  var Ie = /\s+/;
  var Ee = (e2, t) => {
    let { parseClassName: r, getClassGroupId: o, getConflictingClassGroupIds: s } = t, n = [], a = e2.trim().split(Ie), i = "";
    for (let d = a.length - 1; d >= 0; d -= 1) {
      let c = a[d], { modifiers: u, hasImportantModifier: m, baseClassName: h2, maybePostfixModifierPosition: S } = r(c), v = !!S, g = o(v ? h2.substring(0, S) : h2);
      if (!g) {
        if (!v) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        if (g = o(h2), !g) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        v = false;
      }
      let p = Ne(u).join(":"), y = m ? p + "!" : p, w2 = y + g;
      if (n.includes(w2)) continue;
      n.push(w2);
      let T = s(g, v);
      for (let A2 = 0; A2 < T.length; ++A2) {
        let V2 = T[A2];
        n.push(y + V2);
      }
      i = c + (i.length > 0 ? " " + i : i);
    }
    return i;
  };
  function Le() {
    let e2 = 0, t, r, o = "";
    for (; e2 < arguments.length; ) (t = arguments[e2++]) && (r = ae(t)) && (o && (o += " "), o += r);
    return o;
  }
  var ae = (e2) => {
    if (typeof e2 == "string") return e2;
    let t, r = "";
    for (let o = 0; o < e2.length; o++) e2[o] && (t = ae(e2[o])) && (r && (r += " "), r += t);
    return r;
  };
  function ne(e2, ...t) {
    let r, o, s, n = a;
    function a(d) {
      let c = t.reduce((u, m) => m(u), e2());
      return r = Be(c), o = r.cache.get, s = r.cache.set, n = i, i(d);
    }
    function i(d) {
      let c = o(d);
      if (c) return c;
      let u = Ee(d, r);
      return s(d, u), u;
    }
    return function() {
      return n(Le.apply(null, arguments));
    };
  }
  var f = (e2) => {
    let t = (r) => r[e2] || [];
    return t.isThemeGetter = true, t;
  };
  var le = /^\[(?:([a-z-]+):)?(.+)\]$/i;
  var Ve = /^\d+\/\d+$/;
  var Ge = /* @__PURE__ */ new Set(["px", "full", "screen"]);
  var je = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  var Oe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
  var We = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/;
  var He = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  var $e = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  var k = (e2) => P(e2) || Ge.has(e2) || Ve.test(e2);
  var R = (e2) => M(e2, "length", Ye);
  var P = (e2) => !!e2 && !Number.isNaN(Number(e2));
  var U = (e2) => M(e2, "number", P);
  var N = (e2) => !!e2 && Number.isInteger(Number(e2));
  var De = (e2) => e2.endsWith("%") && P(e2.slice(0, -1));
  var l = (e2) => le.test(e2);
  var z = (e2) => je.test(e2);
  var Fe = /* @__PURE__ */ new Set(["length", "size", "percentage"]);
  var Ue = (e2) => M(e2, Fe, ce);
  var Xe = (e2) => M(e2, "position", ce);
  var Ke = /* @__PURE__ */ new Set(["image", "url"]);
  var Ze = (e2) => M(e2, Ke, Qe);
  var qe = (e2) => M(e2, "", Je);
  var B = () => true;
  var M = (e2, t, r) => {
    let o = le.exec(e2);
    return o ? o[1] ? typeof t == "string" ? o[1] === t : t.has(o[1]) : r(o[2]) : false;
  };
  var Ye = (e2) => Oe.test(e2) && !We.test(e2);
  var ce = () => false;
  var Je = (e2) => He.test(e2);
  var Qe = (e2) => $e.test(e2);
  var se = () => {
    let e2 = f("colors"), t = f("spacing"), r = f("blur"), o = f("brightness"), s = f("borderColor"), n = f("borderRadius"), a = f("borderSpacing"), i = f("borderWidth"), d = f("contrast"), c = f("grayscale"), u = f("hueRotate"), m = f("invert"), h2 = f("gap"), S = f("gradientColorStops"), v = f("gradientColorStopPositions"), g = f("inset"), p = f("margin"), y = f("opacity"), w2 = f("padding"), T = f("saturate"), A2 = f("scale"), V2 = f("sepia"), K2 = f("skew"), Z2 = f("space"), q2 = f("translate"), H2 = () => ["auto", "contain", "none"], $ = () => ["auto", "hidden", "clip", "visible", "scroll"], D2 = () => ["auto", l, t], b = () => [l, t], Y = () => ["", k, R], G2 = () => ["auto", P, l], J2 = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], j = () => ["solid", "dashed", "dotted", "double", "none"], Q2 = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], F2 = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], _2 = () => ["", "0", l], ee2 = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], C = () => [P, l];
    return { cacheSize: 500, separator: ":", theme: { colors: [B], spacing: [k, R], blur: ["none", "", z, l], brightness: C(), borderColor: [e2], borderRadius: ["none", "", "full", z, l], borderSpacing: b(), borderWidth: Y(), contrast: C(), grayscale: _2(), hueRotate: C(), invert: _2(), gap: b(), gradientColorStops: [e2], gradientColorStopPositions: [De, R], inset: D2(), margin: D2(), opacity: C(), padding: b(), saturate: C(), scale: C(), sepia: _2(), skew: C(), space: b(), translate: b() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", l] }], container: ["container"], columns: [{ columns: [z] }], "break-after": [{ "break-after": ee2() }], "break-before": [{ "break-before": ee2() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...J2(), l] }], overflow: [{ overflow: $() }], "overflow-x": [{ "overflow-x": $() }], "overflow-y": [{ "overflow-y": $() }], overscroll: [{ overscroll: H2() }], "overscroll-x": [{ "overscroll-x": H2() }], "overscroll-y": [{ "overscroll-y": H2() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [g] }], "inset-x": [{ "inset-x": [g] }], "inset-y": [{ "inset-y": [g] }], start: [{ start: [g] }], end: [{ end: [g] }], top: [{ top: [g] }], right: [{ right: [g] }], bottom: [{ bottom: [g] }], left: [{ left: [g] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", N, l] }], basis: [{ basis: D2() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", l] }], grow: [{ grow: _2() }], shrink: [{ shrink: _2() }], order: [{ order: ["first", "last", "none", N, l] }], "grid-cols": [{ "grid-cols": [B] }], "col-start-end": [{ col: ["auto", { span: ["full", N, l] }, l] }], "col-start": [{ "col-start": G2() }], "col-end": [{ "col-end": G2() }], "grid-rows": [{ "grid-rows": [B] }], "row-start-end": [{ row: ["auto", { span: [N, l] }, l] }], "row-start": [{ "row-start": G2() }], "row-end": [{ "row-end": G2() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", l] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", l] }], gap: [{ gap: [h2] }], "gap-x": [{ "gap-x": [h2] }], "gap-y": [{ "gap-y": [h2] }], "justify-content": [{ justify: ["normal", ...F2()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ...F2(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [...F2(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [w2] }], px: [{ px: [w2] }], py: [{ py: [w2] }], ps: [{ ps: [w2] }], pe: [{ pe: [w2] }], pt: [{ pt: [w2] }], pr: [{ pr: [w2] }], pb: [{ pb: [w2] }], pl: [{ pl: [w2] }], m: [{ m: [p] }], mx: [{ mx: [p] }], my: [{ my: [p] }], ms: [{ ms: [p] }], me: [{ me: [p] }], mt: [{ mt: [p] }], mr: [{ mr: [p] }], mb: [{ mb: [p] }], ml: [{ ml: [p] }], "space-x": [{ "space-x": [Z2] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [Z2] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", l, t] }], "min-w": [{ "min-w": [l, t, "min", "max", "fit"] }], "max-w": [{ "max-w": [l, t, "none", "full", "min", "max", "fit", "prose", { screen: [z] }, z] }], h: [{ h: [l, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [l, t, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", z, R] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", U] }], "font-family": [{ font: [B] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", l] }], "line-clamp": [{ "line-clamp": ["none", P, U] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", k, l] }], "list-image": [{ "list-image": ["none", l] }], "list-style-type": [{ list: ["none", "disc", "decimal", l] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [e2] }], "placeholder-opacity": [{ "placeholder-opacity": [y] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [e2] }], "text-opacity": [{ "text-opacity": [y] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...j(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", k, R] }], "underline-offset": [{ "underline-offset": ["auto", k, l] }], "text-decoration-color": [{ decoration: [e2] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: b() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", l] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", l] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [y] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...J2(), Xe] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", Ue] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, Ze] }], "bg-color": [{ bg: [e2] }], "gradient-from-pos": [{ from: [v] }], "gradient-via-pos": [{ via: [v] }], "gradient-to-pos": [{ to: [v] }], "gradient-from": [{ from: [S] }], "gradient-via": [{ via: [S] }], "gradient-to": [{ to: [S] }], rounded: [{ rounded: [n] }], "rounded-s": [{ "rounded-s": [n] }], "rounded-e": [{ "rounded-e": [n] }], "rounded-t": [{ "rounded-t": [n] }], "rounded-r": [{ "rounded-r": [n] }], "rounded-b": [{ "rounded-b": [n] }], "rounded-l": [{ "rounded-l": [n] }], "rounded-ss": [{ "rounded-ss": [n] }], "rounded-se": [{ "rounded-se": [n] }], "rounded-ee": [{ "rounded-ee": [n] }], "rounded-es": [{ "rounded-es": [n] }], "rounded-tl": [{ "rounded-tl": [n] }], "rounded-tr": [{ "rounded-tr": [n] }], "rounded-br": [{ "rounded-br": [n] }], "rounded-bl": [{ "rounded-bl": [n] }], "border-w": [{ border: [i] }], "border-w-x": [{ "border-x": [i] }], "border-w-y": [{ "border-y": [i] }], "border-w-s": [{ "border-s": [i] }], "border-w-e": [{ "border-e": [i] }], "border-w-t": [{ "border-t": [i] }], "border-w-r": [{ "border-r": [i] }], "border-w-b": [{ "border-b": [i] }], "border-w-l": [{ "border-l": [i] }], "border-opacity": [{ "border-opacity": [y] }], "border-style": [{ border: [...j(), "hidden"] }], "divide-x": [{ "divide-x": [i] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [i] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [y] }], "divide-style": [{ divide: j() }], "border-color": [{ border: [s] }], "border-color-x": [{ "border-x": [s] }], "border-color-y": [{ "border-y": [s] }], "border-color-s": [{ "border-s": [s] }], "border-color-e": [{ "border-e": [s] }], "border-color-t": [{ "border-t": [s] }], "border-color-r": [{ "border-r": [s] }], "border-color-b": [{ "border-b": [s] }], "border-color-l": [{ "border-l": [s] }], "divide-color": [{ divide: [s] }], "outline-style": [{ outline: ["", ...j()] }], "outline-offset": [{ "outline-offset": [k, l] }], "outline-w": [{ outline: [k, R] }], "outline-color": [{ outline: [e2] }], "ring-w": [{ ring: Y() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [e2] }], "ring-opacity": [{ "ring-opacity": [y] }], "ring-offset-w": [{ "ring-offset": [k, R] }], "ring-offset-color": [{ "ring-offset": [e2] }], shadow: [{ shadow: ["", "inner", "none", z, qe] }], "shadow-color": [{ shadow: [B] }], opacity: [{ opacity: [y] }], "mix-blend": [{ "mix-blend": [...Q2(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": Q2() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [r] }], brightness: [{ brightness: [o] }], contrast: [{ contrast: [d] }], "drop-shadow": [{ "drop-shadow": ["", "none", z, l] }], grayscale: [{ grayscale: [c] }], "hue-rotate": [{ "hue-rotate": [u] }], invert: [{ invert: [m] }], saturate: [{ saturate: [T] }], sepia: [{ sepia: [V2] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [r] }], "backdrop-brightness": [{ "backdrop-brightness": [o] }], "backdrop-contrast": [{ "backdrop-contrast": [d] }], "backdrop-grayscale": [{ "backdrop-grayscale": [c] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [u] }], "backdrop-invert": [{ "backdrop-invert": [m] }], "backdrop-opacity": [{ "backdrop-opacity": [y] }], "backdrop-saturate": [{ "backdrop-saturate": [T] }], "backdrop-sepia": [{ "backdrop-sepia": [V2] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [a] }], "border-spacing-x": [{ "border-spacing-x": [a] }], "border-spacing-y": [{ "border-spacing-y": [a] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", l] }], duration: [{ duration: C() }], ease: [{ ease: ["linear", "in", "out", "in-out", l] }], delay: [{ delay: C() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", l] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [A2] }], "scale-x": [{ "scale-x": [A2] }], "scale-y": [{ "scale-y": [A2] }], rotate: [{ rotate: [N, l] }], "translate-x": [{ "translate-x": [q2] }], "translate-y": [{ "translate-y": [q2] }], "skew-x": [{ "skew-x": [K2] }], "skew-y": [{ "skew-y": [K2] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", l] }], accent: [{ accent: ["auto", e2] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", l] }], "caret-color": [{ caret: [e2] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": b() }], "scroll-mx": [{ "scroll-mx": b() }], "scroll-my": [{ "scroll-my": b() }], "scroll-ms": [{ "scroll-ms": b() }], "scroll-me": [{ "scroll-me": b() }], "scroll-mt": [{ "scroll-mt": b() }], "scroll-mr": [{ "scroll-mr": b() }], "scroll-mb": [{ "scroll-mb": b() }], "scroll-ml": [{ "scroll-ml": b() }], "scroll-p": [{ "scroll-p": b() }], "scroll-px": [{ "scroll-px": b() }], "scroll-py": [{ "scroll-py": b() }], "scroll-ps": [{ "scroll-ps": b() }], "scroll-pe": [{ "scroll-pe": b() }], "scroll-pt": [{ "scroll-pt": b() }], "scroll-pr": [{ "scroll-pr": b() }], "scroll-pb": [{ "scroll-pb": b() }], "scroll-pl": [{ "scroll-pl": b() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", l] }], fill: [{ fill: [e2, "none"] }], "stroke-w": [{ stroke: [k, R, U] }], stroke: [{ stroke: [e2, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
  };
  var et = (e2, { cacheSize: t, prefix: r, separator: o, experimentalParseClassName: s, extend: n = {}, override: a = {} }) => {
    I(e2, "cacheSize", t), I(e2, "prefix", r), I(e2, "separator", o), I(e2, "experimentalParseClassName", s);
    for (let i in a) tt(e2[i], a[i]);
    for (let i in n) rt(e2[i], n[i]);
    return e2;
  };
  var I = (e2, t, r) => {
    r !== void 0 && (e2[t] = r);
  };
  var tt = (e2, t) => {
    if (t) for (let r in t) I(e2, r, t[r]);
  };
  var rt = (e2, t) => {
    if (t) for (let r in t) {
      let o = t[r];
      o !== void 0 && (e2[r] = (e2[r] || []).concat(o));
    }
  };
  var de = (e2, ...t) => typeof e2 == "function" ? ne(se, e2, ...t) : ne(() => et(se(), e2), ...t);
  var ue = { size4xl: "2.1125rem", size3xl: "1.75625rem", size2xl: "1.40625rem", sizeXl: "1.175rem", sizeLg: "1.0625rem", sizeBody: "0.875rem", sizeSm: "0.75rem", sizeXs: "0.6875rem", sizeMono: "0.875rem" };
  var pe = { leading4xl: "2.625rem", leading3xl: "2.5rem", leading2xl: "2.25rem", leadingXl: "2rem", leadingLg: "1.75rem", leadingBody: "1.5rem", leadingSm: "1.125rem", leadingXs: "1rem", leadingMono: "1.5rem" };
  var ot = de({ extend: { classGroups: { "font-size": [{ text: Object.keys(ue) }], leading: [{ leading: Object.keys(pe) }] } } });
  function E(...e2) {
    return ot(O(e2));
  }
  function fe(e2, t) {
    if (typeof e2 == "function") return e2(t);
    e2 != null && (e2.current = t);
  }
  function be(...e2) {
    return (t) => {
      let r = false, o = e2.map((s) => {
        let n = fe(s, t);
        return !r && typeof n == "function" && (r = true), n;
      });
      if (r) return () => {
        for (let s = 0; s < o.length; s++) {
          let n = o[s];
          typeof n == "function" ? n() : fe(e2[s], null);
        }
      };
    };
  }
  var st = /* @__PURE__ */ Symbol.for("react.lazy");
  var W = x[" use ".trim().toString()];
  function it(e2) {
    return typeof e2 == "object" && e2 !== null && "then" in e2;
  }
  function ge(e2) {
    return e2 != null && typeof e2 == "object" && "$$typeof" in e2 && e2.$$typeof === st && "_payload" in e2 && it(e2._payload);
  }
  function at(e2) {
    let t = lt(e2), r = x.forwardRef((o, s) => {
      let { children: n, ...a } = o;
      ge(n) && typeof W == "function" && (n = W(n._payload));
      let i = x.Children.toArray(n), d = i.find(dt);
      if (d) {
        let c = d.props.children, u = i.map((m) => m === d ? x.Children.count(c) > 1 ? x.Children.only(null) : x.isValidElement(c) ? c.props.children : null : m);
        return (0, import_jsx_runtime.jsx)(t, { ...a, ref: s, children: x.isValidElement(c) ? x.cloneElement(c, void 0, u) : null });
      }
      return (0, import_jsx_runtime.jsx)(t, { ...a, ref: s, children: n });
    });
    return r.displayName = `${e2}.Slot`, r;
  }
  var L = at("Slot");
  function lt(e2) {
    let t = x.forwardRef((r, o) => {
      let { children: s, ...n } = r;
      if (ge(s) && typeof W == "function" && (s = W(s._payload)), x.isValidElement(s)) {
        let a = pt(s), i = ut(n, s.props);
        return s.type !== x.Fragment && (i.ref = o ? be(o, a) : a), x.cloneElement(s, i);
      }
      return x.Children.count(s) > 1 ? x.Children.only(null) : null;
    });
    return t.displayName = `${e2}.SlotClone`, t;
  }
  var ct = /* @__PURE__ */ Symbol("radix.slottable");
  function dt(e2) {
    return x.isValidElement(e2) && typeof e2.type == "function" && "__radixId" in e2.type && e2.type.__radixId === ct;
  }
  function ut(e2, t) {
    let r = { ...t };
    for (let o in t) {
      let s = e2[o], n = t[o];
      /^on[A-Z]/.test(o) ? s && n ? r[o] = (...i) => {
        let d = n(...i);
        return s(...i), d;
      } : s && (r[o] = s) : o === "style" ? r[o] = { ...s, ...n } : o === "className" && (r[o] = [s, n].filter(Boolean).join(" "));
    }
    return { ...e2, ...r };
  }
  function pt(e2) {
    let t = Object.getOwnPropertyDescriptor(e2.props, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning;
    return r ? e2.ref : (t = Object.getOwnPropertyDescriptor(e2, "ref")?.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e2.props.ref : e2.props.ref || e2.ref);
  }
  var xe = (e2) => typeof e2 == "boolean" ? `${e2}` : e2 === 0 ? "0" : e2;
  var he = O;
  var ye = (e2, t) => (r) => {
    var o;
    if (t?.variants == null) return he(e2, r?.class, r?.className);
    let { variants: s, defaultVariants: n } = t, a = Object.keys(s).map((c) => {
      let u = r?.[c], m = n?.[c];
      if (u === null) return null;
      let h2 = xe(u) || xe(m);
      return s[c][h2];
    }), i = r && Object.entries(r).reduce((c, u) => {
      let [m, h2] = u;
      return h2 === void 0 || (c[m] = h2), c;
    }, {}), d = t == null || (o = t.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((c, u) => {
      let { class: m, className: h2, ...S } = u;
      return Object.entries(S).every((v) => {
        let [g, p] = v;
        return Array.isArray(p) ? p.includes({ ...n, ...i }[g]) : { ...n, ...i }[g] === p;
      }) ? [...c, m, h2] : c;
    }, []);
    return he(e2, a, d, r?.class, r?.className);
  };
  var bt = ye("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", { variants: { variant: { default: "border border-border bg-card text-card-foreground shadow-sm hover:bg-muted", primary: "bg-foreground text-background hover:bg-foreground/90", destructive: "bg-red-600 text-white hover:bg-red-700", outline: "border border-border bg-transparent text-textSecondary hover:bg-muted hover:text-textPrimary", secondary: "bg-secondary text-textPrimary hover:bg-secondary/80", ghost: "text-textSecondary hover:bg-muted hover:text-textPrimary", link: "text-textSecondary underline-offset-4 hover:underline hover:text-textPrimary", danger: "bg-destructive/10 text-destructive hover:bg-destructive/20", destructiveOutline: "border border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/5" }, size: { default: "h-10 px-4 py-2 rounded-full", sm: "h-8 px-3 text-xs rounded-full", lg: "h-11 px-6 rounded-full", icon: "h-9 w-9 rounded-lg", control: "h-8 px-4 rounded font-normal", controlIcon: "h-8 w-8 rounded" } }, defaultVariants: { variant: "default", size: "default" } });
  var ve = (0, import_react.forwardRef)(({ className: e2, variant: t, size: r, asChild: o = false, ...s }, n) => (0, import_jsx_runtime2.jsx)(o ? L : "button", { className: E(bt({ variant: t, size: r, className: e2 })), ref: n, ...s }));
  ve.displayName = "Button";
  var gt = { primary: "border-ds-foreground1 bg-ds-foreground1 text-ds-onPrimary", secondary: "border-transparent bg-ds-background1 text-ds-foreground1 shadow-[0_0_0_1px_var(--ds-hairline)] disabled:bg-ds-background2 disabled:shadow-[0_0_0_1px_var(--ds-hairline)]", ghost: "border-transparent bg-transparent font-semibold text-ds-foreground1 underline [text-underline-position:from-font] disabled:bg-transparent disabled:font-medium", destructive: "border-transparent bg-ds-dangerWash text-ds-danger", success: "border-transparent bg-ds-successWash text-ds-success" };
  function xt({ variant: e2 = "primary", fullWidth: t = false, large: r = false, className: o }) {
    return E("m-px box-border inline-flex h-[var(--ds-control-compact)] cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border font-text text-sizeBody font-medium leading-none transition-[background-color,border-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.98]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-foreground4", "disabled:cursor-default disabled:border-transparent disabled:bg-ds-muted disabled:text-ds-foreground4 disabled:shadow-none", r ? "h-[var(--ds-control)] rounded-[var(--ds-radius)] px-3.5" : "rounded-[var(--ds-radius-compact)] px-2.5", t && "flex w-[calc(100%-2px)]", gt[e2], o);
  }
  var Se = (0, import_react2.forwardRef)(({ variant: e2, fullWidth: t, large: r, className: o, asChild: s = false, iconBefore: n, iconAfter: a, type: i = "button", children: d, ...c }, u) => {
    let m = xt({ variant: e2, fullWidth: t, large: r, className: o });
    return s ? (0, import_jsx_runtime3.jsx)(L, { ref: u, className: m, ...c, children: d }) : (0, import_jsx_runtime3.jsxs)("button", { ref: u, type: i, className: m, ...c, children: [n, d, a] });
  });
  Se.displayName = "DsButton";
  var Ce = (0, import_react2.forwardRef)(({ label: e2, className: t, asChild: r = false, type: o = "button", ...s }, n) => (0, import_jsx_runtime3.jsx)(r ? L : "button", { ref: n, type: r ? void 0 : o, "aria-label": e2, title: e2, className: E("inline-flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded-[var(--ds-radius-compact)] border-0 bg-transparent p-2 leading-none text-ds-ink transition-[background-color,color,transform] [transition-duration:120ms] [[data-app-motion]_&]:motion-safe:enabled:active:scale-[0.94] hover:bg-ds-hover active:bg-ds-hoverStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4 disabled:cursor-default disabled:bg-transparent disabled:text-ds-ink4 [&_svg]:h-4 [&_svg]:w-4", t), ...s }));
  Ce.displayName = "DsIconButton";

  // ../../opt/files/kit/library.mjs
  var import_react3 = __toESM(require_react(), 1);
  var import_react4 = __toESM(require_react(), 1);
  var import_react5 = __toESM(require_react(), 1);
  var import_react6 = __toESM(require_react(), 1);
  var import_react7 = __toESM(require_react(), 1);
  var import_react8 = __toESM(require_react(), 1);
  var import_react9 = __toESM(require_react(), 1);
  var import_react10 = __toESM(require_react(), 1);
  var import_react11 = __toESM(require_react(), 1);
  var import_react12 = __toESM(require_react(), 1);
  var import_react13 = __toESM(require_react(), 1);
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  var import_react14 = __toESM(require_react(), 1);
  var import_react15 = __toESM(require_react(), 1);
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  var import_react16 = __toESM(require_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  var import_react17 = __toESM(require_react(), 1);
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var import_react18 = __toESM(require_react(), 1);
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  var import_react19 = __toESM(require_react(), 1);
  var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
  var import_react20 = __toESM(require_react(), 1);
  var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
  var import_react21 = __toESM(require_react(), 1);
  var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
  var import_react22 = __toESM(require_react(), 1);
  var import_react23 = __toESM(require_react(), 1);
  var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
  var import_react24 = __toESM(require_react(), 1);
  var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
  var import_react25 = __toESM(require_react(), 1);
  var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime20 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime21 = __toESM(require_jsx_runtime(), 1);
  var import_react26 = __toESM(require_react(), 1);
  var import_jsx_runtime22 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime23 = __toESM(require_jsx_runtime(), 1);
  var import_react27 = __toESM(require_react(), 1);
  var import_jsx_runtime24 = __toESM(require_jsx_runtime(), 1);
  var import_react28 = __toESM(require_react(), 1);
  var import_jsx_runtime25 = __toESM(require_jsx_runtime(), 1);
  var Qs = Object.create;
  var Li = Object.defineProperty;
  var el = Object.getOwnPropertyDescriptor;
  var tl = Object.getOwnPropertyNames;
  var nl = Object.getPrototypeOf;
  var rl = Object.prototype.hasOwnProperty;
  var ol = (e2, t) => () => (t || e2((t = { exports: {} }).exports, t), t.exports);
  var il = (e2, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let o of tl(t)) !rl.call(e2, o) && o !== n && Li(e2, o, { get: () => t[o], enumerable: !(r = el(t, o)) || r.enumerable });
    return e2;
  };
  var Mi = (e2, t, n) => (n = e2 != null ? Qs(nl(e2)) : {}, il(t || !e2 || !e2.__esModule ? Li(n, "default", { value: e2, enumerable: true }) : n, e2));
  var yo = ol((L1, Zn) => {
    (function() {
      "use strict";
      var e2 = {}.hasOwnProperty;
      function t() {
        for (var o = "", i = 0; i < arguments.length; i++) {
          var a = arguments[i];
          a && (o = r(o, n(a)));
        }
        return o;
      }
      function n(o) {
        if (typeof o == "string" || typeof o == "number") return o;
        if (typeof o != "object") return "";
        if (Array.isArray(o)) return t.apply(null, o);
        if (o.toString !== Object.prototype.toString && !o.toString.toString().includes("[native code]")) return o.toString();
        var i = "";
        for (var a in o) e2.call(o, a) && o[a] && (i = r(i, a));
        return i;
      }
      function r(o, i) {
        return i ? o ? o + " " + i : o + i : o;
      }
      typeof Zn < "u" && Zn.exports ? (t.default = t, Zn.exports = t) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
        return t;
      }) : window.classNames = t;
    })();
  });
  var ae2 = (e2) => e2;
  var Q = (e2) => e2.toLocaleLowerCase();
  var gn = { myPick: "My pick", recommended: "Recommended", rangeLegend: "low \xB7 now \xB7 high", noPhoto: "No photo supplied", noData: "No data to display.", noMatches: "No matching items.", chartData: "View chart data", observation: "Observation", observationNumber: (e2) => `Observation ${e2}`, value: "Value", noObservation: "No observation", attribute: "Attribute", price: "Price", was: ", was ", close: "Close", previousPhoto: "Previous photo", nextPhoto: "Next photo", photoCount: (e2, t) => `${e2} of ${t}`, photosOf: (e2) => `Photos of ${e2}`, fullScreen: (e2) => `${e2}, full screen`, view: (e2) => `View ${e2}`, viewAt: (e2) => `View at ${e2}`, buy: "Let\u2019s buy this", buyShort: "Buy this", sending: "Sending\u2026", sentToInstinct: "Sent to Instinct", sent: "Sent", soldOut: "Sold out", retry: "Retry", copy: "Copy", copied: "Copied", copyFailed: "Copy blocked", choose: (e2) => `Choose ${/^[aeiou]/i.test(e2) ? "an" : "a"} ${Q(e2)}`, chooseToCheckStock: (e2) => `${gn.choose(e2)} to check stock`, soldOutIn: (e2) => `Sold out in ${e2}`, onlyLeftIn: (e2, t) => `Only ${e2} left in ${t}`, inStockIn: (e2) => `In stock in ${e2}`, inStock: (e2) => `${e2} in stock`, valuesSoldOut: (e2) => `${e2.join(", ")} sold out`, valueSoldOut: (e2, t) => `${e2}, sold out${t ? ` in ${t}` : ""}`, plural: (e2) => /(s|sh|ch|x|z)$/i.test(e2) ? `${e2}es` : /[^aeiou]y$/i.test(e2) ? `${e2.slice(0, -1)}ies` : `${e2}s`, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` and ${e2} more`, loadingState: "Loading saved state\u2026", savingState: "Saving\u2026", savedState: "Saved on this device", unsavedState: "Not saved. Changes last only while this File is open.", wakeAccepted: "Sent to your agent", wakeWait: (e2) => `Please wait ${e2} seconds, then retry.`, wakeRetryNow: "You can retry now.", wakeUnconfirmed: "Delivery not confirmed. Retry to check without sending twice.", wakeForbidden: "Sign in as the File owner to send this to your agent.", wakeCanceled: "This request was canceled. You can send a new request.", wakeFailed: "This request could not be sent.", wakeUnavailable: "Agent actions are unavailable here.", listAdd: "Add an item", listItem: "Item", listDetail: "Add a detail", listNote: "Add a note", listMore: "More actions", listDelete: "Delete", listOpenLink: "Open link", listEdit: (e2) => `Edit ${e2}`, locale: "en" };
  var sl = { myPick: "Mi elecci\xF3n", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE1x.", noPhoto: "Sin foto", noData: "No hay datos que mostrar.", noMatches: "No hay resultados.", chartData: "Ver los datos del gr\xE1fico", observation: "Observaci\xF3n", observationNumber: (e2) => `Observaci\xF3n ${e2}`, value: "Valor", noObservation: "Sin observaci\xF3n", attribute: "Atributo", price: "Precio", was: ", antes ", close: "Cerrar", previousPhoto: "Foto anterior", nextPhoto: "Foto siguiente", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, pantalla completa`, view: (e2) => `Ver ${e2}`, viewAt: (e2) => `Ver en ${e2}`, buy: "Vamos a comprarlo", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado a Instinct", sent: "Enviado", soldOut: "Agotado", retry: "Reintentar", copy: "Copiar", copied: "Copiado", copyFailed: "No se pudo copiar", choose: (e2) => `Elige ${Q(e2)}`, chooseToCheckStock: (e2) => `Elige ${Q(e2)} para ver la disponibilidad`, soldOutIn: (e2) => `Agotado en ${e2}`, onlyLeftIn: (e2, t) => `Solo quedan ${e2} en ${t}`, inStockIn: (e2) => `Disponible en ${e2}`, inStock: (e2) => `${e2} disponible`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "agotados" : "agotado"}`, valueSoldOut: (e2, t) => `${e2}, agotado${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` y ${e2} m\xE1s`, loadingState: "Cargando lo guardado\u2026", savingState: "Guardando\u2026", savedState: "Guardado en este dispositivo", unsavedState: "Sin guardar. Los cambios duran solo mientras este File est\xE9 abierto.", wakeAccepted: "Enviado a tu agente", wakeWait: (e2) => `Espera ${e2} segundos y vuelve a intentarlo.`, wakeRetryNow: "Ya puedes reintentarlo.", wakeUnconfirmed: "Entrega sin confirmar. Reintenta para comprobarlo sin enviarlo dos veces.", wakeForbidden: "Inicia sesi\xF3n como due\xF1o del File para envi\xE1rselo a tu agente.", wakeCanceled: "Se cancel\xF3 esta solicitud. Puedes enviar una nueva.", wakeFailed: "No se pudo enviar esta solicitud.", wakeUnavailable: "Las acciones del agente no est\xE1n disponibles aqu\xED.", listAdd: "A\xF1adir un elemento", listItem: "Elemento", listDetail: "A\xF1adir un detalle", listNote: "A\xF1adir una nota", listMore: "M\xE1s acciones", listDelete: "Eliminar", listOpenLink: "Abrir enlace", listEdit: (e2) => `Editar ${e2}`, locale: "es" };
  var ll = { myPick: "Mon choix", recommended: "Recommand\xE9", rangeLegend: "min \xB7 actuel \xB7 max", noPhoto: "Pas de photo", noData: "Aucune donn\xE9e \xE0 afficher.", noMatches: "Aucun r\xE9sultat.", chartData: "Voir les donn\xE9es du graphique", observation: "Observation", observationNumber: (e2) => `Observation ${e2}`, value: "Valeur", noObservation: "Aucune observation", attribute: "Attribut", price: "Prix", was: ", au lieu de ", close: "Fermer", previousPhoto: "Photo pr\xE9c\xE9dente", nextPhoto: "Photo suivante", photoCount: (e2, t) => `${e2} sur ${t}`, photosOf: (e2) => `Photos de ${e2}`, fullScreen: (e2) => `${e2}, plein \xE9cran`, view: (e2) => `Voir ${e2}`, viewAt: (e2) => `Voir chez ${e2}`, buy: "On l\u2019ach\xE8te", buyShort: "Acheter", sending: "Envoi\u2026", sentToInstinct: "Envoy\xE9 \xE0 Instinct", sent: "Envoy\xE9", soldOut: "\xC9puis\xE9", retry: "R\xE9essayer", copy: "Copier", copied: "Copi\xE9", copyFailed: "Copie impossible", choose: (e2) => `${e2} \xE0 choisir`, chooseToCheckStock: (e2) => `Choisissez ${Q(e2)} pour voir le stock`, soldOutIn: (e2) => `\xC9puis\xE9 en ${e2}`, onlyLeftIn: (e2, t) => `Plus que ${e2} en ${t}`, inStockIn: (e2) => `En stock en ${e2}`, inStock: (e2) => `${e2} en stock`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\xE9puis\xE9s" : "\xE9puis\xE9"}`, valueSoldOut: (e2, t) => `${e2}, \xE9puis\xE9${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` et ${e2} de plus`, loadingState: "Chargement de l\u2019\xE9tat enregistr\xE9\u2026", savingState: "Enregistrement\u2026", savedState: "Enregistr\xE9 sur cet appareil", unsavedState: "Non enregistr\xE9. Les modifications durent tant que ce File reste ouvert.", wakeAccepted: "Envoy\xE9 \xE0 votre agent", wakeWait: (e2) => `Attendez ${e2} secondes, puis r\xE9essayez.`, wakeRetryNow: "Vous pouvez r\xE9essayer.", wakeUnconfirmed: "Envoi non confirm\xE9. R\xE9essayez pour v\xE9rifier sans envoyer deux fois.", wakeForbidden: "Connectez-vous en tant que propri\xE9taire du File pour l\u2019envoyer \xE0 votre agent.", wakeCanceled: "Cette demande a \xE9t\xE9 annul\xE9e. Vous pouvez en envoyer une nouvelle.", wakeFailed: "Cette demande n\u2019a pas pu \xEAtre envoy\xE9e.", wakeUnavailable: "Les actions de l\u2019agent ne sont pas disponibles ici.", listAdd: "Ajouter un \xE9l\xE9ment", listItem: "\xC9l\xE9ment", listDetail: "Ajouter un d\xE9tail", listNote: "Ajouter une note", listMore: "Plus d\u2019actions", listDelete: "Supprimer", listOpenLink: "Ouvrir le lien", listEdit: (e2) => `Modifier ${e2}`, locale: "fr" };
  var cl = { myPick: "Meine Wahl", recommended: "Empfohlen", rangeLegend: "min. \xB7 aktuell \xB7 max.", noPhoto: "Kein Foto", noData: "Keine Daten vorhanden.", noMatches: "Keine Treffer.", chartData: "Diagrammdaten anzeigen", observation: "Messpunkt", observationNumber: (e2) => `Messpunkt ${e2}`, value: "Wert", noObservation: "Kein Messwert", attribute: "Merkmal", price: "Preis", was: ", vorher ", close: "Schlie\xDFen", previousPhoto: "Vorheriges Foto", nextPhoto: "N\xE4chstes Foto", photoCount: (e2, t) => `${e2} von ${t}`, photosOf: (e2) => `Fotos von ${e2}`, fullScreen: (e2) => `${e2}, Vollbild`, view: (e2) => `${e2} ansehen`, viewAt: (e2) => `Bei ${e2} ansehen`, buy: "Lass es uns kaufen", buyShort: "Kaufen", sending: "Wird gesendet\u2026", sentToInstinct: "An Instinct gesendet", sent: "Gesendet", soldOut: "Ausverkauft", retry: "Erneut versuchen", copy: "Kopieren", copied: "Kopiert", copyFailed: "Kopieren blockiert", choose: (e2) => `${e2} w\xE4hlen`, chooseToCheckStock: (e2) => `${e2} w\xE4hlen, um den Bestand zu sehen`, soldOutIn: (e2) => `Ausverkauft in ${e2}`, onlyLeftIn: (e2, t) => `Nur noch ${e2} in ${t}`, inStockIn: (e2) => `Verf\xFCgbar in ${e2}`, inStock: (e2) => `${e2} verf\xFCgbar`, valuesSoldOut: (e2) => `${e2.join(", ")} ausverkauft`, valueSoldOut: (e2, t) => `${e2}, ausverkauft${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` und ${e2} weitere`, loadingState: "Gespeicherter Stand wird geladen\u2026", savingState: "Wird gespeichert\u2026", savedState: "Auf diesem Ger\xE4t gespeichert", unsavedState: "Nicht gespeichert. \xC4nderungen bleiben nur, solange dieses File offen ist.", wakeAccepted: "An deinen Agenten gesendet", wakeWait: (e2) => `Bitte warte ${e2} Sekunden und versuche es dann erneut.`, wakeRetryNow: "Du kannst es jetzt erneut versuchen.", wakeUnconfirmed: "Zustellung nicht best\xE4tigt. Versuche es erneut, um ohne doppeltes Senden nachzusehen.", wakeForbidden: "Melde dich als Besitzer dieses Files an, um es an deinen Agenten zu senden.", wakeCanceled: "Diese Anfrage wurde abgebrochen. Du kannst eine neue senden.", wakeFailed: "Diese Anfrage konnte nicht gesendet werden.", wakeUnavailable: "Agentenaktionen sind hier nicht verf\xFCgbar.", listAdd: "Eintrag hinzuf\xFCgen", listItem: "Eintrag", listDetail: "Detail hinzuf\xFCgen", listNote: "Notiz hinzuf\xFCgen", listMore: "Weitere Aktionen", listDelete: "L\xF6schen", listOpenLink: "Link \xF6ffnen", listEdit: (e2) => `${e2} bearbeiten`, locale: "de" };
  var ul = { myPick: "La mia scelta", recommended: "Consigliato", rangeLegend: "min \xB7 attuale \xB7 max", noPhoto: "Nessuna foto", noData: "Nessun dato da mostrare.", noMatches: "Nessun risultato.", chartData: "Vedi i dati del grafico", observation: "Osservazione", observationNumber: (e2) => `Osservazione ${e2}`, value: "Valore", noObservation: "Nessuna osservazione", attribute: "Attributo", price: "Prezzo", was: ", prima ", close: "Chiudi", previousPhoto: "Foto precedente", nextPhoto: "Foto successiva", photoCount: (e2, t) => `${e2} di ${t}`, photosOf: (e2) => `Foto di ${e2}`, fullScreen: (e2) => `${e2}, schermo intero`, view: (e2) => `Vedi ${e2}`, viewAt: (e2) => `Vedi su ${e2}`, buy: "Compriamolo", buyShort: "Compra", sending: "Invio\u2026", sentToInstinct: "Inviato a Instinct", sent: "Inviato", soldOut: "Esaurito", retry: "Riprova", copy: "Copia", copied: "Copiato", copyFailed: "Copia bloccata", choose: (e2) => `Scegli ${Q(e2)}`, chooseToCheckStock: (e2) => `Scegli ${Q(e2)} per vedere la disponibilit\xE0`, soldOutIn: (e2) => `Esaurito in ${e2}`, onlyLeftIn: (e2, t) => `Solo ${e2} rimasti in ${t}`, inStockIn: (e2) => `Disponibile in ${e2}`, inStock: (e2) => `${e2} disponibile`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esauriti" : "esaurito"}`, valueSoldOut: (e2, t) => `${e2}, esaurito${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` e altri ${e2}`, loadingState: "Caricamento dello stato salvato\u2026", savingState: "Salvataggio\u2026", savedState: "Salvato su questo dispositivo", unsavedState: "Non salvato. Le modifiche durano solo finch\xE9 questo File resta aperto.", wakeAccepted: "Inviato al tuo agente", wakeWait: (e2) => `Aspetta ${e2} secondi, poi riprova.`, wakeRetryNow: "Ora puoi riprovare.", wakeUnconfirmed: "Consegna non confermata. Riprova per controllare senza inviare due volte.", wakeForbidden: "Accedi come proprietario del File per inviarlo al tuo agente.", wakeCanceled: "Questa richiesta \xE8 stata annullata. Puoi inviarne una nuova.", wakeFailed: "Non \xE8 stato possibile inviare questa richiesta.", wakeUnavailable: "Le azioni dell\u2019agente non sono disponibili qui.", listAdd: "Aggiungi un elemento", listItem: "Elemento", listDetail: "Aggiungi un dettaglio", listNote: "Aggiungi una nota", listMore: "Altre azioni", listDelete: "Elimina", listOpenLink: "Apri link", listEdit: (e2) => `Modifica ${e2}`, locale: "it" };
  var dl = { myPick: "Minha escolha", recommended: "Recomendado", rangeLegend: "m\xEDn. \xB7 atual \xB7 m\xE1x.", noPhoto: "Sem foto", noData: "N\xE3o h\xE1 dados para mostrar.", noMatches: "Nenhum resultado.", chartData: "Ver os dados do gr\xE1fico", observation: "Observa\xE7\xE3o", observationNumber: (e2) => `Observa\xE7\xE3o ${e2}`, value: "Valor", noObservation: "Sem observa\xE7\xE3o", attribute: "Atributo", price: "Pre\xE7o", was: ", antes ", close: "Fechar", previousPhoto: "Foto anterior", nextPhoto: "Pr\xF3xima foto", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, tela cheia`, view: (e2) => `Ver ${e2}`, viewAt: (e2) => `Ver em ${e2}`, buy: "Vamos comprar", buyShort: "Comprar", sending: "Enviando\u2026", sentToInstinct: "Enviado ao Instinct", sent: "Enviado", soldOut: "Esgotado", retry: "Tentar de novo", copy: "Copiar", copied: "Copiado", copyFailed: "C\xF3pia bloqueada", choose: (e2) => `Selecione ${Q(e2)}`, chooseToCheckStock: (e2) => `Selecione ${Q(e2)} para ver o estoque`, soldOutIn: (e2) => `Esgotado em ${e2}`, onlyLeftIn: (e2, t) => `S\xF3 restam ${e2} em ${t}`, inStockIn: (e2) => `Dispon\xEDvel em ${e2}`, inStock: (e2) => `${e2} dispon\xEDvel`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esgotados" : "esgotado"}`, valueSoldOut: (e2, t) => `${e2}, esgotado${t ? ` em ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} em ${t}`, andMore: (e2) => ` e mais ${e2}`, loadingState: "Carregando o que foi salvo\u2026", savingState: "Salvando\u2026", savedState: "Salvo neste dispositivo", unsavedState: "N\xE3o salvo. As altera\xE7\xF5es duram s\xF3 enquanto este File estiver aberto.", wakeAccepted: "Enviado ao seu agente", wakeWait: (e2) => `Aguarde ${e2} segundos e tente de novo.`, wakeRetryNow: "Voc\xEA j\xE1 pode tentar de novo.", wakeUnconfirmed: "Entrega n\xE3o confirmada. Tente de novo para verificar sem enviar duas vezes.", wakeForbidden: "Entre como dono do File para enviar isto ao seu agente.", wakeCanceled: "Esta solicita\xE7\xE3o foi cancelada. Voc\xEA pode enviar uma nova.", wakeFailed: "N\xE3o foi poss\xEDvel enviar esta solicita\xE7\xE3o.", wakeUnavailable: "As a\xE7\xF5es do agente n\xE3o est\xE3o dispon\xEDveis aqui.", listAdd: "Adicionar um item", listItem: "Item", listDetail: "Adicionar um detalhe", listNote: "Adicionar uma nota", listMore: "Mais a\xE7\xF5es", listDelete: "Excluir", listOpenLink: "Abrir link", listEdit: (e2) => `Editar ${e2}`, locale: "pt" };
  var pl = { myPick: "La meva tria", recommended: "Recomanat", rangeLegend: "m\xEDn. \xB7 actual \xB7 m\xE0x.", noPhoto: "Sense foto", noData: "No hi ha dades per mostrar.", noMatches: "Cap resultat.", chartData: "Mostra les dades del gr\xE0fic", observation: "Observaci\xF3", observationNumber: (e2) => `Observaci\xF3 ${e2}`, value: "Valor", noObservation: "Sense observaci\xF3", attribute: "Atribut", price: "Preu", was: ", abans ", close: "Tanca", previousPhoto: "Foto anterior", nextPhoto: "Foto seg\xFCent", photoCount: (e2, t) => `${e2} de ${t}`, photosOf: (e2) => `Fotos de ${e2}`, fullScreen: (e2) => `${e2}, pantalla completa`, view: (e2) => `Mostra ${e2}`, viewAt: (e2) => `Mostra a ${e2}`, buy: "Comprem-ho", buyShort: "Compra", sending: "S\u2019est\xE0 enviant\u2026", sentToInstinct: "Enviat a Instinct", sent: "Enviat", soldOut: "Esgotat", retry: "Torna-ho a provar", copy: "Copia", copied: "Copiat", copyFailed: "No s\u2019ha pogut copiar", choose: (e2) => `Tria ${Q(e2)}`, chooseToCheckStock: (e2) => `Tria ${Q(e2)} per veure la disponibilitat`, soldOutIn: (e2) => `Esgotat en ${e2}`, onlyLeftIn: (e2, t) => `Nom\xE9s en queden ${e2} en ${t}`, inStockIn: (e2) => `Disponible en ${e2}`, inStock: (e2) => `${e2} disponible`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "esgotats" : "esgotat"}`, valueSoldOut: (e2, t) => `${e2}, esgotat${t ? ` en ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} en ${t}`, andMore: (e2) => ` i ${e2} m\xE9s`, loadingState: "S\u2019est\xE0 carregant l\u2019estat desat\u2026", savingState: "S\u2019est\xE0 desant\u2026", savedState: "Desat en aquest dispositiu", unsavedState: "No desat. Els canvis nom\xE9s duren mentre aquest File estigui obert.", wakeAccepted: "Enviat al teu agent", wakeWait: (e2) => `Espera ${e2} segons i torna-ho a provar.`, wakeRetryNow: "Ja ho pots tornar a provar.", wakeUnconfirmed: "Lliurament no confirmat. Torna-ho a provar per comprovar-ho sense enviar-ho dues vegades.", wakeForbidden: "Inicia la sessi\xF3 com a propietari del File per enviar-ho al teu agent.", wakeCanceled: "S\u2019ha cancel\xB7lat aquesta sol\xB7licitud. Pots enviar-ne una de nova.", wakeFailed: "No s\u2019ha pogut enviar aquesta sol\xB7licitud.", wakeUnavailable: "Les accions de l\u2019agent no estan disponibles aqu\xED.", listAdd: "Afegeix un element", listItem: "Element", listDetail: "Afegeix un detall", listNote: "Afegeix una nota", listMore: "M\xE9s accions", listDelete: "Suprimeix", listOpenLink: "Obre l\u2019enlla\xE7", listEdit: (e2) => `Edita ${e2}`, locale: "ca" };
  var fl = { myPick: "Mijn keuze", recommended: "Aanbevolen", rangeLegend: "laag \xB7 nu \xB7 hoog", noPhoto: "Geen foto", noData: "Geen gegevens om te tonen.", noMatches: "Geen resultaten.", chartData: "Grafiekgegevens bekijken", observation: "Meting", observationNumber: (e2) => `Meting ${e2}`, value: "Waarde", noObservation: "Geen meting", attribute: "Kenmerk", price: "Prijs", was: ", was ", close: "Sluiten", previousPhoto: "Vorige foto", nextPhoto: "Volgende foto", photoCount: (e2, t) => `${e2} van ${t}`, photosOf: (e2) => `Foto\u2019s van ${e2}`, fullScreen: (e2) => `${e2}, volledig scherm`, view: (e2) => `${e2} bekijken`, viewAt: (e2) => `Bekijken bij ${e2}`, buy: "Laten we dit kopen", buyShort: "Kopen", sending: "Versturen\u2026", sentToInstinct: "Naar Instinct gestuurd", sent: "Verstuurd", soldOut: "Uitverkocht", retry: "Opnieuw", copy: "Kopi\xEBren", copied: "Gekopieerd", copyFailed: "Kopi\xEBren geblokkeerd", choose: (e2) => `Kies ${Q(e2)}`, chooseToCheckStock: (e2) => `Kies ${Q(e2)} om de voorraad te zien`, soldOutIn: (e2) => `Uitverkocht in ${e2}`, onlyLeftIn: (e2, t) => `Nog maar ${e2} in ${t}`, inStockIn: (e2) => `Op voorraad in ${e2}`, inStock: (e2) => `${e2} op voorraad`, valuesSoldOut: (e2) => `${e2.join(", ")} uitverkocht`, valueSoldOut: (e2, t) => `${e2}, uitverkocht${t ? ` in ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} in ${t}`, andMore: (e2) => ` en nog ${e2}`, loadingState: "Opgeslagen stand laden\u2026", savingState: "Opslaan\u2026", savedState: "Opgeslagen op dit apparaat", unsavedState: "Niet opgeslagen. Wijzigingen blijven alleen zolang dit File open is.", wakeAccepted: "Naar je agent gestuurd", wakeWait: (e2) => `Wacht ${e2} seconden en probeer het dan opnieuw.`, wakeRetryNow: "Je kunt het nu opnieuw proberen.", wakeUnconfirmed: "Bezorging niet bevestigd. Probeer opnieuw om te controleren zonder dubbel te versturen.", wakeForbidden: "Log in als eigenaar van dit File om dit naar je agent te sturen.", wakeCanceled: "Dit verzoek is geannuleerd. Je kunt een nieuw verzoek sturen.", wakeFailed: "Dit verzoek kon niet worden verstuurd.", wakeUnavailable: "Agentacties zijn hier niet beschikbaar.", listAdd: "Item toevoegen", listItem: "Item", listDetail: "Detail toevoegen", listNote: "Notitie toevoegen", listMore: "Meer acties", listDelete: "Verwijderen", listOpenLink: "Link openen", listEdit: (e2) => `${e2} bewerken`, locale: "nl" };
  var ml = { myPick: "Alegerea mea", recommended: "Recomandat", rangeLegend: "min. \xB7 acum \xB7 max.", noPhoto: "F\u0103r\u0103 fotografie", noData: "Nu exist\u0103 date de afi\u0219at.", noMatches: "Niciun rezultat.", chartData: "Vezi datele graficului", observation: "Observa\u021Bie", observationNumber: (e2) => `Observa\u021Bia ${e2}`, value: "Valoare", noObservation: "F\u0103r\u0103 observa\u021Bie", attribute: "Atribut", price: "Pre\u021B", was: ", \xEEnainte ", close: "\xCEnchide", previousPhoto: "Fotografia anterioar\u0103", nextPhoto: "Fotografia urm\u0103toare", photoCount: (e2, t) => `${e2} din ${t}`, photosOf: (e2) => `Fotografii cu ${e2}`, fullScreen: (e2) => `${e2}, ecran complet`, view: (e2) => `Vezi ${e2}`, viewAt: (e2) => `Vezi la ${e2}`, buy: "Hai s\u0103-l cump\u0103r\u0103m", buyShort: "Cump\u0103r\u0103", sending: "Se trimite\u2026", sentToInstinct: "Trimis la Instinct", sent: "Trimis", soldOut: "Epuizat", retry: "Re\xEEncearc\u0103", copy: "Copiaz\u0103", copied: "Copiat", copyFailed: "Copiere blocat\u0103", choose: (e2) => `Alege ${Q(e2)}`, chooseToCheckStock: (e2) => `Alege ${Q(e2)} ca s\u0103 vezi stocul`, soldOutIn: (e2) => `Epuizat \xEEn ${e2}`, onlyLeftIn: (e2, t) => `Doar ${e2} r\u0103mase \xEEn ${t}`, inStockIn: (e2) => `\xCEn stoc \xEEn ${e2}`, inStock: (e2) => `${e2} \xEEn stoc`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "epuizate" : "epuizat"}`, valueSoldOut: (e2, t) => `${e2}, epuizat${t ? ` \xEEn ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \xEEn ${t}`, andMore: (e2) => ` \u0219i \xEEnc\u0103 ${e2}`, loadingState: "Se \xEEncarc\u0103 starea salvat\u0103\u2026", savingState: "Se salveaz\u0103\u2026", savedState: "Salvat pe acest dispozitiv", unsavedState: "Nesalvat. Modific\u0103rile r\u0103m\xE2n doar c\xE2t timp acest File e deschis.", wakeAccepted: "Trimis agentului t\u0103u", wakeWait: (e2) => `A\u0219teapt\u0103 ${e2} secunde, apoi re\xEEncearc\u0103.`, wakeRetryNow: "Po\u021Bi re\xEEncerca acum.", wakeUnconfirmed: "Livrare neconfirmat\u0103. Re\xEEncearc\u0103 pentru a verifica f\u0103r\u0103 a trimite de dou\u0103 ori.", wakeForbidden: "Conecteaz\u0103-te ca proprietar al File-ului ca s\u0103-l trimi\u021Bi agentului t\u0103u.", wakeCanceled: "Cererea a fost anulat\u0103. Po\u021Bi trimite una nou\u0103.", wakeFailed: "Cererea nu a putut fi trimis\u0103.", wakeUnavailable: "Ac\u021Biunile agentului nu sunt disponibile aici.", listAdd: "Adaug\u0103 un element", listItem: "Element", listDetail: "Adaug\u0103 un detaliu", listNote: "Adaug\u0103 o not\u0103", listMore: "Mai multe ac\u021Biuni", listDelete: "\u0218terge", listOpenLink: "Deschide linkul", listEdit: (e2) => `Editeaz\u0103 ${e2}`, locale: "ro" };
  var hl = { myPick: "\u041C\u043E\u0439 \u0432\u044B\u0431\u043E\u0440", recommended: "\u0420\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u044E", rangeLegend: "\u043C\u0438\u043D. \xB7 \u0441\u0435\u0439\u0447\u0430\u0441 \xB7 \u043C\u0430\u043A\u0441.", noPhoto: "\u041D\u0435\u0442 \u0444\u043E\u0442\u043E", noData: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445.", noMatches: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.", chartData: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430", observation: "\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435", observationNumber: (e2) => `\u041D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 ${e2}`, value: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435", noObservation: "\u041D\u0435\u0442 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F", attribute: "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440", price: "\u0426\u0435\u043D\u0430", was: ", \u0431\u044B\u043B\u043E ", close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", previousPhoto: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", nextPhoto: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u0444\u043E\u0442\u043E", photoCount: (e2, t) => `${e2} \u0438\u0437 ${t}`, photosOf: (e2) => `\u0424\u043E\u0442\u043E: ${e2}`, fullScreen: (e2) => `${e2}, \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D`, view: (e2) => `\u041E\u0442\u043A\u0440\u044B\u0442\u044C ${e2}`, viewAt: (e2) => `\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043D\u0430 ${e2}`, buy: "\u0414\u0430\u0432\u0430\u0439 \u043A\u0443\u043F\u0438\u043C", buyShort: "\u041A\u0443\u043F\u0438\u0442\u044C", sending: "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430\u2026", sentToInstinct: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432 Instinct", sent: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E", soldOut: "\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438", retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C", copy: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C", copied: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E", copyFailed: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u043E", choose: (e2) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${Q(e2)}`, chooseToCheckStock: (e2) => `\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 ${Q(e2)}, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043D\u0430\u043B\u0438\u0447\u0438\u0435`, soldOutIn: (e2) => `\u041D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e2}`, onlyLeftIn: (e2, t) => `\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${e2}: ${t}`, inStockIn: (e2) => `\u0412 \u043D\u0430\u043B\u0438\u0447\u0438\u0438: ${e2}`, inStock: (e2) => `${e2} \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valuesSoldOut: (e2) => `${e2.join(", ")} \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438`, valueSoldOut: (e2, t) => `${e2}, \u043D\u0435\u0442 \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438${t ? ` (${t})` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2}: ${t}`, andMore: (e2) => ` \u0438 \u0435\u0449\u0451 ${e2}`, loadingState: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E\u2026", savingState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026", savedState: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", unsavedState: "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442, \u043F\u043E\u043A\u0430 \u044D\u0442\u043E\u0442 File \u043E\u0442\u043A\u0440\u044B\u0442.", wakeAccepted: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u0430\u0433\u0435\u043D\u0442\u0443", wakeWait: (e2) => `\u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 ${e2} \u0441 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.`, wakeRetryNow: "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C.", wakeUnconfirmed: "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0431\u0435\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0439 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438.", wakeForbidden: "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u043A\u0430\u043A \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 File, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044D\u0442\u043E \u0430\u0433\u0435\u043D\u0442\u0443.", wakeCanceled: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043E\u0442\u043C\u0435\u043D\u0451\u043D. \u041C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439.", wakeFailed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441.", wakeUnavailable: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0430\u0433\u0435\u043D\u0442\u0430 \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.", listAdd: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u0443\u043D\u043A\u0442", listItem: "\u041F\u0443\u043D\u043A\u0442", listDetail: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u044C", listNote: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0443", listMore: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F", listDelete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C", listOpenLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", listEdit: (e2) => `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB${e2}\xBB`, locale: "ru" };
  var Si = { myPick: "\u05D4\u05D1\u05D7\u05D9\u05E8\u05D4 \u05E9\u05DC\u05D9", recommended: "\u05DE\u05D5\u05DE\u05DC\u05E5", rangeLegend: "\u05DE\u05D9\u05E0\u05D9\u05DE\u05D5\u05DD \xB7 \u05E2\u05DB\u05E9\u05D9\u05D5 \xB7 \u05DE\u05E7\u05E1\u05D9\u05DE\u05D5\u05DD", noPhoto: "\u05D0\u05D9\u05DF \u05EA\u05DE\u05D5\u05E0\u05D4", noData: "\u05D0\u05D9\u05DF \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05DC\u05D4\u05E6\u05D2\u05D4.", noMatches: "\u05D0\u05D9\u05DF \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA.", chartData: "\u05D4\u05E6\u05D2\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05D4\u05EA\u05E8\u05E9\u05D9\u05DD", observation: "\u05DE\u05D3\u05D9\u05D3\u05D4", observationNumber: (e2) => `\u05DE\u05D3\u05D9\u05D3\u05D4 ${e2}`, value: "\u05E2\u05E8\u05DA", noObservation: "\u05D0\u05D9\u05DF \u05DE\u05D3\u05D9\u05D3\u05D4", attribute: "\u05DE\u05D0\u05E4\u05D9\u05D9\u05DF", price: "\u05DE\u05D7\u05D9\u05E8", was: ", \u05D1\u05DE\u05E7\u05D5\u05DD ", close: "\u05E1\u05D2\u05D9\u05E8\u05D4", previousPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05E7\u05D5\u05D3\u05DE\u05EA", nextPhoto: "\u05D4\u05EA\u05DE\u05D5\u05E0\u05D4 \u05D4\u05D1\u05D0\u05D4", photoCount: (e2, t) => `${e2} \u05DE\u05EA\u05D5\u05DA ${t}`, photosOf: (e2) => `\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC ${e2}`, fullScreen: (e2) => `${e2}, \u05DE\u05E1\u05DA \u05DE\u05DC\u05D0`, view: (e2) => `\u05D4\u05E6\u05D2\u05EA ${e2}`, viewAt: (e2) => `\u05DC\u05E6\u05E4\u05D9\u05D9\u05D4 \u05D1-${e2}`, buy: "\u05D1\u05D5\u05D0\u05D5 \u05E0\u05E7\u05E0\u05D4 \u05D0\u05EA \u05D6\u05D4", buyShort: "\u05DC\u05E7\u05E0\u05D5\u05EA", sending: "\u05E9\u05D5\u05DC\u05D7\u2026", sentToInstinct: "\u05E0\u05E9\u05DC\u05D7 \u05DC-Instinct", sent: "\u05E0\u05E9\u05DC\u05D7", soldOut: "\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9", retry: "\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1", copy: "\u05D4\u05E2\u05EA\u05E7\u05D4", copied: "\u05D4\u05D5\u05E2\u05EA\u05E7", copyFailed: "\u05D4\u05D4\u05E2\u05EA\u05E7\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4", choose: (e2) => `\u05D1\u05D7\u05E8\u05D5 ${e2}`, chooseToCheckStock: (e2) => `\u05D1\u05D7\u05E8\u05D5 ${e2} \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DE\u05DC\u05D0\u05D9`, soldOutIn: (e2) => `\u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9 \u05D1-${e2}`, onlyLeftIn: (e2, t) => `\u05E0\u05E9\u05D0\u05E8\u05D5 \u05E8\u05E7 ${e2} \u05D1-${t}`, inStockIn: (e2) => `\u05D1\u05DE\u05DC\u05D0\u05D9 \u05D1-${e2}`, inStock: (e2) => `${e2} \u05D1\u05DE\u05DC\u05D0\u05D9`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\u05D0\u05D6\u05DC\u05D5" : "\u05D0\u05D6\u05DC"}`, valueSoldOut: (e2, t) => `${e2}, \u05D0\u05D6\u05DC \u05DE\u05D4\u05DE\u05DC\u05D0\u05D9${t ? ` \u05D1-${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \u05D1-${t}`, andMore: (e2) => ` \u05D5\u05E2\u05D5\u05D3 ${e2}`, loadingState: "\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05D4 \u05E9\u05E0\u05E9\u05DE\u05E8\u2026", savingState: "\u05E9\u05D5\u05DE\u05E8\u2026", savedState: "\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05D6\u05D4", unsavedState: "\u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8. \u05D4\u05E9\u05D9\u05E0\u05D5\u05D9\u05D9\u05DD \u05E0\u05E9\u05D0\u05E8\u05D9\u05DD \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4-File \u05E4\u05EA\u05D5\u05D7.", wakeAccepted: "\u05E0\u05E9\u05DC\u05D7 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA", wakeWait: (e2) => `\u05D9\u05E9 \u05DC\u05D4\u05DE\u05EA\u05D9\u05DF ${e2} \u05E9\u05E0\u05D9\u05D5\u05EA \u05D5\u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1.`, wakeRetryNow: "\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05E2\u05DB\u05E9\u05D9\u05D5.", wakeUnconfirmed: "\u05D4\u05DE\u05E1\u05D9\u05E8\u05D4 \u05DC\u05D0 \u05D0\u05D5\u05E9\u05E8\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1 \u05DB\u05D3\u05D9 \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D1\u05DC\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD.", wakeForbidden: "\u05D9\u05E9 \u05DC\u05D4\u05EA\u05D7\u05D1\u05E8 \u05DB\u05D1\u05E2\u05DC\u05D9\u05DD \u05E9\u05DC \u05D4-File \u05DB\u05D3\u05D9 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D6\u05D4 \u05DC\u05E1\u05D5\u05DB\u05DF \u05E9\u05DC\u05DA.", wakeCanceled: "\u05D4\u05D1\u05E7\u05E9\u05D4 \u05D1\u05D5\u05D8\u05DC\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D1\u05E7\u05E9\u05D4 \u05D7\u05D3\u05E9\u05D4.", wakeFailed: "\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D1\u05E7\u05E9\u05D4.", wakeUnavailable: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D4\u05E1\u05D5\u05DB\u05DF \u05DC\u05D0 \u05D6\u05DE\u05D9\u05E0\u05D5\u05EA \u05DB\u05D0\u05DF.", listAdd: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D9\u05D8", listItem: "\u05E4\u05E8\u05D9\u05D8", listDetail: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05E4\u05E8\u05D8", listNote: "\u05D4\u05D5\u05E1\u05E4\u05EA \u05D4\u05E2\u05E8\u05D4", listMore: "\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA", listDelete: "\u05DE\u05D7\u05D9\u05E7\u05D4", listOpenLink: "\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8", listEdit: (e2) => `\u05E2\u05E8\u05D9\u05DB\u05EA ${e2}`, locale: "he" };
  var gl = { myPick: "\u0627\u062E\u062A\u064A\u0627\u0631\u064A", recommended: "\u0645\u0648\u0635\u0649 \u0628\u0647", rangeLegend: "\u0627\u0644\u0623\u062F\u0646\u0649 \xB7 \u0627\u0644\u062D\u0627\u0644\u064A \xB7 \u0627\u0644\u0623\u0639\u0644\u0649", noPhoto: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629", noData: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0639\u0631\u0636\u0647\u0627.", noMatches: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C.", chartData: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645", observation: "\u0642\u064A\u0627\u0633", observationNumber: (e2) => `\u0627\u0644\u0642\u064A\u0627\u0633 ${e2}`, value: "\u0627\u0644\u0642\u064A\u0645\u0629", noObservation: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0642\u064A\u0627\u0633", attribute: "\u0627\u0644\u062E\u0627\u0635\u064A\u0629", price: "\u0627\u0644\u0633\u0639\u0631", was: "\u060C \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 ", close: "\u0625\u063A\u0644\u0627\u0642", previousPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629", nextPhoto: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629", photoCount: (e2, t) => `${e2} \u0645\u0646 ${t}`, photosOf: (e2) => `\u0635\u0648\u0631 ${e2}`, fullScreen: (e2) => `${e2}\u060C \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629`, view: (e2) => `\u0639\u0631\u0636 ${e2}`, viewAt: (e2) => `\u0639\u0631\u0636 \u0644\u062F\u0649 ${e2}`, buy: "\u0644\u0646\u0634\u062A\u0631\u0650 \u0647\u0630\u0627", buyShort: "\u0634\u0631\u0627\u0621", sending: "\u062C\u0627\u0631\u064D \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026", sentToInstinct: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 Instinct", sent: "\u0623\u064F\u0631\u0633\u0644", soldOut: "\u0646\u0641\u062F", retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629", copy: "\u0646\u0633\u062E", copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E", copyFailed: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E", choose: (e2) => `\u0627\u062E\u062A\u0631 ${e2}`, chooseToCheckStock: (e2) => `\u0627\u062E\u062A\u0631 ${e2} \u0644\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u0648\u0641\u0631`, soldOutIn: (e2) => `\u0646\u0641\u062F \u0641\u064A ${e2}`, onlyLeftIn: (e2, t) => `\u0628\u0642\u064A ${e2} \u0641\u0642\u0637 \u0641\u064A ${t}`, inStockIn: (e2) => `\u0645\u062A\u0648\u0641\u0631 \u0641\u064A ${e2}`, inStock: (e2) => `${e2} \u0645\u062A\u0648\u0641\u0631`, valuesSoldOut: (e2) => `${e2.join(", ")} ${e2.length > 1 ? "\u0646\u0641\u062F\u062A" : "\u0646\u0641\u062F"}`, valueSoldOut: (e2, t) => `${e2}\u060C \u0646\u0641\u062F${t ? ` \u0641\u064A ${t}` : ""}`, plural: ae2, optionIn: (e2, t) => `${e2} \u0641\u064A ${t}`, andMore: (e2) => ` \u0648${e2} \u0623\u062E\u0631\u0649`, loadingState: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629\u2026", savingState: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026", savedState: "\u0645\u062D\u0641\u0648\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632", unsavedState: "\u063A\u064A\u0631 \u0645\u062D\u0641\u0648\u0638. \u062A\u0628\u0642\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u0627 \u062F\u0627\u0645 \u0647\u0630\u0627 \u0627\u0644\u0640 File \u0645\u0641\u062A\u0648\u062D\u064B\u0627 \u0641\u0642\u0637.", wakeAccepted: "\u0623\u064F\u0631\u0633\u0644 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643", wakeWait: (e2) => `\u0627\u0646\u062A\u0638\u0631 ${e2} \u062B\u0627\u0646\u064A\u0629\u060C \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.`, wakeRetryNow: "\u064A\u0645\u0643\u0646\u0643 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u0622\u0646.", wakeUnconfirmed: "\u0644\u0645 \u064A\u062A\u0623\u0643\u062F \u0627\u0644\u062A\u0633\u0644\u064A\u0645. \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0644\u062A\u062D\u0642\u0642 \u062F\u0648\u0646 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0645\u0631\u062A\u064A\u0646.", wakeForbidden: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0635\u0641\u062A\u0643 \u0645\u0627\u0644\u0643 \u0627\u0644\u0640 File \u0644\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0625\u0644\u0649 \u0648\u0643\u064A\u0644\u0643.", wakeCanceled: "\u0623\u064F\u0644\u063A\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u064A\u0645\u0643\u0646\u0643 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062C\u062F\u064A\u062F.", wakeFailed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628.", wakeUnavailable: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0648\u0643\u064A\u0644 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627.", listAdd: "\u0625\u0636\u0627\u0641\u0629 \u0639\u0646\u0635\u0631", listItem: "\u0639\u0646\u0635\u0631", listDetail: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0641\u0635\u064A\u0644", listNote: "\u0625\u0636\u0627\u0641\u0629 \u0645\u0644\u0627\u062D\u0638\u0629", listMore: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0623\u062E\u0631\u0649", listDelete: "\u062D\u0630\u0641", listOpenLink: "\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637", listEdit: (e2) => `\u062A\u0639\u062F\u064A\u0644 ${e2}`, locale: "ar" };
  var vl = new Map(Object.entries({ en: gn, es: sl, fr: ll, de: cl, it: ul, pt: dl, ca: pl, nl: fl, ro: ml, ru: hl, he: Si, iw: Si, ar: gl }));
  var rt2 = (0, import_react4.createContext)(gn);
  function R2() {
    return (0, import_react4.useContext)(rt2);
  }
  var xl = "root";
  var wl = "Region";
  var It = "Collection";
  var Ft = "Item";
  function Pi() {
    return { values: {}, nodes: { [xl]: { type: wl, props: {}, children: [] } } };
  }
  function kl(e2, t) {
    return Object.keys(e2.nodes).find((n) => e2.nodes[n].children.includes(t));
  }
  function Ri(e2, t) {
    let n = e2[t];
    delete e2[t];
    for (let r of n.children) Ri(e2, r);
  }
  function Vt(e2, t) {
    if (t.op === "set") return { ...e2, values: { ...e2.values, [t.key]: t.value } };
    if (t.op === "add") {
      if (e2.nodes[t.id]) return e2;
      let o = { ...e2.nodes, [t.id]: { type: t.type, props: t.props ?? {}, children: [] } };
      if (!t.parent) return { ...e2, nodes: o };
      let i = e2.nodes[t.parent], a = t.after ? i.children.indexOf(t.after) + 1 : i.children.length;
      return o[t.parent] = { ...i, children: [...i.children.slice(0, a), t.id, ...i.children.slice(a)] }, { ...e2, nodes: o };
    }
    if (t.op === "update") {
      let o = { ...e2.nodes[t.id].props };
      for (let [i, a] of Object.entries(t.props)) a === null ? delete o[i] : o[i] = a;
      return { ...e2, nodes: { ...e2.nodes, [t.id]: { ...e2.nodes[t.id], props: o } } };
    }
    if (!e2.nodes[t.id]) return e2;
    let n = { ...e2.nodes }, r = kl(e2, t.id);
    return r && (n[r] = { ...n[r], children: n[r].children.filter((o) => o !== t.id) }), Ri(n, t.id), { ...e2, nodes: n };
  }
  function He2(e2, t) {
    return e2 == null || t == null ? NaN : e2 < t ? -1 : e2 > t ? 1 : e2 >= t ? 0 : NaN;
  }
  function hr(e2, t) {
    return e2 == null || t == null ? NaN : t < e2 ? -1 : t > e2 ? 1 : t >= e2 ? 0 : NaN;
  }
  function wn(e2) {
    let t, n, r;
    e2.length !== 2 ? (t = He2, n = (s, l2) => He2(e2(s), l2), r = (s, l2) => e2(s) - l2) : (t = e2 === He2 || e2 === hr ? e2 : Ll, n = e2, r = e2);
    function o(s, l2, c = 0, u = s.length) {
      if (c < u) {
        if (t(l2, l2) !== 0) return u;
        do {
          let d = c + u >>> 1;
          n(s[d], l2) < 0 ? c = d + 1 : u = d;
        } while (c < u);
      }
      return c;
    }
    function i(s, l2, c = 0, u = s.length) {
      if (c < u) {
        if (t(l2, l2) !== 0) return u;
        do {
          let d = c + u >>> 1;
          n(s[d], l2) <= 0 ? c = d + 1 : u = d;
        } while (c < u);
      }
      return c;
    }
    function a(s, l2, c = 0, u = s.length) {
      let d = o(s, l2, c, u - 1);
      return d > c && r(s[d - 1], l2) > -r(s[d], l2) ? d - 1 : d;
    }
    return { left: o, center: a, right: i };
  }
  function Ll() {
    return 0;
  }
  function gr(e2) {
    return e2 === null ? NaN : +e2;
  }
  var Ti = wn(He2);
  var $i = Ti.right;
  var Ml = Ti.left;
  var Sl = wn(gr).center;
  var vr = $i;
  var it2 = class extends Map {
    constructor(t, n = Pl) {
      if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null) for (let [r, o] of t) this.set(r, o);
    }
    get(t) {
      return super.get(Oi(this, t));
    }
    has(t) {
      return super.has(Oi(this, t));
    }
    set(t, n) {
      return super.set(Cl(this, t), n);
    }
    delete(t) {
      return super.delete(Nl(this, t));
    }
  };
  function Oi({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) ? e2.get(r) : n;
  }
  function Cl({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) ? e2.get(r) : (e2.set(r, n), n);
  }
  function Nl({ _intern: e2, _key: t }, n) {
    let r = t(n);
    return e2.has(r) && (n = e2.get(r), e2.delete(r)), n;
  }
  function Pl(e2) {
    return e2 !== null && typeof e2 == "object" ? e2.valueOf() : e2;
  }
  var br = Math.sqrt(50);
  var yr = Math.sqrt(10);
  var xr = Math.sqrt(2);
  function kn(e2, t, n) {
    var r, o = -1, i, a, s;
    if (t = +t, e2 = +e2, n = +n, e2 === t && n > 0) return [e2];
    if ((r = t < e2) && (i = e2, e2 = t, t = i), (s = Ln(e2, t, n)) === 0 || !isFinite(s)) return [];
    if (s > 0) {
      let l2 = Math.round(e2 / s), c = Math.round(t / s);
      for (l2 * s < e2 && ++l2, c * s > t && --c, a = new Array(i = c - l2 + 1); ++o < i; ) a[o] = (l2 + o) * s;
    } else {
      s = -s;
      let l2 = Math.round(e2 * s), c = Math.round(t * s);
      for (l2 / s < e2 && ++l2, c / s > t && --c, a = new Array(i = c - l2 + 1); ++o < i; ) a[o] = (l2 + o) / s;
    }
    return r && a.reverse(), a;
  }
  function Ln(e2, t, n) {
    var r = (t - e2) / Math.max(0, n), o = Math.floor(Math.log(r) / Math.LN10), i = r / Math.pow(10, o);
    return o >= 0 ? (i >= br ? 10 : i >= yr ? 5 : i >= xr ? 2 : 1) * Math.pow(10, o) : -Math.pow(10, -o) / (i >= br ? 10 : i >= yr ? 5 : i >= xr ? 2 : 1);
  }
  function wr(e2, t, n) {
    var r = Math.abs(t - e2) / Math.max(0, n), o = Math.pow(10, Math.floor(Math.log(r) / Math.LN10)), i = r / o;
    return i >= br ? o *= 10 : i >= yr ? o *= 5 : i >= xr && (o *= 2), t < e2 ? -o : o;
  }
  function Mn(e2, t, n) {
    e2 = +e2, t = +t, n = (o = arguments.length) < 2 ? (t = e2, e2 = 0, 1) : o < 3 ? 1 : +n;
    for (var r = -1, o = Math.max(0, Math.ceil((t - e2) / n)) | 0, i = new Array(o); ++r < o; ) i[r] = e2 + r * n;
    return i;
  }
  function at2(e2, t) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(e2);
        break;
      default:
        this.range(t).domain(e2);
        break;
    }
    return this;
  }
  var Ei = /* @__PURE__ */ Symbol("implicit");
  function Sn() {
    var e2 = new it2(), t = [], n = [], r = Ei;
    function o(i) {
      let a = e2.get(i);
      if (a === void 0) {
        if (r !== Ei) return r;
        e2.set(i, a = t.push(i) - 1);
      }
      return n[a % n.length];
    }
    return o.domain = function(i) {
      if (!arguments.length) return t.slice();
      t = [], e2 = new it2();
      for (let a of i) e2.has(a) || e2.set(a, t.push(a) - 1);
      return o;
    }, o.range = function(i) {
      return arguments.length ? (n = Array.from(i), o) : n.slice();
    }, o.unknown = function(i) {
      return arguments.length ? (r = i, o) : r;
    }, o.copy = function() {
      return Sn(t, n).unknown(r);
    }, at2.apply(o, arguments), o;
  }
  function Ht() {
    var e2 = Sn().unknown(void 0), t = e2.domain, n = e2.range, r = 0, o = 1, i, a, s = false, l2 = 0, c = 0, u = 0.5;
    delete e2.unknown;
    function d() {
      var p = t().length, f2 = o < r, g = f2 ? o : r, b = f2 ? r : o;
      i = (b - g) / Math.max(1, p - l2 + c * 2), s && (i = Math.floor(i)), g += (b - g - i * (p - l2)) * u, a = i * (1 - l2), s && (g = Math.round(g), a = Math.round(a));
      var m = Mn(p).map(function(v) {
        return g + i * v;
      });
      return n(f2 ? m.reverse() : m);
    }
    return e2.domain = function(p) {
      return arguments.length ? (t(p), d()) : t();
    }, e2.range = function(p) {
      return arguments.length ? ([r, o] = p, r = +r, o = +o, d()) : [r, o];
    }, e2.rangeRound = function(p) {
      return [r, o] = p, r = +r, o = +o, s = true, d();
    }, e2.bandwidth = function() {
      return a;
    }, e2.step = function() {
      return i;
    }, e2.round = function(p) {
      return arguments.length ? (s = !!p, d()) : s;
    }, e2.padding = function(p) {
      return arguments.length ? (l2 = Math.min(1, c = +p), d()) : l2;
    }, e2.paddingInner = function(p) {
      return arguments.length ? (l2 = Math.min(1, p), d()) : l2;
    }, e2.paddingOuter = function(p) {
      return arguments.length ? (c = +p, d()) : c;
    }, e2.align = function(p) {
      return arguments.length ? (u = Math.max(0, Math.min(1, p)), d()) : u;
    }, e2.copy = function() {
      return Ht(t(), [r, o]).round(s).paddingInner(l2).paddingOuter(c).align(u);
    }, at2.apply(d(), arguments);
  }
  function ve2(e2, t, n) {
    e2.prototype = t.prototype = n, n.constructor = e2;
  }
  function Me2(e2, t) {
    var n = Object.create(e2.prototype);
    for (var r in t) n[r] = t[r];
    return n;
  }
  function de2() {
  }
  var Se2 = 0.7;
  var ze2 = 1 / Se2;
  var st2 = "\\s*([+-]?\\d+)\\s*";
  var Bt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
  var ue2 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
  var Rl = /^#([0-9a-f]{3,8})$/;
  var Tl = new RegExp(`^rgb\\(${st2},${st2},${st2}\\)$`);
  var $l = new RegExp(`^rgb\\(${ue2},${ue2},${ue2}\\)$`);
  var Ol = new RegExp(`^rgba\\(${st2},${st2},${st2},${Bt}\\)$`);
  var El = new RegExp(`^rgba\\(${ue2},${ue2},${ue2},${Bt}\\)$`);
  var Al = new RegExp(`^hsl\\(${Bt},${ue2},${ue2}\\)$`);
  var Dl = new RegExp(`^hsla\\(${Bt},${ue2},${ue2},${Bt}\\)$`);
  var Ai = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
  ve2(de2, Ce2, { copy(e2) {
    return Object.assign(new this.constructor(), this, e2);
  }, displayable() {
    return this.rgb().displayable();
  }, hex: Di, formatHex: Di, formatHex8: Il, formatHsl: Fl, formatRgb: Ii, toString: Ii });
  function Di() {
    return this.rgb().formatHex();
  }
  function Il() {
    return this.rgb().formatHex8();
  }
  function Fl() {
    return zi(this).formatHsl();
  }
  function Ii() {
    return this.rgb().formatRgb();
  }
  function Ce2(e2) {
    var t, n;
    return e2 = (e2 + "").trim().toLowerCase(), (t = Rl.exec(e2)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Fi(t) : n === 3 ? new Z(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Cn(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Cn(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Tl.exec(e2)) ? new Z(t[1], t[2], t[3], 1) : (t = $l.exec(e2)) ? new Z(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Ol.exec(e2)) ? Cn(t[1], t[2], t[3], t[4]) : (t = El.exec(e2)) ? Cn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Al.exec(e2)) ? Bi(t[1], t[2] / 100, t[3] / 100, 1) : (t = Dl.exec(e2)) ? Bi(t[1], t[2] / 100, t[3] / 100, t[4]) : Ai.hasOwnProperty(e2) ? Fi(Ai[e2]) : e2 === "transparent" ? new Z(NaN, NaN, NaN, 0) : null;
  }
  function Fi(e2) {
    return new Z(e2 >> 16 & 255, e2 >> 8 & 255, e2 & 255, 1);
  }
  function Cn(e2, t, n, r) {
    return r <= 0 && (e2 = t = n = NaN), new Z(e2, t, n, r);
  }
  function _t(e2) {
    return e2 instanceof de2 || (e2 = Ce2(e2)), e2 ? (e2 = e2.rgb(), new Z(e2.r, e2.g, e2.b, e2.opacity)) : new Z();
  }
  function lt2(e2, t, n, r) {
    return arguments.length === 1 ? _t(e2) : new Z(e2, t, n, r ?? 1);
  }
  function Z(e2, t, n, r) {
    this.r = +e2, this.g = +t, this.b = +n, this.opacity = +r;
  }
  ve2(Z, lt2, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new Z(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new Z(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, rgb() {
    return this;
  }, clamp() {
    return new Z(_e2(this.r), _e2(this.g), _e2(this.b), Pn(this.opacity));
  }, displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  }, hex: Vi, formatHex: Vi, formatHex8: Vl, formatRgb: Hi, toString: Hi }));
  function Vi() {
    return `#${Be2(this.r)}${Be2(this.g)}${Be2(this.b)}`;
  }
  function Vl() {
    return `#${Be2(this.r)}${Be2(this.g)}${Be2(this.b)}${Be2((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function Hi() {
    let e2 = Pn(this.opacity);
    return `${e2 === 1 ? "rgb(" : "rgba("}${_e2(this.r)}, ${_e2(this.g)}, ${_e2(this.b)}${e2 === 1 ? ")" : `, ${e2})`}`;
  }
  function Pn(e2) {
    return isNaN(e2) ? 1 : Math.max(0, Math.min(1, e2));
  }
  function _e2(e2) {
    return Math.max(0, Math.min(255, Math.round(e2) || 0));
  }
  function Be2(e2) {
    return e2 = _e2(e2), (e2 < 16 ? "0" : "") + e2.toString(16);
  }
  function Bi(e2, t, n, r) {
    return r <= 0 ? e2 = t = n = NaN : n <= 0 || n >= 1 ? e2 = t = NaN : t <= 0 && (e2 = NaN), new se2(e2, t, n, r);
  }
  function zi(e2) {
    if (e2 instanceof se2) return new se2(e2.h, e2.s, e2.l, e2.opacity);
    if (e2 instanceof de2 || (e2 = Ce2(e2)), !e2) return new se2();
    if (e2 instanceof se2) return e2;
    e2 = e2.rgb();
    var t = e2.r / 255, n = e2.g / 255, r = e2.b / 255, o = Math.min(t, n, r), i = Math.max(t, n, r), a = NaN, s = i - o, l2 = (i + o) / 2;
    return s ? (t === i ? a = (n - r) / s + (n < r) * 6 : n === i ? a = (r - t) / s + 2 : a = (t - n) / s + 4, s /= l2 < 0.5 ? i + o : 2 - i - o, a *= 60) : s = l2 > 0 && l2 < 1 ? 0 : a, new se2(a, s, l2, e2.opacity);
  }
  function zt(e2, t, n, r) {
    return arguments.length === 1 ? zi(e2) : new se2(e2, t, n, r ?? 1);
  }
  function se2(e2, t, n, r) {
    this.h = +e2, this.s = +t, this.l = +n, this.opacity = +r;
  }
  ve2(se2, zt, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new se2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new se2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = this.h % 360 + (this.h < 0) * 360, t = isNaN(e2) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < 0.5 ? n : 1 - n) * t, o = 2 * n - r;
    return new Z(kr(e2 >= 240 ? e2 - 240 : e2 + 120, o, r), kr(e2, o, r), kr(e2 < 120 ? e2 + 240 : e2 - 120, o, r), this.opacity);
  }, clamp() {
    return new se2(_i(this.h), Nn(this.s), Nn(this.l), Pn(this.opacity));
  }, displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  }, formatHsl() {
    let e2 = Pn(this.opacity);
    return `${e2 === 1 ? "hsl(" : "hsla("}${_i(this.h)}, ${Nn(this.s) * 100}%, ${Nn(this.l) * 100}%${e2 === 1 ? ")" : `, ${e2})`}`;
  } }));
  function _i(e2) {
    return e2 = (e2 || 0) % 360, e2 < 0 ? e2 + 360 : e2;
  }
  function Nn(e2) {
    return Math.max(0, Math.min(1, e2 || 0));
  }
  function kr(e2, t, n) {
    return (e2 < 60 ? t + (n - t) * e2 / 60 : e2 < 180 ? n : e2 < 240 ? t + (n - t) * (240 - e2) / 60 : t) * 255;
  }
  var Rn = Math.PI / 180;
  var Tn = 180 / Math.PI;
  var $n = 18;
  var qi = 0.96422;
  var Wi = 1;
  var Ui = 0.82521;
  var ji = 4 / 29;
  var ct2 = 6 / 29;
  var Zi = 3 * ct2 * ct2;
  var Hl = ct2 * ct2 * ct2;
  function Ki(e2) {
    if (e2 instanceof pe2) return new pe2(e2.l, e2.a, e2.b, e2.opacity);
    if (e2 instanceof be2) return Gi(e2);
    e2 instanceof Z || (e2 = _t(e2));
    var t = Cr(e2.r), n = Cr(e2.g), r = Cr(e2.b), o = Lr((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / Wi), i, a;
    return t === n && n === r ? i = a = o : (i = Lr((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / qi), a = Lr((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / Ui)), new pe2(116 * o - 16, 500 * (i - o), 200 * (o - a), e2.opacity);
  }
  function ut2(e2, t, n, r) {
    return arguments.length === 1 ? Ki(e2) : new pe2(e2, t, n, r ?? 1);
  }
  function pe2(e2, t, n, r) {
    this.l = +e2, this.a = +t, this.b = +n, this.opacity = +r;
  }
  ve2(pe2, ut2, Me2(de2, { brighter(e2) {
    return new pe2(this.l + $n * (e2 ?? 1), this.a, this.b, this.opacity);
  }, darker(e2) {
    return new pe2(this.l - $n * (e2 ?? 1), this.a, this.b, this.opacity);
  }, rgb() {
    var e2 = (this.l + 16) / 116, t = isNaN(this.a) ? e2 : e2 + this.a / 500, n = isNaN(this.b) ? e2 : e2 - this.b / 200;
    return t = qi * Mr(t), e2 = Wi * Mr(e2), n = Ui * Mr(n), new Z(Sr(3.1338561 * t - 1.6168667 * e2 - 0.4906146 * n), Sr(-0.9787684 * t + 1.9161415 * e2 + 0.033454 * n), Sr(0.0719453 * t - 0.2289914 * e2 + 1.4052427 * n), this.opacity);
  } }));
  function Lr(e2) {
    return e2 > Hl ? Math.pow(e2, 1 / 3) : e2 / Zi + ji;
  }
  function Mr(e2) {
    return e2 > ct2 ? e2 * e2 * e2 : Zi * (e2 - ji);
  }
  function Sr(e2) {
    return 255 * (e2 <= 31308e-7 ? 12.92 * e2 : 1.055 * Math.pow(e2, 1 / 2.4) - 0.055);
  }
  function Cr(e2) {
    return (e2 /= 255) <= 0.04045 ? e2 / 12.92 : Math.pow((e2 + 0.055) / 1.055, 2.4);
  }
  function Bl(e2) {
    if (e2 instanceof be2) return new be2(e2.h, e2.c, e2.l, e2.opacity);
    if (e2 instanceof pe2 || (e2 = Ki(e2)), e2.a === 0 && e2.b === 0) return new be2(NaN, 0 < e2.l && e2.l < 100 ? 0 : NaN, e2.l, e2.opacity);
    var t = Math.atan2(e2.b, e2.a) * Tn;
    return new be2(t < 0 ? t + 360 : t, Math.sqrt(e2.a * e2.a + e2.b * e2.b), e2.l, e2.opacity);
  }
  function qt(e2, t, n, r) {
    return arguments.length === 1 ? Bl(e2) : new be2(e2, t, n, r ?? 1);
  }
  function be2(e2, t, n, r) {
    this.h = +e2, this.c = +t, this.l = +n, this.opacity = +r;
  }
  function Gi(e2) {
    if (isNaN(e2.h)) return new pe2(e2.l, 0, 0, e2.opacity);
    var t = e2.h * Rn;
    return new pe2(e2.l, Math.cos(t) * e2.c, Math.sin(t) * e2.c, e2.opacity);
  }
  ve2(be2, qt, Me2(de2, { brighter(e2) {
    return new be2(this.h, this.c, this.l + $n * (e2 ?? 1), this.opacity);
  }, darker(e2) {
    return new be2(this.h, this.c, this.l - $n * (e2 ?? 1), this.opacity);
  }, rgb() {
    return Gi(this).rgb();
  } }));
  var Qi = -0.14861;
  var Nr = 1.78277;
  var Pr = -0.29227;
  var On = -0.90649;
  var Wt = 1.97294;
  var Yi = Wt * On;
  var Xi = Wt * Nr;
  var Ji = Nr * Pr - On * Qi;
  function _l(e2) {
    if (e2 instanceof qe2) return new qe2(e2.h, e2.s, e2.l, e2.opacity);
    e2 instanceof Z || (e2 = _t(e2));
    var t = e2.r / 255, n = e2.g / 255, r = e2.b / 255, o = (Ji * r + Yi * t - Xi * n) / (Ji + Yi - Xi), i = r - o, a = (Wt * (n - o) - Pr * i) / On, s = Math.sqrt(a * a + i * i) / (Wt * o * (1 - o)), l2 = s ? Math.atan2(a, i) * Tn - 120 : NaN;
    return new qe2(l2 < 0 ? l2 + 360 : l2, s, o, e2.opacity);
  }
  function dt2(e2, t, n, r) {
    return arguments.length === 1 ? _l(e2) : new qe2(e2, t, n, r ?? 1);
  }
  function qe2(e2, t, n, r) {
    this.h = +e2, this.s = +t, this.l = +n, this.opacity = +r;
  }
  ve2(qe2, dt2, Me2(de2, { brighter(e2) {
    return e2 = e2 == null ? ze2 : Math.pow(ze2, e2), new qe2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? Se2 : Math.pow(Se2, e2), new qe2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = isNaN(this.h) ? 0 : (this.h + 120) * Rn, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e2), o = Math.sin(e2);
    return new Z(255 * (t + n * (Qi * r + Nr * o)), 255 * (t + n * (Pr * r + On * o)), 255 * (t + n * (Wt * r)), this.opacity);
  } }));
  function Rr(e2, t, n, r, o) {
    var i = e2 * e2, a = i * e2;
    return ((1 - 3 * e2 + 3 * i - a) * t + (4 - 6 * i + 3 * a) * n + (1 + 3 * e2 + 3 * i - 3 * a) * r + a * o) / 6;
  }
  function ea(e2) {
    var t = e2.length - 1;
    return function(n) {
      var r = n <= 0 ? n = 0 : n >= 1 ? (n = 1, t - 1) : Math.floor(n * t), o = e2[r], i = e2[r + 1], a = r > 0 ? e2[r - 1] : 2 * o - i, s = r < t - 1 ? e2[r + 2] : 2 * i - o;
      return Rr((n - r / t) * t, a, o, i, s);
    };
  }
  function ta(e2) {
    var t = e2.length;
    return function(n) {
      var r = Math.floor(((n %= 1) < 0 ? ++n : n) * t), o = e2[(r + t - 1) % t], i = e2[r % t], a = e2[(r + 1) % t], s = e2[(r + 2) % t];
      return Rr((n - r / t) * t, o, i, a, s);
    };
  }
  var pt2 = (e2) => () => e2;
  function na(e2, t) {
    return function(n) {
      return e2 + n * t;
    };
  }
  function zl(e2, t, n) {
    return e2 = Math.pow(e2, n), t = Math.pow(t, n) - e2, n = 1 / n, function(r) {
      return Math.pow(e2 + r * t, n);
    };
  }
  function ft2(e2, t) {
    var n = t - e2;
    return n ? na(e2, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : pt2(isNaN(e2) ? t : e2);
  }
  function ra(e2) {
    return (e2 = +e2) == 1 ? _ : function(t, n) {
      return n - t ? zl(t, n, e2) : pt2(isNaN(t) ? n : t);
    };
  }
  function _(e2, t) {
    var n = t - e2;
    return n ? na(e2, n) : pt2(isNaN(e2) ? t : e2);
  }
  var mt2 = (function e(t) {
    var n = ra(t);
    function r(o, i) {
      var a = n((o = lt2(o)).r, (i = lt2(i)).r), s = n(o.g, i.g), l2 = n(o.b, i.b), c = _(o.opacity, i.opacity);
      return function(u) {
        return o.r = a(u), o.g = s(u), o.b = l2(u), o.opacity = c(u), o + "";
      };
    }
    return r.gamma = e, r;
  })(1);
  function oa(e2) {
    return function(t) {
      var n = t.length, r = new Array(n), o = new Array(n), i = new Array(n), a, s;
      for (a = 0; a < n; ++a) s = lt2(t[a]), r[a] = s.r || 0, o[a] = s.g || 0, i[a] = s.b || 0;
      return r = e2(r), o = e2(o), i = e2(i), s.opacity = 1, function(l2) {
        return s.r = r(l2), s.g = o(l2), s.b = i(l2), s + "";
      };
    };
  }
  var ql = oa(ea);
  var Wl = oa(ta);
  function ia(e2, t) {
    t || (t = []);
    var n = e2 ? Math.min(t.length, e2.length) : 0, r = t.slice(), o;
    return function(i) {
      for (o = 0; o < n; ++o) r[o] = e2[o] * (1 - i) + t[o] * i;
      return r;
    };
  }
  function aa(e2) {
    return ArrayBuffer.isView(e2) && !(e2 instanceof DataView);
  }
  function sa(e2, t) {
    var n = t ? t.length : 0, r = e2 ? Math.min(n, e2.length) : 0, o = new Array(r), i = new Array(n), a;
    for (a = 0; a < r; ++a) o[a] = We2(e2[a], t[a]);
    for (; a < n; ++a) i[a] = t[a];
    return function(s) {
      for (a = 0; a < r; ++a) i[a] = o[a](s);
      return i;
    };
  }
  function la(e2, t) {
    var n = /* @__PURE__ */ new Date();
    return e2 = +e2, t = +t, function(r) {
      return n.setTime(e2 * (1 - r) + t * r), n;
    };
  }
  function Ne2(e2, t) {
    return e2 = +e2, t = +t, function(n) {
      return e2 * (1 - n) + t * n;
    };
  }
  function ca(e2, t) {
    var n = {}, r = {}, o;
    (e2 === null || typeof e2 != "object") && (e2 = {}), (t === null || typeof t != "object") && (t = {});
    for (o in t) o in e2 ? n[o] = We2(e2[o], t[o]) : r[o] = t[o];
    return function(i) {
      for (o in n) r[o] = n[o](i);
      return r;
    };
  }
  var $r = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
  var Tr = new RegExp($r.source, "g");
  function Ul(e2) {
    return function() {
      return e2;
    };
  }
  function jl(e2) {
    return function(t) {
      return e2(t) + "";
    };
  }
  function ua(e2, t) {
    var n = $r.lastIndex = Tr.lastIndex = 0, r, o, i, a = -1, s = [], l2 = [];
    for (e2 = e2 + "", t = t + ""; (r = $r.exec(e2)) && (o = Tr.exec(t)); ) (i = o.index) > n && (i = t.slice(n, i), s[a] ? s[a] += i : s[++a] = i), (r = r[0]) === (o = o[0]) ? s[a] ? s[a] += o : s[++a] = o : (s[++a] = null, l2.push({ i: a, x: Ne2(r, o) })), n = Tr.lastIndex;
    return n < t.length && (i = t.slice(n), s[a] ? s[a] += i : s[++a] = i), s.length < 2 ? l2[0] ? jl(l2[0].x) : Ul(t) : (t = l2.length, function(c) {
      for (var u = 0, d; u < t; ++u) s[(d = l2[u]).i] = d.x(c);
      return s.join("");
    });
  }
  function We2(e2, t) {
    var n = typeof t, r;
    return t == null || n === "boolean" ? pt2(t) : (n === "number" ? Ne2 : n === "string" ? (r = Ce2(t)) ? (t = r, mt2) : ua : t instanceof Ce2 ? mt2 : t instanceof Date ? la : aa(t) ? ia : Array.isArray(t) ? sa : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? ca : Ne2)(e2, t);
  }
  function Ut(e2, t) {
    return e2 = +e2, t = +t, function(n) {
      return Math.round(e2 * (1 - n) + t * n);
    };
  }
  function da(e2) {
    return function(t, n) {
      var r = e2((t = zt(t)).h, (n = zt(n)).h), o = _(t.s, n.s), i = _(t.l, n.l), a = _(t.opacity, n.opacity);
      return function(s) {
        return t.h = r(s), t.s = o(s), t.l = i(s), t.opacity = a(s), t + "";
      };
    };
  }
  var Or = da(ft2);
  var Er = da(_);
  function En(e2, t) {
    var n = _((e2 = ut2(e2)).l, (t = ut2(t)).l), r = _(e2.a, t.a), o = _(e2.b, t.b), i = _(e2.opacity, t.opacity);
    return function(a) {
      return e2.l = n(a), e2.a = r(a), e2.b = o(a), e2.opacity = i(a), e2 + "";
    };
  }
  function pa(e2) {
    return function(t, n) {
      var r = e2((t = qt(t)).h, (n = qt(n)).h), o = _(t.c, n.c), i = _(t.l, n.l), a = _(t.opacity, n.opacity);
      return function(s) {
        return t.h = r(s), t.c = o(s), t.l = i(s), t.opacity = a(s), t + "";
      };
    };
  }
  var Ar = pa(ft2);
  var Dr = pa(_);
  function fa(e2) {
    return (function t(n) {
      n = +n;
      function r(o, i) {
        var a = e2((o = dt2(o)).h, (i = dt2(i)).h), s = _(o.s, i.s), l2 = _(o.l, i.l), c = _(o.opacity, i.opacity);
        return function(u) {
          return o.h = a(u), o.s = s(u), o.l = l2(Math.pow(u, n)), o.opacity = c(u), o + "";
        };
      }
      return r.gamma = t, r;
    })(1);
  }
  var Ir = fa(ft2);
  var Fr = fa(_);
  function Vr(e2) {
    return function() {
      return e2;
    };
  }
  function Hr(e2) {
    return +e2;
  }
  var ma = [0, 1];
  function ht2(e2) {
    return e2;
  }
  function Br(e2, t) {
    return (t -= e2 = +e2) ? function(n) {
      return (n - e2) / t;
    } : Vr(isNaN(t) ? NaN : 0.5);
  }
  function Zl(e2, t) {
    var n;
    return e2 > t && (n = e2, e2 = t, t = n), function(r) {
      return Math.max(e2, Math.min(t, r));
    };
  }
  function Kl(e2, t, n) {
    var r = e2[0], o = e2[1], i = t[0], a = t[1];
    return o < r ? (r = Br(o, r), i = n(a, i)) : (r = Br(r, o), i = n(i, a)), function(s) {
      return i(r(s));
    };
  }
  function Gl(e2, t, n) {
    var r = Math.min(e2.length, t.length) - 1, o = new Array(r), i = new Array(r), a = -1;
    for (e2[r] < e2[0] && (e2 = e2.slice().reverse(), t = t.slice().reverse()); ++a < r; ) o[a] = Br(e2[a], e2[a + 1]), i[a] = n(t[a], t[a + 1]);
    return function(s) {
      var l2 = vr(e2, s, 1, r) - 1;
      return i[l2](o[l2](s));
    };
  }
  function ha(e2, t) {
    return t.domain(e2.domain()).range(e2.range()).interpolate(e2.interpolate()).clamp(e2.clamp()).unknown(e2.unknown());
  }
  function Yl() {
    var e2 = ma, t = ma, n = We2, r, o, i, a = ht2, s, l2, c;
    function u() {
      var p = Math.min(e2.length, t.length);
      return a !== ht2 && (a = Zl(e2[0], e2[p - 1])), s = p > 2 ? Gl : Kl, l2 = c = null, d;
    }
    function d(p) {
      return p == null || isNaN(p = +p) ? i : (l2 || (l2 = s(e2.map(r), t, n)))(r(a(p)));
    }
    return d.invert = function(p) {
      return a(o((c || (c = s(t, e2.map(r), Ne2)))(p)));
    }, d.domain = function(p) {
      return arguments.length ? (e2 = Array.from(p, Hr), u()) : e2.slice();
    }, d.range = function(p) {
      return arguments.length ? (t = Array.from(p), u()) : t.slice();
    }, d.rangeRound = function(p) {
      return t = Array.from(p), n = Ut, u();
    }, d.clamp = function(p) {
      return arguments.length ? (a = p ? true : ht2, u()) : a !== ht2;
    }, d.interpolate = function(p) {
      return arguments.length ? (n = p, u()) : n;
    }, d.unknown = function(p) {
      return arguments.length ? (i = p, d) : i;
    }, function(p, f2) {
      return r = p, o = f2, u();
    };
  }
  function _r() {
    return Yl()(ht2, ht2);
  }
  function ga(e2) {
    return Math.abs(e2 = Math.round(e2)) >= 1e21 ? e2.toLocaleString("en").replace(/,/g, "") : e2.toString(10);
  }
  function Ue2(e2, t) {
    if ((n = (e2 = t ? e2.toExponential(t - 1) : e2.toExponential()).indexOf("e")) < 0) return null;
    var n, r = e2.slice(0, n);
    return [r.length > 1 ? r[0] + r.slice(2) : r, +e2.slice(n + 1)];
  }
  function fe2(e2) {
    return e2 = Ue2(Math.abs(e2)), e2 ? e2[1] : NaN;
  }
  function va(e2, t) {
    return function(n, r) {
      for (var o = n.length, i = [], a = 0, s = e2[0], l2 = 0; o > 0 && s > 0 && (l2 + s + 1 > r && (s = Math.max(1, r - l2)), i.push(n.substring(o -= s, o + s)), !((l2 += s + 1) > r)); ) s = e2[a = (a + 1) % e2.length];
      return i.reverse().join(t);
    };
  }
  function ba(e2) {
    return function(t) {
      return t.replace(/[0-9]/g, function(n) {
        return e2[+n];
      });
    };
  }
  var Xl = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function Pe2(e2) {
    if (!(t = Xl.exec(e2))) throw new Error("invalid format: " + e2);
    var t;
    return new An({ fill: t[1], align: t[2], sign: t[3], symbol: t[4], zero: t[5], width: t[6], comma: t[7], precision: t[8] && t[8].slice(1), trim: t[9], type: t[10] });
  }
  Pe2.prototype = An.prototype;
  function An(e2) {
    this.fill = e2.fill === void 0 ? " " : e2.fill + "", this.align = e2.align === void 0 ? ">" : e2.align + "", this.sign = e2.sign === void 0 ? "-" : e2.sign + "", this.symbol = e2.symbol === void 0 ? "" : e2.symbol + "", this.zero = !!e2.zero, this.width = e2.width === void 0 ? void 0 : +e2.width, this.comma = !!e2.comma, this.precision = e2.precision === void 0 ? void 0 : +e2.precision, this.trim = !!e2.trim, this.type = e2.type === void 0 ? "" : e2.type + "";
  }
  An.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function ya(e2) {
    e: for (var t = e2.length, n = 1, r = -1, o; n < t; ++n) switch (e2[n]) {
      case ".":
        r = o = n;
        break;
      case "0":
        r === 0 && (r = n), o = n;
        break;
      default:
        if (!+e2[n]) break e;
        r > 0 && (r = 0);
        break;
    }
    return r > 0 ? e2.slice(0, r) + e2.slice(o + 1) : e2;
  }
  var zr;
  function xa(e2, t) {
    var n = Ue2(e2, t);
    if (!n) return e2 + "";
    var r = n[0], o = n[1], i = o - (zr = Math.max(-8, Math.min(8, Math.floor(o / 3))) * 3) + 1, a = r.length;
    return i === a ? r : i > a ? r + new Array(i - a + 1).join("0") : i > 0 ? r.slice(0, i) + "." + r.slice(i) : "0." + new Array(1 - i).join("0") + Ue2(e2, Math.max(0, t + i - 1))[0];
  }
  function qr(e2, t) {
    var n = Ue2(e2, t);
    if (!n) return e2 + "";
    var r = n[0], o = n[1];
    return o < 0 ? "0." + new Array(-o).join("0") + r : r.length > o + 1 ? r.slice(0, o + 1) + "." + r.slice(o + 1) : r + new Array(o - r.length + 2).join("0");
  }
  var Wr = { "%": (e2, t) => (e2 * 100).toFixed(t), b: (e2) => Math.round(e2).toString(2), c: (e2) => e2 + "", d: ga, e: (e2, t) => e2.toExponential(t), f: (e2, t) => e2.toFixed(t), g: (e2, t) => e2.toPrecision(t), o: (e2) => Math.round(e2).toString(8), p: (e2, t) => qr(e2 * 100, t), r: qr, s: xa, X: (e2) => Math.round(e2).toString(16).toUpperCase(), x: (e2) => Math.round(e2).toString(16) };
  function Ur(e2) {
    return e2;
  }
  var wa = Array.prototype.map;
  var ka = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function La(e2) {
    var t = e2.grouping === void 0 || e2.thousands === void 0 ? Ur : va(wa.call(e2.grouping, Number), e2.thousands + ""), n = e2.currency === void 0 ? "" : e2.currency[0] + "", r = e2.currency === void 0 ? "" : e2.currency[1] + "", o = e2.decimal === void 0 ? "." : e2.decimal + "", i = e2.numerals === void 0 ? Ur : ba(wa.call(e2.numerals, String)), a = e2.percent === void 0 ? "%" : e2.percent + "", s = e2.minus === void 0 ? "\u2212" : e2.minus + "", l2 = e2.nan === void 0 ? "NaN" : e2.nan + "";
    function c(d) {
      d = Pe2(d);
      var p = d.fill, f2 = d.align, g = d.sign, b = d.symbol, m = d.zero, v = d.width, L2 = d.comma, $ = d.precision, M2 = d.trim, T = d.type;
      T === "n" ? (L2 = true, T = "g") : Wr[T] || ($ === void 0 && ($ = 12), M2 = true, T = "g"), (m || p === "0" && f2 === "=") && (m = true, p = "0", f2 = "=");
      var j = b === "$" ? n : b === "#" && /[boxX]/.test(T) ? "0" + T.toLowerCase() : "", O2 = b === "$" ? r : /[%p]/.test(T) ? a : "", P2 = Wr[T], x2 = /[defgprs%]/.test(T);
      $ = $ === void 0 ? 6 : /[gprs]/.test(T) ? Math.max(1, Math.min(21, $)) : Math.max(0, Math.min(20, $));
      function S(C) {
        var B2 = j, y = O2, Y, Ot, Fe2;
        if (T === "c") y = P2(C) + y, C = "";
        else {
          C = +C;
          var Ve2 = C < 0 || 1 / C < 0;
          if (C = isNaN(C) ? l2 : P2(Math.abs(C), $), M2 && (C = ya(C)), Ve2 && +C == 0 && g !== "+" && (Ve2 = false), B2 = (Ve2 ? g === "(" ? g : s : g === "-" || g === "(" ? "" : g) + B2, y = (T === "s" ? ka[8 + zr / 3] : "") + y + (Ve2 && g === "(" ? ")" : ""), x2) {
            for (Y = -1, Ot = C.length; ++Y < Ot; ) if (Fe2 = C.charCodeAt(Y), 48 > Fe2 || Fe2 > 57) {
              y = (Fe2 === 46 ? o + C.slice(Y + 1) : C.slice(Y)) + y, C = C.slice(0, Y);
              break;
            }
          }
        }
        L2 && !m && (C = t(C, 1 / 0));
        var hn = B2.length + C.length + y.length, ge2 = hn < v ? new Array(v - hn + 1).join(p) : "";
        switch (L2 && m && (C = t(ge2 + C, ge2.length ? v - y.length : 1 / 0), ge2 = ""), f2) {
          case "<":
            C = B2 + C + y + ge2;
            break;
          case "=":
            C = B2 + ge2 + C + y;
            break;
          case "^":
            C = ge2.slice(0, hn = ge2.length >> 1) + B2 + C + y + ge2.slice(hn);
            break;
          default:
            C = ge2 + B2 + C + y;
            break;
        }
        return i(C);
      }
      return S.toString = function() {
        return d + "";
      }, S;
    }
    function u(d, p) {
      var f2 = c((d = Pe2(d), d.type = "f", d)), g = Math.max(-8, Math.min(8, Math.floor(fe2(p) / 3))) * 3, b = Math.pow(10, -g), m = ka[8 + g / 3];
      return function(v) {
        return f2(b * v) + m;
      };
    }
    return { format: c, formatPrefix: u };
  }
  var Dn;
  var In;
  var Fn;
  jr({ thousands: ",", grouping: [3], currency: ["$", ""] });
  function jr(e2) {
    return Dn = La(e2), In = Dn.format, Fn = Dn.formatPrefix, Dn;
  }
  function Zr(e2) {
    return Math.max(0, -fe2(Math.abs(e2)));
  }
  function Kr(e2, t) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(fe2(t) / 3))) * 3 - fe2(Math.abs(e2)));
  }
  function Gr(e2, t) {
    return e2 = Math.abs(e2), t = Math.abs(t) - e2, Math.max(0, fe2(t) - fe2(e2)) + 1;
  }
  function Yr(e2, t, n, r) {
    var o = wr(e2, t, n), i;
    switch (r = Pe2(r ?? ",f"), r.type) {
      case "s": {
        var a = Math.max(Math.abs(e2), Math.abs(t));
        return r.precision == null && !isNaN(i = Kr(o, a)) && (r.precision = i), Fn(r, a);
      }
      case "":
      case "e":
      case "g":
      case "p":
      case "r": {
        r.precision == null && !isNaN(i = Gr(o, Math.max(Math.abs(e2), Math.abs(t)))) && (r.precision = i - (r.type === "e"));
        break;
      }
      case "f":
      case "%": {
        r.precision == null && !isNaN(i = Zr(o)) && (r.precision = i - (r.type === "%") * 2);
        break;
      }
    }
    return In(r);
  }
  function Jl(e2) {
    var t = e2.domain;
    return e2.ticks = function(n) {
      var r = t();
      return kn(r[0], r[r.length - 1], n ?? 10);
    }, e2.tickFormat = function(n, r) {
      var o = t();
      return Yr(o[0], o[o.length - 1], n ?? 10, r);
    }, e2.nice = function(n) {
      n == null && (n = 10);
      var r = t(), o = 0, i = r.length - 1, a = r[o], s = r[i], l2, c, u = 10;
      for (s < a && (c = a, a = s, s = c, c = o, o = i, i = c); u-- > 0; ) {
        if (c = Ln(a, s, n), c === l2) return r[o] = a, r[i] = s, t(r);
        if (c > 0) a = Math.floor(a / c) * c, s = Math.ceil(s / c) * c;
        else if (c < 0) a = Math.ceil(a * c) / c, s = Math.floor(s * c) / c;
        else break;
        l2 = c;
      }
      return e2;
    }, e2;
  }
  function jt() {
    var e2 = _r();
    return e2.copy = function() {
      return ha(e2, jt());
    }, at2.apply(e2, arguments), Jl(e2);
  }
  var Xr = /* @__PURE__ */ new Date();
  var Jr = /* @__PURE__ */ new Date();
  function z2(e2, t, n, r) {
    function o(i) {
      return e2(i = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+i)), i;
    }
    return o.floor = (i) => (e2(i = /* @__PURE__ */ new Date(+i)), i), o.ceil = (i) => (e2(i = new Date(i - 1)), t(i, 1), e2(i), i), o.round = (i) => {
      let a = o(i), s = o.ceil(i);
      return i - a < s - i ? a : s;
    }, o.offset = (i, a) => (t(i = /* @__PURE__ */ new Date(+i), a == null ? 1 : Math.floor(a)), i), o.range = (i, a, s) => {
      let l2 = [];
      if (i = o.ceil(i), s = s == null ? 1 : Math.floor(s), !(i < a) || !(s > 0)) return l2;
      let c;
      do
        l2.push(c = /* @__PURE__ */ new Date(+i)), t(i, s), e2(i);
      while (c < i && i < a);
      return l2;
    }, o.filter = (i) => z2((a) => {
      if (a >= a) for (; e2(a), !i(a); ) a.setTime(a - 1);
    }, (a, s) => {
      if (a >= a) if (s < 0) for (; ++s <= 0; ) for (; t(a, -1), !i(a); ) ;
      else for (; --s >= 0; ) for (; t(a, 1), !i(a); ) ;
    }), n && (o.count = (i, a) => (Xr.setTime(+i), Jr.setTime(+a), e2(Xr), e2(Jr), Math.floor(n(Xr, Jr))), o.every = (i) => (i = Math.floor(i), !isFinite(i) || !(i > 0) ? null : i > 1 ? o.filter(r ? (a) => r(a) % i === 0 : (a) => o.count(0, a) % i === 0) : o)), o;
  }
  var je2 = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds());
  }, (e2, t) => {
    e2.setTime(+e2 + t * 1e3);
  }, (e2, t) => (t - e2) / 1e3, (e2) => e2.getUTCSeconds());
  var Ma = je2.range;
  var Vn = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 6e4);
  }, (e2, t) => (t - e2) / 6e4, (e2) => e2.getMinutes());
  var Ql = Vn.range;
  var Hn = z2((e2) => {
    e2.setUTCSeconds(0, 0);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 6e4);
  }, (e2, t) => (t - e2) / 6e4, (e2) => e2.getUTCMinutes());
  var ec = Hn.range;
  var Bn = z2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3 - e2.getMinutes() * 6e4);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 36e5);
  }, (e2, t) => (t - e2) / 36e5, (e2) => e2.getHours());
  var tc = Bn.range;
  var _n = z2((e2) => {
    e2.setUTCMinutes(0, 0, 0);
  }, (e2, t) => {
    e2.setTime(+e2 + t * 36e5);
  }, (e2, t) => (t - e2) / 36e5, (e2) => e2.getUTCHours());
  var nc = _n.range;
  var zn = z2((e2) => e2.setHours(0, 0, 0, 0), (e2, t) => e2.setDate(e2.getDate() + t), (e2, t) => (t - e2 - (t.getTimezoneOffset() - e2.getTimezoneOffset()) * 6e4) / 864e5, (e2) => e2.getDate() - 1);
  var rc = zn.range;
  var qn = z2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCDate(e2.getUTCDate() + t);
  }, (e2, t) => (t - e2) / 864e5, (e2) => e2.getUTCDate() - 1);
  var oc = qn.range;
  var Sa = z2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCDate(e2.getUTCDate() + t);
  }, (e2, t) => (t - e2) / 864e5, (e2) => Math.floor(e2 / 864e5));
  var ic = Sa.range;
  function Ze2(e2) {
    return z2((t) => {
      t.setDate(t.getDate() - (t.getDay() + 7 - e2) % 7), t.setHours(0, 0, 0, 0);
    }, (t, n) => {
      t.setDate(t.getDate() + n * 7);
    }, (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * 6e4) / 6048e5);
  }
  var Zt = Ze2(0);
  var Ca = Ze2(1);
  var Na = Ze2(2);
  var Pa = Ze2(3);
  var Ra = Ze2(4);
  var Ta = Ze2(5);
  var $a = Ze2(6);
  var Oa = Zt.range;
  var sc = Ca.range;
  var lc = Na.range;
  var cc = Pa.range;
  var uc = Ra.range;
  var dc = Ta.range;
  var pc = $a.range;
  function Ke2(e2) {
    return z2((t) => {
      t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e2) % 7), t.setUTCHours(0, 0, 0, 0);
    }, (t, n) => {
      t.setUTCDate(t.getUTCDate() + n * 7);
    }, (t, n) => (n - t) / 6048e5);
  }
  var Kt = Ke2(0);
  var Ea = Ke2(1);
  var Aa = Ke2(2);
  var Da = Ke2(3);
  var Ia = Ke2(4);
  var Fa = Ke2(5);
  var Va = Ke2(6);
  var Ha = Kt.range;
  var fc = Ea.range;
  var mc = Aa.range;
  var hc = Da.range;
  var gc = Ia.range;
  var vc = Fa.range;
  var bc = Va.range;
  var Wn = z2((e2) => {
    e2.setDate(1), e2.setHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setMonth(e2.getMonth() + t);
  }, (e2, t) => t.getMonth() - e2.getMonth() + (t.getFullYear() - e2.getFullYear()) * 12, (e2) => e2.getMonth());
  var yc = Wn.range;
  var Un = z2((e2) => {
    e2.setUTCDate(1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCMonth(e2.getUTCMonth() + t);
  }, (e2, t) => t.getUTCMonth() - e2.getUTCMonth() + (t.getUTCFullYear() - e2.getUTCFullYear()) * 12, (e2) => e2.getUTCMonth());
  var xc = Un.range;
  var Gt = z2((e2) => {
    e2.setMonth(0, 1), e2.setHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setFullYear(e2.getFullYear() + t);
  }, (e2, t) => t.getFullYear() - e2.getFullYear(), (e2) => e2.getFullYear());
  Gt.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : z2((t) => {
    t.setFullYear(Math.floor(t.getFullYear() / e2) * e2), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setFullYear(t.getFullYear() + n * e2);
  });
  var wc = Gt.range;
  var Yt = z2((e2) => {
    e2.setUTCMonth(0, 1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, t) => {
    e2.setUTCFullYear(e2.getUTCFullYear() + t);
  }, (e2, t) => t.getUTCFullYear() - e2.getUTCFullYear(), (e2) => e2.getUTCFullYear());
  Yt.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : z2((t) => {
    t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e2) * e2), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setUTCFullYear(t.getUTCFullYear() + n * e2);
  });
  var kc = Yt.range;
  function no(e2, t) {
    t.domain && ("nice" in e2 || "quantiles" in e2 || "padding" in e2, e2.domain(t.domain));
  }
  function ro(e2, t) {
    t.range && ("padding" in e2, e2.range(t.range));
  }
  function oo(e2, t) {
    "align" in e2 && "align" in t && typeof t.align < "u" && e2.align(t.align);
  }
  function io(e2, t) {
    "base" in e2 && "base" in t && typeof t.base < "u" && e2.base(t.base);
  }
  function ao(e2, t) {
    "clamp" in e2 && "clamp" in t && typeof t.clamp < "u" && e2.clamp(t.clamp);
  }
  function so(e2, t) {
    "constant" in e2 && "constant" in t && typeof t.constant < "u" && e2.constant(t.constant);
  }
  function lo(e2, t) {
    "exponent" in e2 && "exponent" in t && typeof t.exponent < "u" && e2.exponent(t.exponent);
  }
  var Ba = { lab: En, hcl: Ar, "hcl-long": Dr, hsl: Or, "hsl-long": Er, cubehelix: Ir, "cubehelix-long": Fr, rgb: mt2 };
  function co(e2) {
    switch (e2) {
      case "lab":
      case "hcl":
      case "hcl-long":
      case "hsl":
      case "hsl-long":
      case "cubehelix":
      case "cubehelix-long":
      case "rgb":
        return Ba[e2];
      default:
    }
    var t = e2.type, n = e2.gamma, r = Ba[t];
    return typeof n > "u" ? r : r.gamma(n);
  }
  function uo(e2, t) {
    if ("interpolate" in t && "interpolate" in e2 && typeof t.interpolate < "u") {
      var n = co(t.interpolate);
      e2.interpolate(n);
    }
  }
  var Lc = new Date(Date.UTC(2020, 1, 2, 3, 4, 5));
  var Mc = "%Y-%m-%d %H:%M";
  function po(e2) {
    var t = e2.tickFormat(1, Mc)(Lc);
    return t === "2020-02-02 03:04";
  }
  var _a = { day: zn, hour: Bn, minute: Vn, month: Wn, second: je2, week: Zt, year: Gt };
  var za = { day: qn, hour: _n, minute: Hn, month: Un, second: je2, week: Kt, year: Yt };
  function fo(e2, t) {
    if ("nice" in t && typeof t.nice < "u" && "nice" in e2) {
      var n = t.nice;
      if (typeof n == "boolean") n && e2.nice();
      else if (typeof n == "number") e2.nice(n);
      else {
        var r = e2, o = po(r);
        if (typeof n == "string") r.nice(o ? za[n] : _a[n]);
        else {
          var i = n.interval, a = n.step, s = (o ? za[i] : _a[i]).every(a);
          s != null && r.nice(s);
        }
      }
    }
  }
  function mo(e2, t) {
    "padding" in e2 && "padding" in t && typeof t.padding < "u" && e2.padding(t.padding), "paddingInner" in e2 && "paddingInner" in t && typeof t.paddingInner < "u" && e2.paddingInner(t.paddingInner), "paddingOuter" in e2 && "paddingOuter" in t && typeof t.paddingOuter < "u" && e2.paddingOuter(t.paddingOuter);
  }
  function ho(e2, t) {
    if (t.reverse) {
      var n = e2.range().slice().reverse();
      "padding" in e2, e2.range(n);
    }
  }
  function go(e2, t) {
    "round" in t && typeof t.round < "u" && (t.round && "interpolate" in t && typeof t.interpolate < "u" ? console.warn("[visx/scale/applyRound] ignoring round: scale config contains round and interpolate. only applying interpolate. config:", t) : "round" in e2 ? e2.round(t.round) : "interpolate" in e2 && t.round && e2.interpolate(Ut));
  }
  function vo(e2, t) {
    "unknown" in e2 && "unknown" in t && typeof t.unknown < "u" && e2.unknown(t.unknown);
  }
  function bo(e2, t) {
    if ("zero" in t && t.zero === true) {
      var n = e2.domain(), r = n[0], o = n[1], i = o < r, a = i ? [o, r] : [r, o], s = a[0], l2 = a[1], c = [Math.min(0, s), Math.max(0, l2)];
      e2.domain(i ? c.reverse() : c);
    }
  }
  var Sc = ["domain", "nice", "zero", "interpolate", "round", "range", "reverse", "align", "base", "clamp", "constant", "exponent", "padding", "unknown"];
  var Cc = { domain: no, nice: fo, zero: bo, interpolate: uo, round: go, align: oo, base: io, clamp: ao, constant: so, exponent: lo, padding: mo, range: ro, reverse: ho, unknown: vo };
  function Xt() {
    for (var e2 = arguments.length, t = new Array(e2), n = 0; n < e2; n++) t[n] = arguments[n];
    var r = new Set(t), o = Sc.filter(function(i) {
      return r.has(i);
    });
    return function(a, s) {
      return typeof s < "u" && o.forEach(function(l2) {
        Cc[l2](a, s);
      }), a;
    };
  }
  var Nc = Xt("domain", "range", "reverse", "align", "padding", "round");
  function jn(e2) {
    return Nc(Ht(), e2);
  }
  var Pc = Xt("domain", "range", "reverse", "clamp", "interpolate", "nice", "round", "zero");
  function Ge2(e2) {
    return Pc(jt(), e2);
  }
  var xo = Math.PI;
  var wo = 2 * xo;
  var Ye2 = 1e-6;
  var Rc = wo - Ye2;
  function ko() {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
  }
  function qa() {
    return new ko();
  }
  ko.prototype = qa.prototype = { constructor: ko, moveTo: function(e2, t) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +t);
  }, closePath: function() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
  }, lineTo: function(e2, t) {
    this._ += "L" + (this._x1 = +e2) + "," + (this._y1 = +t);
  }, quadraticCurveTo: function(e2, t, n, r) {
    this._ += "Q" + +e2 + "," + +t + "," + (this._x1 = +n) + "," + (this._y1 = +r);
  }, bezierCurveTo: function(e2, t, n, r, o, i) {
    this._ += "C" + +e2 + "," + +t + "," + +n + "," + +r + "," + (this._x1 = +o) + "," + (this._y1 = +i);
  }, arcTo: function(e2, t, n, r, o) {
    e2 = +e2, t = +t, n = +n, r = +r, o = +o;
    var i = this._x1, a = this._y1, s = n - e2, l2 = r - t, c = i - e2, u = a - t, d = c * c + u * u;
    if (o < 0) throw new Error("negative radius: " + o);
    if (this._x1 === null) this._ += "M" + (this._x1 = e2) + "," + (this._y1 = t);
    else if (d > Ye2) if (!(Math.abs(u * s - l2 * c) > Ye2) || !o) this._ += "L" + (this._x1 = e2) + "," + (this._y1 = t);
    else {
      var p = n - i, f2 = r - a, g = s * s + l2 * l2, b = p * p + f2 * f2, m = Math.sqrt(g), v = Math.sqrt(d), L2 = o * Math.tan((xo - Math.acos((g + d - b) / (2 * m * v))) / 2), $ = L2 / v, M2 = L2 / m;
      Math.abs($ - 1) > Ye2 && (this._ += "L" + (e2 + $ * c) + "," + (t + $ * u)), this._ += "A" + o + "," + o + ",0,0," + +(u * p > c * f2) + "," + (this._x1 = e2 + M2 * s) + "," + (this._y1 = t + M2 * l2);
    }
  }, arc: function(e2, t, n, r, o, i) {
    e2 = +e2, t = +t, n = +n, i = !!i;
    var a = n * Math.cos(r), s = n * Math.sin(r), l2 = e2 + a, c = t + s, u = 1 ^ i, d = i ? r - o : o - r;
    if (n < 0) throw new Error("negative radius: " + n);
    this._x1 === null ? this._ += "M" + l2 + "," + c : (Math.abs(this._x1 - l2) > Ye2 || Math.abs(this._y1 - c) > Ye2) && (this._ += "L" + l2 + "," + c), n && (d < 0 && (d = d % wo + wo), d > Rc ? this._ += "A" + n + "," + n + ",0,1," + u + "," + (e2 - a) + "," + (t - s) + "A" + n + "," + n + ",0,1," + u + "," + (this._x1 = l2) + "," + (this._y1 = c) : d > Ye2 && (this._ += "A" + n + "," + n + ",0," + +(d >= xo) + "," + u + "," + (this._x1 = e2 + n * Math.cos(o)) + "," + (this._y1 = t + n * Math.sin(o))));
  }, rect: function(e2, t, n, r) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +t) + "h" + +n + "v" + +r + "h" + -n + "Z";
  }, toString: function() {
    return this._;
  } };
  function Wa(e2) {
    this._context = e2;
  }
  Wa.prototype = { areaStart: function() {
    this._line = 0;
  }, areaEnd: function() {
    this._line = NaN;
  }, lineStart: function() {
    this._point = 0;
  }, lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }, point: function(e2, t) {
    switch (e2 = +e2, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e2, t) : this._context.moveTo(e2, t);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e2, t);
        break;
    }
  } };
  var Ga = Mi(yo());
  var Ya = Mi(yo());
  var Oc = ["className", "innerRef"];
  function No() {
    return No = Object.assign ? Object.assign.bind() : function(e2) {
      for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e2[r] = n[r]);
      }
      return e2;
    }, No.apply(this, arguments);
  }
  function Ec(e2, t) {
    if (e2 == null) return {};
    var n = {}, r = Object.keys(e2), o, i;
    for (i = 0; i < r.length; i++) o = r[i], !(t.indexOf(o) >= 0) && (n[o] = e2[o]);
    return n;
  }
  function Qt(e2) {
    var t = e2.className, n = e2.innerRef, r = Ec(e2, Oc);
    return import_react9.default.createElement("rect", No({ ref: n, className: (0, Ya.default)("visx-bar", t) }, r));
  }
  var vt = (0, import_react10.createContext)(null);
  function V(e2) {
    let t = (0, import_react10.useContext)(vt);
    return t === null ? {} : en(t, { mark: e2 });
  }
  function Po() {
    return (0, import_react10.useContext)(vt) === null ? {} : { "data-live-mark-text": "" };
  }
  function en(e2, t = {}) {
    return t.mark ? { "data-live-id": e2, "data-live-mark": t.mark } : { "data-live-id": e2 };
  }
  var ye2 = (e2, t = {}) => (0, import_jsx_runtime4.jsx)("path", { d: e2, vectorEffect: "non-scaling-stroke", ...t });
  var Ro = (e2) => (0, import_jsx_runtime4.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: e2 });
  var Ja = Ro(ye2("M6.25 6.25L17.75 17.75M17.75 6.25L6.25 17.75", { strokeLinecap: "round" }));
  var bt2 = Ro(ye2("M15.0002 20L8.4144 13.4142C7.63335 12.6332 7.63335 11.3669 8.4144 10.5858L15.0002 4", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var yt = Ro(ye2("M9 4L15.5858 10.5858C16.3668 11.3668 16.3668 12.6331 15.5858 13.4142L9 20", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var Qa = { photo: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "9", cy: "9", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })] }), food: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 2v20" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" })] }), poultry: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" }), (0, import_jsx_runtime4.jsx)("path", { d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" })] }), meat: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" }), (0, import_jsx_runtime4.jsx)("path", { d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1-2.29 7.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "12.5", cy: "8.5", r: "2.5" })] }), fish: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 12v.5" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }), (0, import_jsx_runtime4.jsx)("path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" })] }), salad: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M7 21h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" }), (0, import_jsx_runtime4.jsx)("path", { d: "m13 12 4-4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" })] }), bowl: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 21h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M19.5 12 22 6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62" }), (0, import_jsx_runtime4.jsx)("path", { d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62" })] }), bread: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10.2 18H4.774a1.5 1.5 0 0 1-1.352-.97 11 11 0 0 1 .132-6.487" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 10.2V4.774a1.5 1.5 0 0 0-.97-1.352 11 11 0 0 0-6.486.132" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18 5a4 3 0 0 1 4 3 2 2 0 0 1-2 2 10 10 0 0 0-5.139 1.42" }), (0, import_jsx_runtime4.jsx)("path", { d: "M5 18a3 4 0 0 0 3 4 2 2 0 0 0 2-2 10 10 0 0 1 1.42-5.14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M8.709 2.554a10 10 0 0 0-6.155 6.155 1.5 1.5 0 0 0 .676 1.626l9.807 5.42a2 2 0 0 0 2.718-2.718l-5.42-9.807a1.5 1.5 0 0 0-1.626-.676" })] }), pizza: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m12 14-1 1" }), (0, import_jsx_runtime4.jsx)("path", { d: "m13.75 18.25-1.25 1.42" }), (0, import_jsx_runtime4.jsx)("path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" })] }), sandwich: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }), (0, import_jsx_runtime4.jsx)("path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }), (0, import_jsx_runtime4.jsx)("path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }), (0, import_jsx_runtime4.jsx)("rect", { width: "20", height: "4", x: "2", y: "11", rx: "1" })] }), dessert: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16 13H3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 17H3" }), (0, import_jsx_runtime4.jsx)("path", { d: "m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "9", cy: "7", r: "2" })] }), fruit: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 6.528V3a1 1 0 0 1 1-1h0" }), (0, import_jsx_runtime4.jsx)("path", { d: "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" })] }), vegetable: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46" }), (0, import_jsx_runtime4.jsx)("path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z" })] }), drink: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M5 8h14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }), (0, import_jsx_runtime4.jsx)("path", { d: "m12 8 1-6h2" })] }), coffee: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 2v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M14 2v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 2v2" })] }), wine: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M8 22h8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 10h10" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 15v7" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" })] }), cocktail: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M8 22h8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 11v11" }), (0, import_jsx_runtime4.jsx)("path", { d: "m19 3-7 8-7-8Z" })] }), place: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "10", r: "3" })] }), hotel: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 4v6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M2 18h20" })] }), home: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" })] }), building: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 12h4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M10 8h4" }), (0, import_jsx_runtime4.jsx)("path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" })] }), flight: (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: (0, import_jsx_runtime4.jsx)("path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }) }), car: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "7", cy: "17", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M9 17h6" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "17", cy: "17", r: "2" })] }), nature: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7 16v6" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 19v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" })] }), product: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M16 10a4 4 0 0 1-8 0" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3.103 6.034h17.794" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" })] }), clothing: (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: (0, import_jsx_runtime4.jsx)("path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }) }), device: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 18h.01" })] }), furniture: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" }), (0, import_jsx_runtime4.jsx)("path", { d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M4 18v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 18v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M12 4v9" })] }), gift: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 7v14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }), (0, import_jsx_runtime4.jsx)("path", { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" }), (0, import_jsx_runtime4.jsx)("rect", { x: "3", y: "7", width: "18", height: "4", rx: "1" })] }), book: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M12 7v14" }), (0, import_jsx_runtime4.jsx)("path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" })] }), person: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("circle", { cx: "12", cy: "8", r: "5" }), (0, import_jsx_runtime4.jsx)("path", { d: "M20 21a8 8 0 0 0-16 0" })] }), pet: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("circle", { cx: "11", cy: "4", r: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "18", cy: "8", r: "2" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "20", cy: "16", r: "2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" })] }), music: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M9 18V5l12-2v13" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "6", cy: "18", r: "3" }), (0, import_jsx_runtime4.jsx)("circle", { cx: "18", cy: "16", r: "3" })] }), event: (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [(0, import_jsx_runtime4.jsx)("path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 5v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 17v2" }), (0, import_jsx_runtime4.jsx)("path", { d: "M13 11v2" })] }) };
  var Vc = Object.keys(Qa);
  function es(e2 = "photo") {
    let t = import_react13.Children.toArray(Qa[Vc.includes(e2) ? e2 : "photo"].props.children);
    return (0, import_jsx_runtime4.jsx)("svg", { className: "file-placeholder-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", style: { "--file-strokes": t.length }, children: t.map((n, r) => (0, import_react13.cloneElement)(n, { pathLength: 1, style: { "--file-stroke": r } })) });
  }
  var Xe2 = (e2) => function({ size: n = 16, className: r }) {
    return (0, import_jsx_runtime4.jsx)("svg", { width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", className: r, "aria-hidden": "true", children: e2 });
  };
  var xt2 = Xe2(ye2("M18.25 15.25V5.75M18.25 5.75H8.75M18.25 5.75L6 18", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var Yn = Xe2(ye2("M4.75 12.7768L10 19.25L19.25 4.75", { strokeLinecap: "round" }));
  var ts = Xe2(ye2("M15.25 8.75V4C15.25 3.30964 14.6904 2.75 14 2.75H4C3.30964 2.75 2.75 3.30964 2.75 4V14C2.75 14.6904 3.30964 15.25 4 15.25H8.75M10 8.75H20C20.6904 8.75 21.25 9.30964 21.25 10V20C21.25 20.6904 20.6904 21.25 20 21.25H10C9.30964 21.25 8.75 20.6904 8.75 20V10C8.75 9.30964 9.30964 8.75 10 8.75Z", { strokeLinecap: "round", strokeLinejoin: "round" }));
  var ns = Xe2((0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [ye2("M12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12", { strokeOpacity: 0.3 }), ye2("M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25", { strokeLinecap: "round" })] }));
  var To = Xe2(ye2("M12 5.25V12M12 12V18.75M12 12H5.25M12 12H18.75", { strokeLinecap: "round" }));
  var rs = Xe2((0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: [3.75, 12, 20.25].map((e2) => (0, import_jsx_runtime4.jsx)("circle", { cx: e2, cy: "12", r: "1", fill: "currentColor", vectorEffect: "non-scaling-stroke" }, e2)) }));
  var os = Xe2((0, import_jsx_runtime4.jsx)("path", { d: "M13.3602 1.8549C12.8126 0.715033 11.1861 0.715035 10.6384 1.8549L8.26986 6.78487C8.26986 6.78487 8.26707 6.78867 8.26265 6.78925L2.81303 7.50272C1.55724 7.66713 1.04518 9.21568 1.97288 10.0903L5.95701 13.8466C5.9588 13.8483 5.95864 13.8502 5.95864 13.8502L4.95808 19.2169C4.72462 20.4691 6.04988 21.4152 7.15912 20.8172L11.9937 18.2111C11.9971 18.2093 12.0015 18.2093 12.0049 18.2111L16.8395 20.8172C17.9488 21.4152 19.274 20.4691 19.0406 19.2169L18.04 13.8502C18.04 13.8502 18.0398 13.8483 18.0416 13.8466L22.0258 10.0903C22.9535 9.21568 22.4414 7.66713 21.1856 7.50272L15.736 6.78925C15.7316 6.78867 15.7288 6.78487 15.7288 6.78487L13.3602 1.8549Z", fill: "currentColor", stroke: "none" }));
  function ne2({ variant: e2 = "secondary", compact: t = false, pill: n = false, selected: r, unavailable: o = false, states: i, state: a, className: s, children: l2, ...c }) {
    let u = ["file-button", t && "is-compact", n && "is-pill", o && "is-unavailable", s].filter(Boolean).join(" "), d = i && a !== void 0 ? { states: i, state: a } : null, p = d?.states[d.state];
    return (0, import_jsx_runtime5.jsx)("button", { type: "button", ...c, className: u, "data-variant": e2, "data-state": d?.state, "aria-pressed": r, disabled: o || c.disabled || p?.variant === "disabled", children: d ? (0, import_jsx_runtime5.jsx)(jc, { ...d }) : l2 });
  }
  function Je2({ label: e2, className: t, ...n }) {
    let r = R2();
    return (0, import_jsx_runtime5.jsx)(ne2, { variant: "ghost", ...n, className: ["file-close", t].filter(Boolean).join(" "), "aria-label": e2 ?? r.close, children: Ja });
  }
  var Wc = 320;
  var Uc = typeof window > "u" ? import_react15.useEffect : import_react15.useLayoutEffect;
  function is({ state: e2, className: t, hidden: n = false, faceRef: r }) {
    return (0, import_jsx_runtime5.jsxs)("span", { ref: r, className: t, "aria-hidden": n || void 0, children: [e2.icon, (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label", children: e2.label }), e2.shortLabel && (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label is-short", children: e2.shortLabel })] });
  }
  function jc({ states: e2, state: t }) {
    let n = (0, import_react15.useRef)(null), r = (0, import_react15.useRef)(null), o = (0, import_react15.useRef)(null), [i, a] = (0, import_react15.useState)(null);
    return Uc(() => {
      let s = r.current.offsetWidth, l2 = o.current;
      if (o.current = { state: t, width: s }, !l2 || l2.state === t) return;
      let c = n.current;
      c.style.width = `${l2.width}px`, c.offsetWidth, c.style.width = `${s}px`, a(l2.state);
      let u = setTimeout(() => {
        c.style.width = "", a(null);
      }, Wc);
      return () => clearTimeout(u);
    }, [t]), (0, import_jsx_runtime5.jsxs)("span", { ref: n, className: "file-button-slot", children: [i !== null && (0, import_jsx_runtime5.jsx)(is, { state: e2[i], className: "file-button-face is-leaving", hidden: true }, `leaving-${i}`), (0, import_jsx_runtime5.jsx)(is, { state: e2[t], className: i !== null ? "file-button-face is-entering" : "file-button-face", faceRef: r }, t)] });
  }
  function Eo({ href: e2, variant: t = "secondary", compact: n = false, pill: r = false, children: o }) {
    let i = tn(e2), a = V(), s = ["file-button", n && "is-compact", r && "is-pill"].filter(Boolean).join(" ");
    if (!i) return (0, import_jsx_runtime5.jsx)("span", { ...a, className: s, "data-variant": t, children: o });
    let l2 = /^(?:https?:|mailto:|tel:|\/\/)/i.test(i);
    return (0, import_jsx_runtime5.jsxs)("a", { ...a, className: s, "data-variant": t, href: i, target: l2 ? "_blank" : void 0, rel: "noopener noreferrer", children: [(0, import_jsx_runtime5.jsx)("span", { children: o }), l2 && (0, import_jsx_runtime5.jsx)(xt2, { size: 16 })] });
  }
  function wt(e2, t) {
    return (0, import_react16.useEffect)(() => {
      if (!t) return;
      let n = e2.current, r = n.ownerDocument.activeElement, o = !r.matches(":focus-visible"), i = [];
      for (let a = n.parentElement; a; a = a.parentElement) {
        let s = n.ownerDocument.defaultView.getComputedStyle(a);
        if (a !== n.ownerDocument.scrollingElement && !["auto", "scroll"].includes(s.overflowY)) continue;
        i.push({ element: a, overflow: a.style.getPropertyValue("overflow-y"), priority: a.style.getPropertyPriority("overflow-y"), gutter: a.style.getPropertyValue("scrollbar-gutter"), gutterPriority: a.style.getPropertyPriority("scrollbar-gutter") }), (a === n.ownerDocument.documentElement ? n.ownerDocument.defaultView.innerWidth - a.clientWidth : a.offsetWidth - a.clientWidth - parseFloat(s.borderLeftWidth) - parseFloat(s.borderRightWidth)) > 0 && !s.scrollbarGutter.includes("stable") && a.style.setProperty("scrollbar-gutter", "stable", "important"), a.style.setProperty("overflow-y", "hidden", "important");
      }
      return n.showModal(), n.focus({ preventScroll: true }), () => {
        n.close();
        for (let { element: a, overflow: s, priority: l2, gutter: c, gutterPriority: u } of i) a.style.setProperty("overflow-y", s, l2), a.style.setProperty("scrollbar-gutter", c, u);
        r.isConnected && (o && (r.setAttribute("data-quiet-focus", ""), r.addEventListener("blur", () => r.removeAttribute("data-quiet-focus"), { once: true })), r.focus({ preventScroll: true }));
      };
    }, [e2, t]), (0, import_react16.useCallback)((n) => {
      let r = e2.current;
      r.hasAttribute("data-leaving") || (r.setAttribute("data-leaving", ""), Promise.allSettled(r.getAnimations().map((o) => o.finished)).then(n));
    }, [e2]);
  }
  var nn = { scale: 1, x: 0, y: 0 };
  var ps = (e2) => Math.min(4, Math.max(1, e2));
  var cs = (e2, t) => Math.min(t, Math.max(-t, e2));
  var us = (e2, t) => Math.hypot(e2.x - t.x, e2.y - t.y);
  var ds = (e2, t) => ({ x: (e2.x + t.x) / 2, y: (e2.y + t.y) / 2 });
  function eu(e2, t, n) {
    let r = ps(t.scale), o = r === 1 ? nn : { scale: r, x: cs(t.x, e2.offsetWidth * (r - 1) / 2), y: cs(t.y, e2.offsetHeight * (r - 1) / 2) };
    return e2.style.transition = n ? "transform 200ms ease-out" : "none", e2.style.transform = `translate(${o.x}px, ${o.y}px) scale(${o.scale})`, o;
  }
  function Do(e2, t, n, r) {
    let o = e2.parentElement.getBoundingClientRect(), i = { x: o.left + e2.offsetLeft + e2.offsetWidth / 2, y: o.top + e2.offsetTop + e2.offsetHeight / 2 }, a = ps(t), s = a / r.scale;
    return { scale: a, x: r.x + (n.x - i.x - r.x) * (1 - s), y: r.y + (n.y - i.y - r.y) * (1 - s) };
  }
  function xe2({ photos: e2, start: t, title: n, detail: r, onClose: o }) {
    let i = R2(), a = (0, import_react14.useRef)(null), s = (0, import_react14.useRef)(null), l2 = (0, import_react14.useRef)(nn), c = (0, import_react14.useRef)(/* @__PURE__ */ new Map()), u = (0, import_react14.useRef)(null), d = (0, import_react14.useRef)(null), [p, f2] = (0, import_react14.useState)(t), [g, b] = (0, import_react14.useState)(false), m = wt(a, true), v = () => m(o), L2 = (0, import_react14.useCallback)((x2, S) => {
      l2.current = eu(s.current, x2, S), b(l2.current.scale > 1);
    }, []);
    (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = (C) => {
        C.preventDefault(), C.ctrlKey ? L2(Do(s.current, l2.current.scale * Math.exp(-C.deltaY * 0.01), { x: C.clientX, y: C.clientY }, l2.current), false) : l2.current.scale > 1 && L2({ ...l2.current, x: l2.current.x - C.deltaX, y: l2.current.y - C.deltaY }, false);
      };
      return x2.addEventListener("wheel", S, { passive: false }), () => x2.removeEventListener("wheel", S);
    }, [L2]), (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = x2.ownerDocument.activeElement;
      g && S !== x2 && x2.contains(S) && x2.focus({ preventScroll: true });
    }, [g]), (0, import_react14.useEffect)(() => {
      let x2 = a.current, S = x2.ownerDocument.activeElement;
      (!S || !x2.contains(S) || S.matches(":disabled")) && x2.focus({ preventScroll: true });
    }, [p]);
    let $ = (x2) => {
      let S = Math.min(e2.length - 1, Math.max(0, p + x2));
      S !== p && (l2.current = nn, b(false), f2(S));
    }, M2 = (x2) => {
      let S = x2.target;
      if (S.closest("button")) return;
      let C = S.closest(".file-viewer-stage") ? d.current : "outside";
      d.current = null, !(C === null || C === "handled") && (l2.current.scale > 1 ? L2(nn, true) : C === "outside" && v());
    }, T = (x2) => {
      if (x2.target.closest("button")) return;
      x2.preventDefault(), d.current = null;
      try {
        x2.currentTarget.setPointerCapture(x2.pointerId);
      } catch {
      }
      c.current.set(x2.pointerId, { x: x2.clientX, y: x2.clientY });
      let [S, C] = [...c.current.values()];
      c.current.size === 1 ? u.current = { type: l2.current.scale > 1 ? "pan" : "swipe", start: S, origin: l2.current, time: Date.now(), onPhoto: x2.target === s.current } : c.current.size === 2 && (u.current = { type: "pinch", distance: us(S, C), middle: ds(S, C), origin: l2.current });
    }, j = (x2) => {
      let S = u.current;
      if (!S || !c.current.has(x2.pointerId)) return;
      c.current.set(x2.pointerId, { x: x2.clientX, y: x2.clientY });
      let [C, B2] = [...c.current.values()];
      if (S.type === "pinch" && B2) {
        let y = ds(C, B2);
        L2(Do(s.current, S.origin.scale * us(C, B2) / S.distance, y, { scale: S.origin.scale, x: S.origin.x + y.x - S.middle.x, y: S.origin.y + y.y - S.middle.y }), false);
      } else S.type === "pan" && L2({ scale: l2.current.scale, x: S.origin.x + x2.clientX - S.start.x, y: S.origin.y + x2.clientY - S.start.y }, false);
    }, O2 = (x2) => {
      if (!c.current.delete(x2.pointerId)) return;
      let S = u.current, [C] = [...c.current.values()];
      if (C) {
        S?.type === "pinch" && (u.current = { type: "pan", start: C, origin: l2.current, time: Date.now(), onPhoto: true, afterPinch: true });
        return;
      }
      if (u.current = null, !S) return;
      if (S.type === "pinch" || S.afterPinch) {
        l2.current.scale < 1.05 && L2(nn, true);
        return;
      }
      let B2 = { x: x2.clientX - S.start.x, y: x2.clientY - S.start.y }, y = Date.now();
      if (Math.hypot(B2.x, B2.y) < 10 && y - S.time < 300) {
        S.onPhoto && l2.current.scale === 1 ? (d.current = "handled", L2(Do(s.current, 4, { x: x2.clientX, y: x2.clientY }, l2.current), true)) : d.current = S.onPhoto ? "photo" : "outside";
        return;
      }
      S.type === "swipe" && Math.abs(B2.x) > 40 && Math.abs(B2.x) > Math.abs(B2.y) && $(B2.x < 0 ? 1 : -1);
    }, P2 = e2[p];
    return (0, import_jsx_runtime6.jsxs)("dialog", { ref: a, className: "file-viewer", "data-zoomed": g || void 0, "aria-label": i.photosOf(n), tabIndex: -1, onClick: M2, onCancel: (x2) => {
      x2.preventDefault(), x2.stopPropagation(), v();
    }, onKeyDown: (x2) => {
      x2.key === "Escape" ? (x2.preventDefault(), x2.stopPropagation(), v()) : (x2.key === "ArrowRight" || x2.key === "ArrowLeft") && (x2.preventDefault(), $(x2.key === "ArrowRight" ? 1 : -1));
    }, children: [(0, import_jsx_runtime6.jsx)("div", { className: "file-viewer-bar", children: (0, import_jsx_runtime6.jsx)(Je2, { className: "file-viewer-button", onClick: v }) }), (0, import_jsx_runtime6.jsx)("div", { className: "file-viewer-stage", onPointerDown: T, onPointerMove: j, onPointerUp: O2, onPointerCancel: O2, onDragStart: (x2) => x2.preventDefault(), children: (0, import_jsx_runtime6.jsx)("img", { ref: s, src: P2.src, alt: P2.alt, draggable: false }, P2.src) }), (0, import_jsx_runtime6.jsxs)("div", { className: "file-viewer-footer", children: [e2.length > 1 && (0, import_jsx_runtime6.jsxs)("div", { className: "file-viewer-steps", children: [(0, import_jsx_runtime6.jsx)(ne2, { variant: "ghost", className: "file-viewer-button", "aria-label": i.previousPhoto, disabled: p === 0, onClick: () => $(-1), children: bt2 }), (0, import_jsx_runtime6.jsx)("span", { className: "file-viewer-count", "aria-live": "polite", children: i.photoCount(p + 1, e2.length) }), (0, import_jsx_runtime6.jsx)(ne2, { variant: "ghost", className: "file-viewer-button", "aria-label": i.nextPhoto, disabled: p === e2.length - 1, onClick: () => $(1), children: yt })] }), (0, import_jsx_runtime6.jsxs)("span", { className: "file-viewer-title", children: [n, r && ` \xB7 ${r}`] })] })] });
  }
  var Lt = ["pointerdown", "wheel", "touchstart"];
  function ms({ atStart: e2, atEnd: t, onPrevious: n, onNext: r }) {
    let o = R2();
    return (0, import_jsx_runtime7.jsxs)("div", { className: "file-strip-arrows", children: [(0, import_jsx_runtime7.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": o.previousPhoto, disabled: e2, onClick: n, children: bt2 }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "file-strip-arrow", "aria-label": o.nextPhoto, disabled: t, onClick: r, children: yt })] });
  }
  function ru(e2) {
    let [t, n] = (0, import_react17.useState)(null), r = (0, import_react17.useRef)(null);
    (0, import_react17.useEffect)(() => {
      let i = e2.current, a = i.ownerDocument.defaultView, s = () => {
        r.current = null;
      }, l2 = () => {
        r.current !== null && Math.abs(i.scrollLeft - r.current) < 2 && s();
        let c = i.scrollWidth - i.clientWidth;
        n(c < 2 ? null : { atStart: i.scrollLeft < 2, atEnd: i.scrollLeft > c - 2 });
      };
      l2(), i.addEventListener("scroll", l2, { passive: true });
      for (let c of Lt) i.addEventListener(c, s, { passive: true });
      return i.addEventListener("load", l2, true), a.addEventListener("resize", l2), () => {
        i.removeEventListener("scroll", l2);
        for (let c of Lt) i.removeEventListener(c, s);
        i.removeEventListener("load", l2, true), a.removeEventListener("resize", l2);
      };
    }, [e2]);
    let o = (i) => {
      let a = e2.current, s = [...a.children], l2 = s.map((p) => p.offsetLeft - s[0].offsetLeft), c = r.current ?? a.scrollLeft, u = i > 0 ? l2.find((p) => p > c + 2) : [...l2].reverse().find((p) => p < c - 2), d = Math.min(a.scrollWidth - a.clientWidth, Math.max(0, u ?? (i > 0 ? a.scrollWidth : 0)));
      r.current = d, a.scrollTo({ left: d, behavior: "smooth" });
    };
    return t && { ...t, onPrevious: () => o(-1), onNext: () => o(1) };
  }
  function Qn({ bleed: e2, className: t, children: n, ...r }) {
    let o = (0, import_react17.useRef)(null), i = ru(o);
    return (0, import_jsx_runtime7.jsxs)("div", { className: "file-strip", "data-bleed": e2 || void 0, children: [(0, import_jsx_runtime7.jsx)("div", { ref: o, ...r, className: [t, e2 && "file-bleed"].filter(Boolean).join(" "), children: n }), i && (0, import_jsx_runtime7.jsx)(ms, { ...i })] });
  }
  function Te2() {
    let e2 = (0, import_react18.useRef)(null), t = (0, import_react18.useRef)(false), n = (r) => {
      e2.current?.pointerId === r.pointerId && (e2.current = null, delete r.currentTarget.dataset.dragging, r.currentTarget.hasPointerCapture(r.pointerId) && r.currentTarget.releasePointerCapture(r.pointerId));
    };
    return { "data-drag-scroll": "", onPointerEnter: (r) => {
      r.currentTarget.toggleAttribute("data-can-drag", r.pointerType === "mouse" && r.currentTarget.scrollWidth > r.currentTarget.clientWidth);
    }, onPointerDown: (r) => {
      t.current = false, !(r.pointerType !== "mouse" || r.button !== 0 || r.currentTarget.scrollWidth <= r.currentTarget.clientWidth) && r.target.closest("[data-drag-scroll], dialog") === r.currentTarget && (e2.current = { pointerId: r.pointerId, startX: r.clientX, scrollLeft: r.currentTarget.scrollLeft, active: false });
    }, onPointerMove: (r) => {
      let o = e2.current;
      if (!o || o.pointerId !== r.pointerId) return;
      let i = r.clientX - o.startX;
      !o.active && Math.abs(i) < 5 || (o.active || (o.active = true, t.current = true, r.currentTarget.dataset.dragging = "", r.currentTarget.setPointerCapture(r.pointerId)), r.preventDefault(), r.currentTarget.scrollLeft = o.scrollLeft - i);
    }, onPointerUp: n, onPointerCancel: n, onLostPointerCapture: n, onPointerLeave: () => {
      e2.current?.active || (e2.current = null);
    }, onDragStart: (r) => r.preventDefault(), onClickCapture: (r) => {
      !t.current || r.detail === 0 || (t.current = false, r.preventDefault(), r.stopPropagation());
    } };
  }
  function K(e2) {
    return { objectFit: e2.fit, objectPosition: e2.position, backgroundColor: e2.background };
  }
  function Io({ icon: e2 }) {
    return (0, import_jsx_runtime8.jsx)("span", { className: "file-placeholder", "aria-hidden": "true", children: es(e2) });
  }
  var uu = ["https:", "http:", "mailto:", "tel:"];
  function tn(e2) {
    if (/^[#./]/.test(e2)) return e2;
    try {
      return uu.includes(new URL(e2).protocol) ? e2 : void 0;
    } catch {
      return;
    }
  }
  function Fo({ title: e2, fact: t, factKnown: n = false, intro: r }) {
    return (0, import_jsx_runtime8.jsxs)("header", { ...V(), className: "file-header", children: [(0, import_jsx_runtime8.jsx)("h1", { className: "file-title", children: e2 }), t && (0, import_jsx_runtime8.jsx)("p", { className: n ? "file-fact is-known" : "file-fact", children: t }), r && (0, import_jsx_runtime8.jsx)("p", { className: "file-intro", children: r })] });
  }
  function Vo({ label: e2, heading: t = false, children: n }) {
    let r = import_react12.default.useId();
    return (0, import_jsx_runtime8.jsxs)("section", { ...V("loop"), className: "file-group", "aria-labelledby": r, children: [typeof t == "string" ? (0, import_jsx_runtime8.jsxs)("hgroup", { className: "file-group-head", children: [(0, import_jsx_runtime8.jsx)("p", { className: "file-group-label", children: e2 }), (0, import_jsx_runtime8.jsx)("h2", { id: r, className: "file-group-heading", children: t })] }) : (0, import_jsx_runtime8.jsx)("h2", { id: r, className: t ? "file-group-heading" : "file-group-label", children: e2 }), n] });
  }
  var vs = (0, import_react12.createContext)(false);
  function Ho({ numbered: e2 = false, children: t }) {
    let n = V();
    return e2 ? (0, import_jsx_runtime8.jsx)(vs.Provider, { value: true, children: (0, import_jsx_runtime8.jsx)("ol", { ...n, className: "file-rows is-numbered", children: t }) }) : (0, import_jsx_runtime8.jsx)("div", { ...n, className: "file-rows", children: t });
  }
  function Bo({ number: e2, thumbnail: t, name: n, detail: r, value: o, valueKnown: i = false, checked: a }) {
    let s = (0, import_react12.useContext)(vs);
    return (0, import_jsx_runtime8.jsxs)(s ? "li" : "div", { ...V("stroke"), className: "file-row", style: s && e2 !== void 0 ? { counterSet: `file-row ${e2}` } : void 0, children: [e2 !== void 0 ? (0, import_jsx_runtime8.jsx)("span", { className: "file-row-slot is-number", children: e2 }) : s && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-slot is-number is-counted" }), a !== void 0 && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-check", role: "checkbox", "aria-checked": a, "aria-readonly": "true", "aria-label": n }), t && (0, import_jsx_runtime8.jsxs)("span", { className: "file-row-slot", children: [(0, import_jsx_runtime8.jsx)(Io, { icon: t.icon }), t.src && (0, import_jsx_runtime8.jsx)("img", { src: t.src, alt: t.alt, style: K(t), loading: "lazy" })] }), (0, import_jsx_runtime8.jsxs)("div", { className: "file-row-body", children: [(0, import_jsx_runtime8.jsxs)("div", { className: "file-row-main", children: [(0, import_jsx_runtime8.jsx)("span", { ...Po(), className: "file-strong", children: n }), r && (0, import_jsx_runtime8.jsx)("span", { className: "file-row-detail", children: r })] }), o && (0, import_jsx_runtime8.jsx)("bdi", { className: i ? "file-row-value file-known" : "file-row-value", children: o })] })] });
  }
  function et2({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("dl", { ...V(), className: "file-facts", children: e2.map((t) => (0, import_jsx_runtime8.jsxs)("div", { children: [(0, import_jsx_runtime8.jsx)("dt", { children: t.label }), (0, import_jsx_runtime8.jsx)("dd", { children: (0, import_jsx_runtime8.jsx)("bdi", { children: t.value }) })] }, t.label)) });
  }
  function _o({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("div", { ...V(), className: "file-text", children: e2 });
  }
  function zo({ children: e2, sub: t }) {
    return (0, import_jsx_runtime8.jsxs)("div", { ...V("stroke"), className: "file-heading", children: [(0, import_jsx_runtime8.jsx)("span", { ...Po(), className: "file-strong", children: e2 }), t && (0, import_jsx_runtime8.jsx)("span", { className: "file-secondary", children: t })] });
  }
  function qo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-p", children: e2 });
  }
  function Wo({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("ul", { ...V(), className: "file-bullets", children: e2.map((t, n) => (0, import_jsx_runtime8.jsx)("li", { children: t }, n)) });
  }
  function Uo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-key file-bar", children: e2 });
  }
  function jo({ src: e2, alt: t, caption: n, fit: r = "contain", width: o, height: i }) {
    let a = r === "contain" && o && i ? { width: `min(${o}px, 100%, var(--file-photo-max-height) * ${o / i})` } : void 0;
    return (0, import_jsx_runtime8.jsxs)("figure", { ...V("loop"), className: "file-figure", "data-fit": r, children: [(0, import_jsx_runtime8.jsx)("img", { src: e2, alt: t, width: o, height: i, style: a, loading: "lazy" }), (0, import_jsx_runtime8.jsx)("figcaption", { children: n })] });
  }
  function Zo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("p", { ...V("stroke"), className: "file-caption", children: e2 });
  }
  function Ko() {
    return (0, import_jsx_runtime8.jsx)("hr", { ...V(), className: "file-rule" });
  }
  function Go({ title: e2, children: t, tone: n = "note" }) {
    return (0, import_jsx_runtime8.jsxs)("aside", { ...V(), className: "file-callout file-bar", "data-tone": n, children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-strong", children: e2 }), (0, import_jsx_runtime8.jsx)("span", { children: t })] });
  }
  function Yo({ items: e2 }) {
    return (0, import_jsx_runtime8.jsx)("ol", { ...V(), className: "file-steps", children: e2.map((t, n) => (0, import_jsx_runtime8.jsxs)("li", { children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-step-n", children: n + 1 }), (0, import_jsx_runtime8.jsx)("span", { children: t })] }, n)) });
  }
  function Xo({ caption: e2, options: t, rows: n }) {
    let r = R2(), o = V("loop"), i = (a, s) => ({ order: a * (n.length + 1) + s });
    return (0, import_jsx_runtime8.jsx)("div", { ...o, className: "file-table-scroll", role: "region", "aria-label": e2, tabIndex: 0, children: (0, import_jsx_runtime8.jsxs)("table", { className: "file-table is-options is-stacking", style: { "--file-table-columns": t.length + 1 }, children: [(0, import_jsx_runtime8.jsx)("caption", { className: "file-visually-hidden", children: e2 }), (0, import_jsx_runtime8.jsx)("thead", { children: (0, import_jsx_runtime8.jsxs)("tr", { children: [(0, import_jsx_runtime8.jsx)("th", { scope: "col", className: "file-table-corner", children: (0, import_jsx_runtime8.jsx)("span", { className: "file-visually-hidden", children: r.attribute }) }), t.map((a, s) => (0, import_jsx_runtime8.jsxs)("th", { scope: "col", style: i(s, 0), children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-strong", children: a.name }), (0, import_jsx_runtime8.jsx)("span", { className: "file-secondary", children: a.number })] }, a.number))] }) }), (0, import_jsx_runtime8.jsx)("tbody", { children: n.map((a, s) => (0, import_jsx_runtime8.jsxs)("tr", { children: [(0, import_jsx_runtime8.jsx)("th", { scope: "row", children: a.label }), a.values.map((l2, c) => (0, import_jsx_runtime8.jsxs)("td", { className: a.best === c ? "is-best" : void 0, style: i(c, s + 1), children: [(0, import_jsx_runtime8.jsx)("span", { className: "file-cell-label", children: a.label }), (0, import_jsx_runtime8.jsx)("bdi", { children: l2 })] }, c))] }, a.label)) })] }) });
  }
  function on({ items: e2, label: t, title: n = t, layout: r = "grid", bleed: o = r === "strip" && e2.length > 1 }) {
    let i = R2(), a = Te2(), s = V(), [l2, c] = (0, import_react12.useState)(null), u = e2.map((p, f2) => (0, import_jsx_runtime8.jsx)("button", { type: "button", className: "file-photo-zoom", "aria-label": i.fullScreen(p.alt), onClick: () => c(f2), children: (0, import_jsx_runtime8.jsx)("img", { src: p.src, alt: p.alt, style: K(p), loading: "lazy" }) }, p.src)), d = e2.length === 1 ? " is-single" : "";
    return (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [r === "strip" && e2.length > 1 ? (0, import_jsx_runtime8.jsx)(Qn, { ...a, ...s, bleed: o, className: "file-photos", "data-layout": "strip", role: "region", "aria-label": t, tabIndex: 0, children: u }) : (0, import_jsx_runtime8.jsx)("div", { ...r === "strip" ? a : {}, ...s, className: `file-photos${d}${r === "strip" && o ? " file-bleed" : ""}`, "data-layout": r, role: "region", "aria-label": t, children: u }), l2 !== null && (0, import_jsx_runtime8.jsx)(xe2, { photos: e2, start: l2, title: n, onClose: () => c(null) })] });
  }
  function Jo({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("footer", { ...V(), className: "file-closing", children: e2 });
  }
  var mu = (0, import_jsx_runtime9.jsx)("svg", { "aria-hidden": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: (0, import_jsx_runtime9.jsx)("path", { d: "M11.5497 2.03292C11.7307 1.65569 12.2693 1.65569 12.4503 2.03292L15.0189 7.38732C15.0918 7.53919 15.2367 7.64404 15.4041 7.66599L21.3154 8.44106C21.732 8.49569 21.8986 9.0078 21.5935 9.29588L17.2708 13.3775C17.1479 13.4935 17.0924 13.6637 17.1232 13.8297L18.2087 19.6603C18.2853 20.0717 17.8494 20.388 17.4803 20.1888L12.2376 17.3585C12.0894 17.2785 11.9106 17.2785 11.7624 17.3585L6.51969 20.1888C6.15063 20.388 5.71473 20.0717 5.79132 19.6603L6.87675 13.8297C6.90764 13.6637 6.8521 13.4935 6.7292 13.3775L2.40651 9.29588C2.10142 9.0078 2.26803 8.49569 2.68463 8.44106L8.5959 7.66599C8.7633 7.64404 8.90823 7.53919 8.98108 7.38732L11.5497 2.03292Z" }) });
  var ys = (e2) => String(e2);
  var tt2 = "var(--ds-teal)";
  var tr = ["var(--ds-ink-2)", "var(--ds-ink-3)", "var(--ds-ink-4)"];
  var an = (e2) => tr[e2 % tr.length];
  var wu = 350;
  function ti() {
    let [e2, t] = (0, import_react7.useState)(null), [n, r] = (0, import_react7.useState)(wu);
    return (0, import_react7.useLayoutEffect)(() => {
      if (!e2) return;
      let o = () => {
        let a = Math.round(e2.getBoundingClientRect().width);
        a > 0 && r(a);
      };
      o();
      let i = new ResizeObserver(o);
      return i.observe(e2), () => i.disconnect();
    }, [e2]), [t, n];
  }
  function $e2({ label: e2, summary: t }) {
    return (0, import_jsx_runtime10.jsxs)("div", { className: "file-chart-head", children: [(0, import_jsx_runtime10.jsx)("span", { children: e2 }), t && (0, import_jsx_runtime10.jsx)("span", { children: t })] });
  }
  function ni(e2, t) {
    if (e2.some((i) => !Number.isFinite(i))) throw new RangeError("Chart values must be finite; use null for missing line observations.");
    let n = Math.min(...e2), r = Math.max(...e2);
    if (t) {
      if (!t.every(Number.isFinite) || t[0] >= t[1] || t[0] > n || t[1] < r) throw new RangeError("Chart bounds must be finite, ascending and contain every value.");
      return t;
    }
    let o = n === r ? Math.max(Math.abs(n) * 0.15, 1) : (r - n) * 0.15;
    return [n - o, r + o];
  }
  var bs = (e2) => [...e2].reduce((t, n) => t + (n >= "\u2E80" ? 2 : 1), 0);
  function ku(e2) {
    let t = Math.floor(30 / e2.length);
    return e2.length <= 5 && e2.every((n) => bs(n.label) <= t * 2 && n.label.split(/\s+/).every((r) => bs(r) <= t));
  }
  function ri({ label: e2, data: t, format: n = ys, max: r, orientation: o = ku(t) ? "columns" : "bars" }) {
    let i = R2(), a = V(), [s, l2] = ti();
    if (t.length === 0) return (0, import_jsx_runtime10.jsxs)("div", { ...a, className: "file-chart", children: [(0, import_jsx_runtime10.jsx)($e2, { label: e2 }), (0, import_jsx_runtime10.jsx)("p", { children: i.noData })] });
    let c = [0, ...t.map((v) => v.value)], u = Math.min(...c), d = Math.max(...c), p = u === d ? 1 : (d - u) * 0.15, f2 = [u < 0 ? u - p : 0, d > 0 ? d + p : u < 0 ? 0 : 1], g = ni(c, r === void 0 ? f2 : [u, r]), b = Ge2({ domain: g, range: o === "bars" ? [0, 250] : [120, 0] }), m = jn({ domain: t.map((v, L2) => L2), range: [0, l2], paddingInner: 0.35, paddingOuter: 0.35 / 2 });
    return (0, import_jsx_runtime10.jsxs)("div", { ...a, className: "file-chart file-drawn-chart", children: [(0, import_jsx_runtime10.jsx)($e2, { label: e2 }), o === "bars" ? u < 0 ? (0, import_jsx_runtime10.jsx)("div", { className: "file-signed-bars", children: t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("div", { children: [(0, import_jsx_runtime10.jsx)("span", { children: v.label }), (0, import_jsx_runtime10.jsxs)("svg", { viewBox: "0 -2 250 24", preserveAspectRatio: "none", "aria-hidden": "true", children: [(0, import_jsx_runtime10.jsx)("line", { x1: b(0), x2: b(0), y1: -2, y2: 22, stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" }), (0, import_jsx_runtime10.jsx)(Qt, { x: Math.min(b(0), b(v.value)), y: 2, width: Math.abs(b(v.value) - b(0)), height: 16, fill: v.highlight ? tt2 : an(L2), stroke: "var(--ds-ink-2)", vectorEffect: "non-scaling-stroke" })] }), (0, import_jsx_runtime10.jsx)("strong", { children: (0, import_jsx_runtime10.jsx)("bdi", { children: v.valueLabel ?? n(v.value) }) })] }, L2)) }) : (0, import_jsx_runtime10.jsx)("div", { className: "file-filled-bars", children: t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("div", { className: "file-filled-bar", children: [(0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-fill", style: { width: v.value > 0 ? `max(8px, ${v.value / (r ?? d) * 100}%)` : 0, background: tt2 } }), v.icon && (0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-icon", "aria-hidden": "true", children: v.icon }), (0, import_jsx_runtime10.jsx)("span", { className: "file-filled-bar-label", children: v.label }), (0, import_jsx_runtime10.jsxs)("span", { className: "file-filled-bar-value", children: [(0, import_jsx_runtime10.jsx)("bdi", { children: v.valueLabel ?? n(v.value) }), v.note && (0, import_jsx_runtime10.jsxs)("span", { className: "file-filled-bar-note", children: [" ", (0, import_jsx_runtime10.jsx)("bdi", { children: v.note })] })] })] }, L2)) }) : (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [(0, import_jsx_runtime10.jsxs)("svg", { ref: s, viewBox: `0 -20 ${l2} 160`, role: "img", "aria-label": `${e2}: ${t.map((v) => `${v.label} ${v.valueLabel ?? n(v.value)}`).join(", ")}`, children: [b.ticks(3).map((v) => (0, import_jsx_runtime10.jsx)("line", { x1: 0, x2: l2, y1: b(v), y2: b(v), stroke: v === 0 ? "var(--ds-ink-2)" : "var(--ds-hairline)" }, v)), t.map((v, L2) => (0, import_jsx_runtime10.jsxs)("g", { children: [(0, import_jsx_runtime10.jsx)(Qt, { x: m(L2), y: Math.min(b(0), b(v.value)), width: m.bandwidth(), height: Math.abs(b(v.value) - b(0)), fill: v.highlight ? tt2 : an(L2), stroke: "var(--ds-ink-2)" }), (0, import_jsx_runtime10.jsx)("text", { x: m(L2) + m.bandwidth() / 2, y: b(v.value) + (v.value < 0 ? 16 : -6), textAnchor: "middle", fill: "var(--ds-ink-2)", fontSize: 13, children: v.valueLabel ?? n(v.value) })] }, L2))] }), (0, import_jsx_runtime10.jsx)("div", { className: "file-bar-labels", children: t.map((v, L2) => (0, import_jsx_runtime10.jsx)("span", { children: v.label }, L2)) })] })] });
  }
  function oi({ children: e2 }) {
    return (0, import_jsx_runtime11.jsx)("div", { ...V(), className: "file-photo-cards", children: e2 });
  }
  function ii({ name: e2, detail: t, icon: n, photo: r, checked: o = false, open: i, onOpenChange: a, children: s }) {
    let [l2, c] = (0, import_react19.useState)(false), u = import_react19.Children.count(s) > 0, d = (f2) => {
      c(f2), a?.(f2);
    }, p = (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [(0, import_jsx_runtime11.jsxs)("span", { className: "file-photo-card-photo", children: [(0, import_jsx_runtime11.jsx)(Io, { icon: n }), r?.src && (0, import_jsx_runtime11.jsx)("img", { src: r.src, alt: r.alt, style: K(r), loading: "lazy" }), o && (0, import_jsx_runtime11.jsx)("span", { className: "file-row-check file-photo-card-check", role: "checkbox", "aria-checked": true, "aria-readonly": "true", "aria-label": e2 })] }), (0, import_jsx_runtime11.jsxs)("span", { className: "file-photo-card-text", children: [(0, import_jsx_runtime11.jsx)("span", { className: "file-strong", children: e2 }), t && (0, import_jsx_runtime11.jsx)("span", { className: "file-row-detail", children: t })] })] });
    return (0, import_jsx_runtime11.jsxs)("div", { ...V("loop"), className: "file-photo-card", children: [u ? (0, import_jsx_runtime11.jsx)("button", { type: "button", className: "file-photo-card-open", "aria-haspopup": "dialog", onClick: () => d(true), children: p }) : p, u && (i ?? l2) && (0, import_jsx_runtime11.jsx)(ws, { name: e2, detail: t, photo: r, onClose: () => d(false), children: s })] });
  }
  function ws({ name: e2, detail: t, photo: n, onClose: r, children: o }) {
    let i = (0, import_react19.useRef)(null), a = wt(i, true), s = () => a(r);
    return (0, import_jsx_runtime11.jsxs)("dialog", { ref: i, className: "file-drawer", "aria-label": e2, tabIndex: -1, onCancel: (l2) => {
      l2.preventDefault(), s();
    }, onClick: (l2) => {
      if (l2.target !== l2.currentTarget) return;
      let c = l2.currentTarget.getBoundingClientRect();
      (l2.clientX < c.left || l2.clientX > c.right || l2.clientY < c.top || l2.clientY > c.bottom) && s();
    }, children: [(0, import_jsx_runtime11.jsx)("div", { className: "file-drawer-header", children: (0, import_jsx_runtime11.jsx)(Je2, { onClick: s }) }), n?.src && (0, import_jsx_runtime11.jsx)("img", { className: "file-drawer-photo", src: n.src, alt: n.alt, style: K(n) }), (0, import_jsx_runtime11.jsxs)("hgroup", { className: "file-drawer-title", children: [(0, import_jsx_runtime11.jsx)("h2", { className: "file-group-heading", children: e2 }), t && (0, import_jsx_runtime11.jsx)("p", { className: "file-secondary", children: t })] }), (0, import_jsx_runtime11.jsx)("div", { className: "file-drawer-body", children: o })] });
  }
  var Eu = "M0.42 3.09L1.61 2.89L0.48 2.69L1.62 2.43L0.99 2.17L1.97 2.13L1.43 1.9L2.46 1.86L2.15 1.73L2.75 1.64L2.37 1.39L3.35 0.96L2.98 0.79L8.51 0.11L26.87 0.15L26.4 0.56L27.63 0.18L31.8 0.62L38.9 0.13L45.68 0.81L47.76 0.4L55.48 0.77L56.29 1.18L55.58 1.23L58.14 1.65L59.81 1.57L60.9 0.86L60.75 1.02L60.99 1.16L60.77 1.29L60.96 1.36L60.12 1.53L61 1.98L60.66 2.11L60.78 2.4L60.62 2.54L60.91 2.62L60.59 2.74L60.77 2.86L60.64 3.13L60.21 3.27L60.83 4.03L60.31 4.49L60.77 4.95L60.3 5.23L60.56 5.37L60.37 5.65L60.88 5.7L60.33 5.9L60.73 6.04L60.24 6.22L60.41 6.56L53.72 6.69L51.56 7.12L53.3 7.17L53.68 7.37L52.95 7.49L43.88 7.49L43.34 7.17L44.31 7.17L44.04 6.91L36.19 6.62L21.85 7.21L21.55 6.53L20.27 6.65L21.36 6.91L19.71 7.23L16.12 7.16L16.75 7.45L16.16 7.64L16.78 7.65L15.91 7.79L6.54 7.78L2.19 7.22L2.59 6.92L1.52 6.51L1.67 6.34L1.46 6.11L1.89 6.11L1.25 5.8L1.75 5.46L1.07 5.17L1.42 5.03L1.18 4.66L1.6 4.6L0.78 4.06L1.65 3.81L0.57 3.8L1.45 3.75L1.26 3.62L1.67 3.27L1.31 3.25L1.96 3.02L0.68 3.51ZM4.51 7.91L5.27 7.67ZM11.88 7.73L12.5 7.71ZM18.52 7.52L19.25 7.58ZM48.59 7.44L49.2 7.51ZM56.71 7.35L57.69 7.39ZM46.44 7.35L47.22 7.29ZM42.12 7.21L42.92 7.23ZM40.43 7.11L41.23 7.11ZM44.47 7.25L44.94 7.28ZM19.76 7.21L20.66 7.19ZM54.52 7.24L55.14 7.2ZM46.78 7.12L49.14 7.11ZM25.38 7L25.99 7.05ZM40.06 7.06L40.64 6.92ZM17.92 6.98L18.45 6.98ZM31.56 6.87L32.37 6.87ZM51.56 6.74L53.26 6.67ZM59.1 6.78L59.62 6.72ZM21.76 6.42L22.95 6.75ZM16.15 6.52L16.67 6.42ZM17.54 6.49L18.05 6.51ZM0.81 3.97L1.43 3.86ZM58.65 2.16L59.99 2.16ZM0 2.15L0.9 2.03ZM57.21 1.79L57.78 2.15L58.45 1.72ZM0.39 1.96L0.96 1.94ZM59.2 1.89L60.35 1.77ZM55.93 1.38L57.07 1.33ZM59.1 1.38L59.57 1.39ZM57.17 1.29L58.35 1.28ZM59.18 1.23L59.86 1.17ZM55.19 1.1L55.75 1.02ZM53.92 1.05L54.38 1.08ZM2.03 0.84L2.99 0.9ZM59.36 1.02L59.87 1.09ZM56.26 0.83L56.73 0.76ZM46.89 0.54L47.4 0.59ZM48.54 0.56L51.82 0.61ZM28.76 0.57L29.23 0.53ZM30.84 0.35L32.27 0.45ZM32.23 0.33L33.89 0.31ZM39.33 0.17L40.33 0.19Z";
  var Au = "0 0 61 8";
  var ks = "http://www.w3.org/2000/svg";
  var Ls = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function Du(e2) {
    let t = [];
    for (let n of e2.filter((r) => r.width > 0 && r.height > 0).sort((r, o) => r.top - o.top || r.left - o.left)) {
      let r = n.top + n.height / 2, o = t.find((s) => r > s.top && r < s.top + s.height);
      if (!o) {
        t.push({ ...n });
        continue;
      }
      let i = Math.max(o.left + o.width, n.left + n.width), a = Math.max(o.top + o.height, n.top + n.height);
      o.left = Math.min(o.left, n.left), o.top = Math.min(o.top, n.top), o.width = i - o.left, o.height = a - o.top, o.size = Math.max(o.size, n.size);
    }
    return t;
  }
  function Iu(e2, t, n) {
    if (n.length === 0) return "loop";
    if (e2 === "stroke" || e2 === "loop") return e2;
    let r = n[n.length - 1];
    return n.length <= 3 && t.height <= r.top + r.height - n[0].top + 48 ? "stroke" : "loop";
  }
  function Fu(e2) {
    let t = Math.round(Math.max(160, Math.min(550, 1400 / e2)));
    return Array.from({ length: e2 }, (n, r) => ({ ms: t, wait: Math.round(r * t * 0.9) }));
  }
  function Vu(e2, t, n, r, o, i) {
    let a = n - e2 - 2 * o, s = r - t - 2 * o, l2 = Math.PI / 2 * o, c = (d, p, f2, g) => {
      let b = f2 + g / l2 * (Math.PI / 2);
      return [d + o * Math.cos(b), p + o * Math.sin(b), Math.cos(b), Math.sin(b)];
    }, u = i;
    return u < a ? [e2 + o + u, t, 0, -1] : (u -= a, u < l2 ? c(n - o, t + o, -Math.PI / 2, u) : (u -= l2, u < s ? [n, t + o + u, 1, 0] : (u -= s, u < l2 ? c(n - o, r - o, 0, u) : (u -= l2, u < a ? [n - o - u, r, 0, 1] : (u -= a, u < l2 ? c(e2 + o, r - o, Math.PI / 2, u) : (u -= l2, u < s ? [e2, r - o - u, -1, 0] : c(e2 + o, t + o, Math.PI, u - s)))))));
  }
  var te2 = (e2) => Math.round(e2 * 10) / 10;
  function Hu(e2, t) {
    let r = 7 + e2 + 3, o = 7 + t + 3, i = Math.min(18, (r - 4) / 4, (o - 4) / 4), a = r - 4 - 2 * i, s = 2 * (a + o - 4 - 2 * i) + 2 * Math.PI * i, l2 = a * 0.22, c = a * 0.42, u = Math.round(Math.max(24, Math.min(160, (s + c) / 8))), d = [];
    for (let f2 = 0; f2 <= u; f2++) {
      let g = (s + c) * f2 / u, [b, m, v, L2] = Vu(4, 4, r, o, i, (l2 + g) % s), M2 = (g < s ? -1 + 4.7 * (g / s) : 3.7 + 3.2 * ((g - s) / c)) + 0.7 * Math.sin(g / 23 + e2) + 0.4 * Math.sin(g / 9 + t);
      d.push([b + v * M2, m + L2 * M2]);
    }
    let p = `M${te2(d[0][0])} ${te2(d[0][1])}`;
    for (let f2 = 0; f2 < d.length - 1; f2++) {
      let g = d[Math.max(0, f2 - 1)], b = d[f2], m = d[f2 + 1], v = d[Math.min(d.length - 1, f2 + 2)];
      p += `C${te2(b[0] + (m[0] - g[0]) / 6)} ${te2(b[1] + (m[1] - g[1]) / 6)} ${te2(m[0] - (v[0] - b[0]) / 6)} ${te2(m[1] - (v[1] - b[1]) / 6)} ${te2(m[0])} ${te2(m[1])}`;
    }
    return p;
  }
  function Bu(e2, t) {
    return Math.round(Math.max(600, Math.min(1100, 400 + (e2 + t) * 0.96)));
  }
  function _u(e2) {
    for (let t of e2.querySelectorAll("[data-live-mark-text]")) if (t.closest("[data-live-id]") === e2) return t;
    return e2;
  }
  function zu(e2) {
    let t = [], n = e2.closest("dialog"), r = document.createTreeWalker(e2, NodeFilter.SHOW_TEXT), o = document.createRange();
    for (let i = r.nextNode(); i; i = r.nextNode()) {
      let a = i.parentElement;
      if (a.closest(".file-visually-hidden") || a.closest("dialog") !== n) continue;
      let s = parseFloat(getComputedStyle(a).fontSize);
      o.selectNodeContents(i);
      for (let l2 of o.getClientRects()) t.push({ left: l2.left, top: l2.top, width: l2.width, height: l2.height, size: s });
    }
    return t;
  }
  function Ms(e2) {
    for (let n of e2.children) if (n.hasAttribute("data-live-marks")) return n;
    let t = document.createElement("div");
    return t.setAttribute("data-live-marks", ""), t.setAttribute("aria-hidden", "true"), e2.appendChild(t);
  }
  function Ss(e2, t, n, r, o, i, a) {
    let s = document.createElementNS(ks, "svg");
    s.setAttribute("data-live-drawn", e2), s.setAttribute("data-live-for", t), s.setAttribute("viewBox", r), s.setAttribute("preserveAspectRatio", "none"), s.style.cssText = `left:${te2(n.left)}px;top:${te2(n.top)}px;width:${te2(n.width)}px;height:${te2(n.height)}px;--file-live-mark-ms:${i}ms;--file-live-mark-wait:${a}ms`;
    let l2 = document.createElementNS(ks, "path");
    return l2.setAttribute("d", o), e2 === "loop" && l2.setAttribute("pathLength", "1"), s.appendChild(l2), s;
  }
  function qu(e2, t) {
    let n = () => {
      o.disconnect(), clearTimeout(i);
    }, r = () => {
      n(), t();
    }, o = new IntersectionObserver((a) => a.some((s) => s.intersectionRatio >= 0.5) && r(), { threshold: 0.5 }), i = setTimeout(r, 700);
    return o.observe(e2), n;
  }
  var nr = class {
    drawn = /* @__PURE__ */ new Map();
    point(t, n, r) {
      let o = this.drawn.get(t);
      if (o?.id === n && o.element === r) {
        o.nodes.length > 0 && this.stay(t, o);
        return;
      }
      o && this.release(o, 200);
      let i = { id: n, element: r, nodes: [], drawMs: 0, stop: () => {
      } };
      this.drawn.set(t, i), i.stop = qu(r, () => this.draw(t, i));
    }
    check() {
      for (let [t, n] of this.drawn) {
        if (!n.place) continue;
        let r = n.element.isConnected ? this.place(n.element) : void 0;
        r && Math.abs(r.left - n.place.left) < 1 && Math.abs(r.top - n.place.top) < 1 && Math.abs(r.width - n.place.width) < 1 && Math.abs(r.height - n.place.height) < 1 || (this.drawn.delete(t), this.release(n, 200));
      }
    }
    area(t) {
      return t.closest("dialog") ?? document.body;
    }
    within(t, n) {
      let r = Ms(this.area(t)).getBoundingClientRect();
      return { left: n.left - r.left, top: n.top - r.top, width: n.width, height: n.height };
    }
    place(t) {
      return this.within(t, t.getBoundingClientRect());
    }
    draw(t, n) {
      if (!n.element.isConnected) {
        this.drawn.delete(t);
        return;
      }
      let r = Ms(this.area(n.element)), o = this.place(n.element), i = Du(zu(_u(n.element)));
      if (Iu(n.element.getAttribute("data-live-mark"), o, i) === "stroke") {
        let a = Fu(i.length);
        if (i.forEach((s, l2) => {
          let c = this.within(n.element, s), u = { left: c.left - 0.18 * s.size, top: c.top + c.height - (0.13 + 0.42) * s.size, width: c.width + 2 * 0.18 * s.size, height: 0.42 * s.size };
          n.nodes.push(Ss("stroke", n.id, u, Au, Eu, a[l2].ms, a[l2].wait));
        }), n.drawMs = a[a.length - 1].wait + a[a.length - 1].ms, getComputedStyle(n.element).direction === "rtl") for (let s of n.nodes) s.setAttribute("data-rtl", "");
      } else {
        let s = Math.max(o.left, 10), l2 = Math.min(o.left + o.width, this.area(n.element).clientWidth - 10) - s, c = { left: s - 7, top: o.top - 7, width: l2 + 14, height: o.height + 14 };
        n.drawMs = Bu(l2, o.height), n.nodes.push(Ss("loop", n.id, c, `0 0 ${te2(c.width)} ${te2(c.height)}`, Hu(l2, o.height), n.drawMs, 0));
      }
      Ls() && (n.drawMs = 0), n.place = o;
      for (let a of n.nodes) r.appendChild(a);
      r.getBoundingClientRect();
      for (let a of n.nodes) a.setAttribute("data-phase", "shown");
      this.stay(t, n);
    }
    stay(t, n) {
      clearTimeout(n.hold), n.hold = setTimeout(() => {
        this.drawn.get(t) === n && this.drawn.delete(t), this.release(n, 400);
      }, n.drawMs + 1100);
    }
    release(t, n) {
      t.stop(), clearTimeout(t.hold);
      for (let r of t.nodes) {
        if (Ls()) {
          r.remove();
          continue;
        }
        r.style.setProperty("--file-live-mark-fade", `${n}ms`), r.setAttribute("data-phase", "leaving"), setTimeout(() => r.remove(), n);
      }
    }
  };
  var Uu = 30;
  var ju = 500;
  var Zu = 250;
  var Ku = 5;
  var Gu = 360;
  var Yu = 200;
  var Xu = 2e3;
  var Ju = 280;
  var Qu = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  var rr = () => [...document.querySelectorAll("[data-live-id]")];
  var ai = () => [...document.querySelectorAll("[data-live-reveal]")];
  var Ns = [];
  var ed = /* @__PURE__ */ new Set(["PhotoCard"]);
  var Cs = 16;
  function td(e2, t) {
    let n = e2.getBoundingClientRect(), r = e2.querySelector(".file-drawer-header")?.getBoundingClientRect().bottom ?? n.top, o = n.bottom - (parseFloat(getComputedStyle(e2).scrollPaddingBottom) || 0), i = t.getBoundingClientRect(), a = o - r - i.height, s = a > 2 * Cs ? a / 2 : Cs, l2 = matchMedia("(prefers-reduced-motion: reduce)").matches;
    e2.scrollTo({ top: e2.scrollTop + i.top - r - s, behavior: l2 ? "auto" : "smooth" });
  }
  function sn(e2, t) {
    let n = e2.nodes;
    return t.op === "update" ? n[t.id] !== void 0 : t.op === "add" ? !t.parent || n[t.parent] !== void 0 : true;
  }
  var si = class {
    constructor(t) {
      this.runtime = t;
    }
    base = Pi();
    data = this.base;
    seq = null;
    own = [];
    sending = Promise.resolve();
    reading = false;
    pending = [];
    started = false;
    listeners = /* @__PURE__ */ new Set();
    marks = new nr();
    open = null;
    details = /* @__PURE__ */ new Set();
    entering = /* @__PURE__ */ new Map();
    gliding = /* @__PURE__ */ new WeakMap();
    enterSlot = 0;
    itemOf = /* @__PURE__ */ new WeakMap();
    lists = /* @__PURE__ */ new Map();
    subscribe = (t) => (this.listeners.add(t), () => {
      this.listeners.delete(t);
    });
    getData = () => this.data;
    getOpen = () => this.open;
    setOpen(t) {
      this.open !== t && (this.open = t, this.emit());
    }
    holdDetail(t) {
      return this.details.add(t), () => {
        this.details.delete(t);
      };
    }
    drawerOf(t) {
      let n = this.data.nodes;
      for (let r = t; r !== void 0; r = Object.keys(n).find((o) => n[o].children.includes(r))) {
        let o = n[r];
        if (o && o.children.length > 0 && (ed.has(o.type) || this.details.has(r))) return r;
      }
      return null;
    }
    start() {
      if (this.started || typeof window > "u") return;
      this.started = true;
      let t = this.runtime()?.live;
      t?.subscribe((r) => this.receive(r));
      let n = this.read();
      n && t?.hold?.(n);
    }
    item(t) {
      let n = this.data.nodes[t];
      if (n?.type !== Ft) return;
      let r = this.itemOf.get(n);
      return r || (r = { ...n.props, id: t }, this.itemOf.set(n, r)), r;
    }
    items(t) {
      let n = this.data.nodes[t];
      if (n?.type !== It) return Ns;
      let r = n.children.map((a) => this.data.nodes[a]), o = this.lists.get(t);
      if (o?.collection === n && r.every((a, s) => a === o.nodes[s])) return o.items;
      let i = n.children.map((a) => this.item(a));
      return this.lists.set(t, { collection: n, nodes: r, items: i }), i;
    }
    emit() {
      for (let t of [...this.listeners]) t();
    }
    read() {
      let t = this.runtime();
      if (!(this.reading || !t?.request)) return this.reading = true, t.request("live.read", null).then((n) => {
        this.reading = false, n.status === "ok" && typeof n.seq == "number" && typeof n.data == "string" && (this.seq === null || n.seq > this.seq) ? this.load(n.seq, JSON.parse(n.data)) : this.drain(), n.status === "ok" && this.readBehind();
      }, () => {
        this.reading = false, this.drain();
      });
    }
    readBehind() {
      let t = this.seq, n = this.own.filter((o) => o.at !== void 0 && (t === null || o.at > t));
      if (n.length === 0) return;
      let r = n[n.length - 1];
      r.behind = (r.behind ?? 0) + 1, r.behind === 1 ? this.read() : r.behind <= Ku && setTimeout(() => {
        this.own.includes(r) && this.read();
      }, Zu * 2 ** (r.behind - 2));
    }
    load(t, n) {
      this.base = n, this.seq = t, this.show(), this.drain();
    }
    show() {
      let t = this.seq;
      t !== null && (this.own = this.own.filter((n) => n.at === void 0 || n.at > t)), this.data = this.own.reduce((n, r) => sn(n, r.op) ? Vt(n, r.op) : n, this.base);
    }
    drain() {
      let t = this.pending;
      this.pending = [];
      for (let n of t) this.apply(n);
      this.emit();
    }
    inStep(t) {
      return this.seq !== null && t.seq === this.seq + 1;
    }
    apply(t) {
      this.inStep(t) && (sn(this.base, t.op) && (this.base = Vt(this.base, t.op)), this.seq = t.seq, this.show());
    }
    change(t) {
      let n = new Map(rr().map((o) => [o, o.getBoundingClientRect()])), r = new Set(ai());
      t(), this.emit(), requestAnimationFrame(() => this.settle(n, r));
    }
    write(t) {
      sn(this.data, t) && this.change(() => {
        this.base = Vt(this.base, t), this.show();
      });
    }
    edit(t) {
      let n = this.runtime();
      if (!n?.request) return this.write(t);
      if (!sn(this.data, t)) return;
      let r = { op: t };
      this.change(() => {
        this.own.push(r), this.show();
      });
      let o = async () => {
        for (; ; ) {
          let i = await n.request("live.write", { op: t }).catch(() => ({ status: "unknown" }));
          if (i.status !== "rate_limited") return i;
          await new Promise((a) => setTimeout(a, Math.max(i.retryAfterMs ?? 0, ju)));
        }
      };
      this.sending = this.sending.then(o).then((i) => this.answer(r, i)).catch((i) => {
        console.error(i), this.own = this.own.filter((a) => a !== r), this.show(), this.read();
      });
    }
    answer(t, n) {
      if (this.own.includes(t)) {
        if (n.status === "local") return this.own = this.own.filter((r) => r !== t), this.change(() => {
          sn(this.base, t.op) && (this.base = Vt(this.base, t.op)), this.show();
        });
        if (n.status === "ok" && typeof n.seq == "number") return n.applied ? t.at = n.seq : this.own = this.own.filter((r) => r !== t), n.applied && !this.reading && this.inStep({ seq: n.seq }) ? this.change(() => this.apply({ seq: n.seq, op: t.op })) : ((this.seq === null || n.seq > this.seq) && this.read(), this.change(() => this.show()));
        this.own = this.own.filter((r) => r !== t), this.change(() => this.show()), n.status === "unknown" && this.read();
      }
    }
    receive(t) {
      if (t.kind === "resync") this.read();
      else if (t.kind === "op") {
        if (this.seq !== null && t.seq <= this.seq) return;
        if (this.reading || !this.inStep(t)) {
          this.pending.push(t), this.read();
          return;
        }
        let n = this.data.nodes, r = new Map(rr().map((i) => [i, i.getBoundingClientRect()])), o = new Set(ai());
        this.apply(t), t.op.op === "add" && !(t.op.id in n) && this.entering.set(t.op.id, this.nextEnter()), this.emit(), requestAnimationFrame(() => this.settle(r, o));
      } else this.setOpen(this.drawerOf(t.id)), this.focus(t, Uu);
    }
    nextEnter() {
      let t = performance.now();
      return this.enterSlot = Math.min(Math.max(t, this.enterSlot + Yu), t + Xu), this.enterSlot - t;
    }
    settle(t, n) {
      let r = rr();
      for (let s of r) this.gliding.get(s)?.cancel();
      let o = ai().filter((s) => !n.has(s));
      for (let s of o) {
        let l2 = r.find((c) => s.contains(c) && this.entering.has(c.getAttribute("data-live-id")));
        this.enter(s, l2 ? this.entering.get(l2.getAttribute("data-live-id")) : this.nextEnter());
      }
      let i = new Map(r.map((s) => [s, s.getBoundingClientRect()])), a = /* @__PURE__ */ new Map();
      for (let s of r) {
        let l2 = t.get(s), c = this.entering.get(s.getAttribute("data-live-id"));
        if (!l2) {
          c !== void 0 && !o.some((b) => b.contains(s)) && this.enter(s, c);
          continue;
        }
        let u = i.get(s), d = { x: l2.left - u.left, y: l2.top - u.top };
        a.set(s, d);
        let p = s.parentElement?.closest("[data-live-id]"), f2 = (p && a.get(p)) ?? { x: 0, y: 0 }, g = { x: d.x - f2.x, y: d.y - f2.y };
        Math.abs(g.x) < 1 && Math.abs(g.y) < 1 || matchMedia("(prefers-reduced-motion: reduce)").matches || this.gliding.set(s, s.animate([{ transform: `translate(${g.x}px, ${g.y}px)` }, { transform: "none" }], { duration: Ju, easing: Qu }));
      }
      this.entering.clear(), this.marks.check();
    }
    enter(t, n) {
      t.style.setProperty("--file-live-enter-delay", `${Math.round(n)}ms`), t.setAttribute("data-live-enter", ""), setTimeout(() => this.endEnter(t), n + Gu);
    }
    endEnter(t) {
      t.removeAttribute("data-live-enter"), t.style.removeProperty("--file-live-enter-delay");
    }
    focus(t, n) {
      let r = rr().find((i) => i.getAttribute("data-live-id") === t.id);
      if (!r) {
        n > 0 && requestAnimationFrame(() => this.focus(t, n - 1));
        return;
      }
      if (this.open === t.id) return;
      let o = r.closest("dialog");
      o ? td(o, r) : this.runtime()?.live?.reveal(t.request, r);
      for (let i = r; i; i = i.parentElement?.closest("[data-live-id]")) this.endEnter(i), this.gliding.get(i)?.cancel();
      this.marks.point(t.actor, t.id, r);
    }
  };
  var X2 = new si(() => window.instinctFile);
  function ln(e2, t) {
    return X2.start(), (0, import_react20.useSyncExternalStore)(X2.subscribe, e2, () => t);
  }
  function ir() {
    return ln(X2.getOpen, null);
  }
  function St(e2) {
    return ln(() => X2.getData().nodes[e2], void 0);
  }
  function Oe2(e2) {
    return typeof e2 == "string" ? e2 : "";
  }
  function ad({ props: e2, children: t }) {
    let n = (0, import_react6.useContext)(vt), r = ir() === n;
    return (0, import_jsx_runtime12.jsx)(ii, { ...e2, open: r, onOpenChange: (o) => X2.setOpen(o ? n : null), children: t });
  }
  var Ps = { Region: (e2, t) => (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: t }), Group: (e2, t) => (0, import_jsx_runtime12.jsx)(Vo, { ...e2, children: t }), Rows: (e2, t) => (0, import_jsx_runtime12.jsx)(Ho, { ...e2, children: t }), PhotoCards: (e2, t) => (0, import_jsx_runtime12.jsx)(oi, { children: t }), Text: (e2, t) => (0, import_jsx_runtime12.jsx)(_o, { children: t }), Header: (e2) => (0, import_jsx_runtime12.jsx)(Fo, { ...e2 }), Row: (e2) => (0, import_jsx_runtime12.jsx)(Bo, { ...e2 }), PhotoCard: (e2, t) => (0, import_jsx_runtime12.jsx)(ad, { props: e2, children: t }), Facts: (e2) => (0, import_jsx_runtime12.jsx)(et2, { ...e2 }), Heading: (e2) => (0, import_jsx_runtime12.jsx)(zo, { sub: typeof e2.sub == "string" ? e2.sub : void 0, children: Oe2(e2.text) }), Paragraph: (e2) => (0, import_jsx_runtime12.jsx)(qo, { children: Oe2(e2.text) }), Bullets: (e2) => (0, import_jsx_runtime12.jsx)(Wo, { ...e2 }), KeySentence: (e2) => (0, import_jsx_runtime12.jsx)(Uo, { children: Oe2(e2.text) }), Callout: (e2) => (0, import_jsx_runtime12.jsx)(Go, { title: Oe2(e2.title), tone: e2.tone, children: Oe2(e2.text) }), NumberedList: (e2) => (0, import_jsx_runtime12.jsx)(Yo, { ...e2 }), Table: (e2) => (0, import_jsx_runtime12.jsx)(Xo, { ...e2 }), Caption: (e2) => (0, import_jsx_runtime12.jsx)(Zo, { children: Oe2(e2.text) }), Rule: () => (0, import_jsx_runtime12.jsx)(Ko, {}), Closing: (e2) => (0, import_jsx_runtime12.jsx)(Jo, { children: Oe2(e2.text) }), Figure: (e2) => (0, import_jsx_runtime12.jsx)(jo, { ...e2 }), Photos: (e2) => (0, import_jsx_runtime12.jsx)(on, { ...e2 }), BarChart: (e2) => (0, import_jsx_runtime12.jsx)(ri, { ...e2 }), ButtonLink: (e2) => (0, import_jsx_runtime12.jsx)(Eo, { ...e2, children: Oe2(e2.label) }) };
  var Rs = /* @__PURE__ */ new Set();
  function Ts(e2, t) {
    let n = `${e2}:${t}`;
    Rs.has(n) || (Rs.add(n), console.warn(`Live node "${e2}" ${t}`));
  }
  var ui = class extends import_react5.Component {
    state = { failed: false };
    static getDerivedStateFromError() {
      return { failed: true };
    }
    componentDidCatch(t) {
      Ts(this.props.id, `could not render as ${this.props.node.type}: ${t.message}`);
    }
    componentDidUpdate(t) {
      this.state.failed && t.node !== this.props.node && this.setState({ failed: false });
    }
    render() {
      return this.state.failed ? null : this.props.children;
    }
  };
  var $s = (0, import_react5.memo)(function({ id: t }) {
    let n = St(t);
    if (!n || n.type === It || n.type === Ft) return null;
    let r = Ps[n.type];
    if (!r) return Ts(t, `has unknown type "${n.type}"; this File's kit cannot render it`), null;
    let o = n.children.map((i) => (0, import_jsx_runtime13.jsx)($s, { id: i }, i));
    return (0, import_jsx_runtime13.jsx)(ui, { id: t, node: n, children: (0, import_jsx_runtime13.jsx)(vt.Provider, { value: t, children: r(n.props, o) }) });
  });
  var Us = [0, 1, 2, 3, 4].map((e2) => (0, import_jsx_runtime19.jsx)(os, { size: 12 }, e2));

  // ../../opt/files/node_modules/react-router/dist/development/chunk-BV7QT456.mjs
  var React = __toESM(require_react(), 1);
  var React2 = __toESM(require_react(), 1);
  var React3 = __toESM(require_react(), 1);
  var React4 = __toESM(require_react(), 1);
  var React9 = __toESM(require_react(), 1);
  var React8 = __toESM(require_react(), 1);
  var React7 = __toESM(require_react(), 1);
  var React6 = __toESM(require_react(), 1);
  var React5 = __toESM(require_react(), 1);
  var React10 = __toESM(require_react(), 1);
  var React11 = __toESM(require_react(), 1);
  var import_meta = {};
  var ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i;
  var PROTOCOL_RELATIVE_URL_REGEX = /^[\\/]{2}/;
  function normalizeProtocolRelativeUrl(url, protocol) {
    return protocol + url.replace(/\\/g, "/");
  }
  function isLocation(obj) {
    return typeof obj === "object" && obj != null && "pathname" in obj && "search" in obj && "hash" in obj && "state" in obj && "key" in obj;
  }
  function createMemoryHistory(options = {}) {
    let { initialEntries = ["/"], initialIndex, v5Compat = false } = options;
    let entries;
    entries = initialEntries.map(
      (entry, index2) => createMemoryLocation(
        entry,
        typeof entry === "string" ? null : entry.state,
        index2 === 0 ? "default" : void 0,
        typeof entry === "string" ? void 0 : entry.mask
      )
    );
    let index = clampIndex(
      initialIndex == null ? entries.length - 1 : initialIndex
    );
    let action = "POP";
    let listener = null;
    function clampIndex(n) {
      return Math.min(Math.max(n, 0), entries.length - 1);
    }
    function getCurrentLocation() {
      return entries[index];
    }
    function createMemoryLocation(to, state = null, key, mask) {
      let location = createLocation(
        entries ? getCurrentLocation().pathname : "/",
        to,
        state,
        key,
        mask
      );
      warning(
        location.pathname.charAt(0) === "/",
        `relative pathnames are not supported in memory history: ${JSON.stringify(
          to
        )}`
      );
      return location;
    }
    function createHref2(to) {
      return typeof to === "string" ? to : createPath(to);
    }
    let history = {
      get index() {
        return index;
      },
      get action() {
        return action;
      },
      get location() {
        return getCurrentLocation();
      },
      createHref: createHref2,
      createURL(to) {
        return new URL(createHref2(to), "http://localhost");
      },
      encodeLocation(to) {
        let path = typeof to === "string" ? parsePath(to) : to;
        return {
          pathname: path.pathname || "",
          search: path.search || "",
          hash: path.hash || ""
        };
      },
      push(to, state) {
        action = "PUSH";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state);
        index += 1;
        entries.splice(index, entries.length, nextLocation);
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 1 });
        }
      },
      replace(to, state) {
        action = "REPLACE";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state);
        entries[index] = nextLocation;
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 0 });
        }
      },
      go(delta) {
        action = "POP";
        let nextIndex = clampIndex(index + delta);
        let nextLocation = entries[nextIndex];
        index = nextIndex;
        if (listener) {
          listener({ action, location: nextLocation, delta });
        }
      },
      listen(fn) {
        listener = fn;
        return () => {
          listener = null;
        };
      }
    };
    return history;
  }
  function invariant(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function warning(cond, message) {
    if (!cond) {
      if (typeof console !== "undefined") console.warn(message);
      try {
        throw new Error(message);
      } catch (e2) {
      }
    }
  }
  function createKey() {
    return Math.random().toString(36).substring(2, 10);
  }
  function createLocation(current, to, state = null, key, mask) {
    let location = {
      pathname: typeof current === "string" ? current : current.pathname,
      search: "",
      hash: "",
      ...typeof to === "string" ? parsePath(to) : to,
      state,
      // TODO: This could be cleaned up.  push/replace should probably just take
      // full Locations now and avoid the need to run through this flow at all
      // But that's a pretty big refactor to the current test suite so going to
      // keep as is for the time being and just let any incoming keys take precedence
      key: to && to.key || key || createKey(),
      mask
    };
    return location;
  }
  function createPath({
    pathname = "/",
    search = "",
    hash = ""
  }) {
    if (search && search !== "?")
      pathname += search.charAt(0) === "?" ? search : "?" + search;
    if (hash && hash !== "#")
      pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
    return pathname;
  }
  function parsePath(path) {
    let parsedPath = {};
    if (path) {
      let hashIndex = path.indexOf("#");
      if (hashIndex >= 0) {
        parsedPath.hash = path.substring(hashIndex);
        path = path.substring(0, hashIndex);
      }
      let searchIndex = path.indexOf("?");
      if (searchIndex >= 0) {
        parsedPath.search = path.substring(searchIndex);
        path = path.substring(0, searchIndex);
      }
      if (path) {
        parsedPath.pathname = path;
      }
    }
    return parsedPath;
  }
  var _map;
  _map = /* @__PURE__ */ new WeakMap();
  function matchRoutes(routes, locationArg, basename = "/") {
    return matchRoutesImpl(routes, locationArg, basename, false);
  }
  function matchRoutesImpl(routes, locationArg, basename, allowPartial, precomputedBranches) {
    let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    let pathname = stripBasename(location.pathname || "/", basename);
    if (pathname == null) {
      return null;
    }
    let branches = precomputedBranches ?? flattenAndRankRoutes(routes);
    let matches = null;
    let decoded = decodePath(pathname);
    for (let i = 0; matches == null && i < branches.length; ++i) {
      matches = matchRouteBranch(
        branches[i],
        decoded,
        allowPartial
      );
    }
    return matches;
  }
  function convertRouteMatchToUiMatch(match, loaderData) {
    let { route, pathname, params } = match;
    return {
      id: route.id,
      pathname,
      params,
      data: loaderData[route.id],
      loaderData: loaderData[route.id],
      handle: route.handle
    };
  }
  function flattenAndRankRoutes(routes) {
    let branches = flattenRoutes(routes);
    rankRouteBranches(branches);
    return branches;
  }
  function flattenRoutes(routes, branches = [], parentsMeta = [], parentPath = "", _hasParentOptionalSegments = false) {
    let flattenRoute = (route, index, hasParentOptionalSegments = _hasParentOptionalSegments, relativePath) => {
      let meta = {
        relativePath: relativePath === void 0 ? route.path || "" : relativePath,
        caseSensitive: route.caseSensitive === true,
        childrenIndex: index,
        route
      };
      if (meta.relativePath.startsWith("/")) {
        if (!meta.relativePath.startsWith(parentPath) && hasParentOptionalSegments) {
          return;
        }
        invariant(
          meta.relativePath.startsWith(parentPath),
          `Absolute route path "${meta.relativePath}" nested under path "${parentPath}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
        );
        meta.relativePath = meta.relativePath.slice(parentPath.length);
      }
      let path = joinPaths([parentPath, meta.relativePath]);
      let routesMeta = parentsMeta.concat(meta);
      if (route.children && route.children.length > 0) {
        invariant(
          // Our types know better, but runtime JS may not!
          // @ts-expect-error
          route.index !== true,
          `Index routes must not have child routes. Please remove all child routes from route path "${path}".`
        );
        flattenRoutes(
          route.children,
          branches,
          routesMeta,
          path,
          hasParentOptionalSegments
        );
      }
      if (route.path == null && !route.index) {
        return;
      }
      branches.push({
        path,
        score: computeScore(path, route.index),
        routesMeta: routesMeta.map((meta2, i) => {
          let [matcher, params] = compilePath(
            meta2.relativePath,
            meta2.caseSensitive,
            i === routesMeta.length - 1
          );
          return {
            ...meta2,
            matcher,
            compiledParams: params
          };
        })
      });
    };
    routes.forEach((route, index) => {
      if (route.path === "" || !route.path?.includes("?")) {
        flattenRoute(route, index);
      } else {
        for (let exploded of explodeOptionalSegments(route.path)) {
          flattenRoute(route, index, true, exploded);
        }
      }
    });
    return branches;
  }
  function explodeOptionalSegments(path) {
    let segments = path.split("/");
    if (segments.length === 0) return [];
    let [first, ...rest] = segments;
    let isOptional = first.endsWith("?");
    let required = first.replace(/\?$/, "");
    if (rest.length === 0) {
      return isOptional ? [required, ""] : [required];
    }
    let restExploded = explodeOptionalSegments(rest.join("/"));
    let result = [];
    result.push(
      ...restExploded.map(
        (subpath) => subpath === "" ? required : [required, subpath].join("/")
      )
    );
    if (isOptional) {
      result.push(...restExploded);
    }
    return result.map(
      (exploded) => path.startsWith("/") && exploded === "" ? "/" : exploded
    );
  }
  function rankRouteBranches(branches) {
    branches.sort(
      (a, b) => a.score !== b.score ? b.score - a.score : compareIndexes(
        a.routesMeta.map((meta) => meta.childrenIndex),
        b.routesMeta.map((meta) => meta.childrenIndex)
      )
    );
  }
  var paramRe = /^:[\w-]+$/;
  var dynamicSegmentValue = 3;
  var indexRouteValue = 2;
  var emptySegmentValue = 1;
  var staticSegmentValue = 10;
  var splatPenalty = -2;
  var isSplat = (s) => s === "*";
  function computeScore(path, index) {
    let segments = path.split("/");
    let initialScore = segments.length;
    if (segments.some(isSplat)) {
      initialScore += splatPenalty;
    }
    if (index) {
      initialScore += indexRouteValue;
    }
    return segments.filter((s) => !isSplat(s)).reduce(
      (score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue),
      initialScore
    );
  }
  function compareIndexes(a, b) {
    let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
    return siblings ? (
      // If two routes are siblings, we should try to match the earlier sibling
      // first. This allows people to have fine-grained control over the matching
      // behavior by simply putting routes with identical paths in the order they
      // want them tried.
      a[a.length - 1] - b[b.length - 1]
    ) : (
      // Otherwise, it doesn't really make sense to rank non-siblings by index,
      // so they sort equally.
      0
    );
  }
  function matchRouteBranch(branch, pathname, allowPartial = false) {
    let { routesMeta } = branch;
    let matchedParams = {};
    let matchedPathname = "/";
    let matches = [];
    for (let i = 0; i < routesMeta.length; ++i) {
      let meta = routesMeta[i];
      let end = i === routesMeta.length - 1;
      let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
      let pattern = {
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end
      };
      let match = (
        // Use precomputed matcher if it exists
        meta.matcher && meta.compiledParams ? matchPathImpl(
          pattern,
          remainingPathname,
          meta.matcher,
          meta.compiledParams
        ) : matchPath(pattern, remainingPathname)
      );
      let route = meta.route;
      if (!match && end && allowPartial && !routesMeta[routesMeta.length - 1].route.index) {
        match = matchPath(
          {
            path: meta.relativePath,
            caseSensitive: meta.caseSensitive,
            end: false
          },
          remainingPathname
        );
      }
      if (!match) {
        return null;
      }
      Object.assign(matchedParams, match.params);
      matches.push({
        // TODO: Can this as be avoided?
        params: matchedParams,
        pathname: joinPaths([matchedPathname, match.pathname]),
        pathnameBase: normalizePathname(
          joinPaths([matchedPathname, match.pathnameBase])
        ),
        route
      });
      if (match.pathnameBase !== "/") {
        matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
      }
    }
    return matches;
  }
  function matchPath(pattern, pathname) {
    if (typeof pattern === "string") {
      pattern = { path: pattern, caseSensitive: false, end: true };
    }
    let [matcher, compiledParams] = compilePath(
      pattern.path,
      pattern.caseSensitive,
      pattern.end
    );
    return matchPathImpl(pattern, pathname, matcher, compiledParams);
  }
  function matchPathImpl(pattern, pathname, matcher, compiledParams) {
    let match = pathname.match(matcher);
    if (!match) return null;
    let matchedPathname = match[0];
    let pathnameBase = removeTrailingSlash(matchedPathname, 1);
    let captureGroups = match.slice(1);
    let params = compiledParams.reduce(
      (memo2, { paramName, isOptional }, index) => {
        if (paramName === "*") {
          let splatValue = captureGroups[index] || "";
          pathnameBase = removeTrailingSlash(
            matchedPathname.slice(0, matchedPathname.length - splatValue.length),
            1
          );
        }
        const value = captureGroups[index];
        if (isOptional && !value) {
          memo2[paramName] = void 0;
        } else {
          memo2[paramName] = (value || "").replace(/%2F/g, "/");
        }
        return memo2;
      },
      {}
    );
    return {
      params,
      pathname: matchedPathname,
      pathnameBase,
      pattern
    };
  }
  function compilePath(path, caseSensitive = false, end = true) {
    warning(
      path === "*" || !path.endsWith("*") || path.endsWith("/*"),
      `Route path "${path}" will be treated as if it were "${path.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${path.replace(/\*$/, "/*")}".`
    );
    let params = [];
    let regexpSource = "^" + path.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
      /\/:([\w-]+)(\?)?/g,
      (match, paramName, isOptional, index, str) => {
        params.push({ paramName, isOptional: isOptional != null });
        if (isOptional) {
          let nextChar = str.charAt(index + match.length);
          if (nextChar && nextChar !== "/") {
            return "/([^\\/]*)";
          }
          return "(?:/([^\\/]*))?";
        }
        return "/([^\\/]+)";
      }
    ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    if (path.endsWith("*")) {
      params.push({ paramName: "*" });
      regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
    } else if (end) {
      regexpSource += "\\/*$";
    } else if (path !== "" && path !== "/") {
      regexpSource += "(?:(?=\\/|$))";
    } else {
    }
    let matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
    return [matcher, params];
  }
  function decodePath(value) {
    try {
      return value.split("/").map((v) => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
    } catch (error) {
      warning(
        false,
        `The URL path "${value}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${error}).`
      );
      return value;
    }
  }
  function stripBasename(pathname, basename) {
    if (basename === "/") return pathname;
    if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
      return null;
    }
    let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
    let nextChar = pathname.charAt(startIndex);
    if (nextChar && nextChar !== "/") {
      return null;
    }
    return pathname.slice(startIndex) || "/";
  }
  function resolvePath(to, fromPathname = "/") {
    let {
      pathname: toPathname,
      search = "",
      hash = ""
    } = typeof to === "string" ? parsePath(to) : to;
    let pathname;
    if (toPathname) {
      toPathname = removeDoubleSlashes(toPathname);
      if (toPathname.startsWith("/") || toPathname.startsWith("\\")) {
        pathname = resolvePathname(toPathname.substring(1), "/");
      } else {
        pathname = resolvePathname(toPathname, fromPathname);
      }
    } else {
      pathname = fromPathname;
    }
    return {
      pathname,
      search: normalizeSearch(search),
      hash: normalizeHash(hash)
    };
  }
  function resolvePathname(relativePath, fromPathname) {
    let segments = removeTrailingSlash(fromPathname).split("/");
    let relativeSegments = relativePath.split("/");
    relativeSegments.forEach((segment) => {
      if (segment === "..") {
        if (segments.length > 1) segments.pop();
      } else if (segment !== ".") {
        segments.push(segment);
      }
    });
    return segments.length > 1 ? segments.join("/") : "/";
  }
  function getInvalidPathError(char, field, dest, path) {
    return `Cannot include a '${char}' character in a manually specified \`to.${field}\` field [${JSON.stringify(
      path
    )}].  Please separate it out to the \`to.${dest}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
  }
  function getPathContributingMatches(matches) {
    return matches.filter(
      (match, index) => index === 0 || match.route.path && match.route.path.length > 0
    );
  }
  function getResolveToMatches(matches) {
    let pathMatches = getPathContributingMatches(matches);
    return pathMatches.map(
      (match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase
    );
  }
  function resolveTo(toArg, routePathnames, locationPathname, isPathRelative = false) {
    let to;
    if (typeof toArg === "string") {
      to = parsePath(toArg);
    } else {
      to = { ...toArg };
      invariant(
        !to.pathname || !to.pathname.includes("?"),
        getInvalidPathError("?", "pathname", "search", to)
      );
      invariant(
        !to.pathname || !to.pathname.includes("#"),
        getInvalidPathError("#", "pathname", "hash", to)
      );
      invariant(
        !to.search || !to.search.includes("#"),
        getInvalidPathError("#", "search", "hash", to)
      );
    }
    let isEmptyPath = toArg === "" || to.pathname === "";
    let toPathname = isEmptyPath ? "/" : to.pathname;
    let from;
    if (toPathname == null) {
      from = locationPathname;
    } else {
      let routePathnameIndex = routePathnames.length - 1;
      if (!isPathRelative && toPathname.startsWith("..")) {
        let toSegments = toPathname.split("/");
        while (toSegments[0] === "..") {
          toSegments.shift();
          routePathnameIndex -= 1;
        }
        to.pathname = toSegments.join("/");
      }
      from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
    }
    let path = resolvePath(to, from);
    let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
    let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
    if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
      path.pathname += "/";
    }
    return path;
  }
  var removeDoubleSlashes = (path) => path.replace(/[\\/]{2,}/g, "/");
  var joinPaths = (paths) => removeDoubleSlashes(paths.join("/"));
  function removeTrailingSlash(path, minLength = 0) {
    let end = path.length;
    while (end > minLength && path.charCodeAt(end - 1) === 47) {
      end--;
    }
    return end === path.length ? path : path.slice(0, end);
  }
  var normalizePathname = (pathname) => removeTrailingSlash(pathname).replace(/^\/*/, "/");
  var normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
  var normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
  var ErrorResponseImpl = class {
    constructor(status, statusText, data2, internal = false) {
      this.status = status;
      this.statusText = statusText || "";
      this.internal = internal;
      if (data2 instanceof Error) {
        this.data = data2.toString();
        this.error = data2;
      } else {
        this.data = data2;
      }
    }
  };
  function isRouteErrorResponse(error) {
    return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
  }
  function getRoutePattern(matches) {
    let parts = matches.map((m) => m.route.path).filter(Boolean);
    return joinPaths(parts) || "/";
  }
  var isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  function parseToInfo(_to, basename) {
    let to = _to;
    if (typeof to !== "string" || !ABSOLUTE_URL_REGEX.test(to)) {
      return {
        absoluteURL: void 0,
        isExternal: false,
        to
      };
    }
    let absoluteURL = to;
    let isExternal = false;
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = PROTOCOL_RELATIVE_URL_REGEX.test(to) ? new URL(normalizeProtocolRelativeUrl(to, currentUrl.protocol)) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e2) {
        warning(
          false,
          `<Link to="${to}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    }
    return {
      absoluteURL,
      isExternal,
      to
    };
  }
  var objectProtoNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var DEFAULT_NAVIGATION_URL = new URL("http://localhost");
  function getNavigatorCurrentUrl(navigator2) {
    if (navigator2.createURL) {
      return navigator2.createURL("/");
    }
    try {
      return new URL(navigator2.createHref("/"), DEFAULT_NAVIGATION_URL);
    } catch {
      return DEFAULT_NAVIGATION_URL;
    }
  }
  function isSameOrigin(a, b) {
    return a.origin === b.origin && (a.origin !== "null" || a.protocol === b.protocol && a.host === b.host);
  }
  function isExplicitUrl(destination, target) {
    if (destination.startsWith("//")) {
      return true;
    }
    let protocol = target.protocol.toLowerCase();
    if (!destination.toLowerCase().startsWith(protocol)) {
      return false;
    }
    return target.host === "" || destination.slice(protocol.length).startsWith("//");
  }
  function validateNavigationTarget(original, resolved, currentUrl, externalPolicy) {
    let originalUrl = null;
    try {
      originalUrl = original == null ? null : new URL(original, currentUrl);
    } catch {
    }
    let resolvedUrl = new URL(resolved, currentUrl);
    let originalIsExternal = originalUrl != null && !isSameOrigin(originalUrl, currentUrl);
    let resolvedIsExternal = !isSameOrigin(resolvedUrl, currentUrl);
    if (externalPolicy === "reject") {
      if (originalIsExternal || resolvedIsExternal) {
        throw new Error("External navigation is not allowed");
      }
    } else if (resolvedIsExternal) {
      if (originalUrl == null || !isExplicitUrl(original, originalUrl) || !isSameOrigin(originalUrl, resolvedUrl)) {
        throw new Error("External navigation is not allowed");
      }
    }
  }
  var validMutationMethodsArr = [
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
  ];
  var validMutationMethods = new Set(
    validMutationMethodsArr
  );
  var validRequestMethodsArr = [
    "GET",
    ...validMutationMethodsArr
  ];
  var validRequestMethods = new Set(validRequestMethodsArr);
  var _routes;
  var _branches;
  var _hmrRoutes;
  var _hmrBranches;
  _routes = /* @__PURE__ */ new WeakMap();
  _branches = /* @__PURE__ */ new WeakMap();
  _hmrRoutes = /* @__PURE__ */ new WeakMap();
  _hmrBranches = /* @__PURE__ */ new WeakMap();
  var invalidProtocols = [
    "about:",
    "blob:",
    "chrome:",
    "chrome-untrusted:",
    "content:",
    "data:",
    "devtools:",
    "file:",
    "filesystem:",
    // eslint-disable-next-line no-script-url
    "javascript:"
  ];
  function hasInvalidProtocol(location) {
    try {
      return invalidProtocols.includes(new URL(location).protocol);
    } catch {
      return false;
    }
  }
  var DataRouterContext = React.createContext(null);
  DataRouterContext.displayName = "DataRouter";
  var DataRouterStateContext = React.createContext(null);
  DataRouterStateContext.displayName = "DataRouterState";
  var RSCRouterContext = React.createContext(false);
  function useIsRSCRouterContext() {
    return React.useContext(RSCRouterContext);
  }
  var ViewTransitionContext = React.createContext({
    isTransitioning: false
  });
  ViewTransitionContext.displayName = "ViewTransition";
  var FetchersContext = React.createContext(
    /* @__PURE__ */ new Map()
  );
  FetchersContext.displayName = "Fetchers";
  var AwaitContext = React.createContext(null);
  AwaitContext.displayName = "Await";
  var NavigationContext = React.createContext(
    null
  );
  NavigationContext.displayName = "Navigation";
  var LocationContext = React.createContext(
    null
  );
  LocationContext.displayName = "Location";
  var RouteContext = React.createContext({
    outlet: null,
    matches: [],
    isDataRoute: false
  });
  RouteContext.displayName = "Route";
  var RouteErrorContext = React.createContext(null);
  RouteErrorContext.displayName = "RouteError";
  var ENABLE_DEV_WARNINGS = true;
  var ERROR_DIGEST_BASE = "REACT_ROUTER_ERROR";
  var ERROR_DIGEST_REDIRECT = "REDIRECT";
  var ERROR_DIGEST_ROUTE_ERROR_RESPONSE = "ROUTE_ERROR_RESPONSE";
  function decodeRedirectErrorDigest(digest) {
    if (digest.startsWith(`${ERROR_DIGEST_BASE}:${ERROR_DIGEST_REDIRECT}:{`)) {
      try {
        let parsed = JSON.parse(digest.slice(28));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string" && typeof parsed.location === "string" && typeof parsed.reloadDocument === "boolean" && typeof parsed.replace === "boolean") {
          return parsed;
        }
      } catch {
      }
    }
  }
  function decodeRouteErrorResponseDigest(digest) {
    if (digest.startsWith(
      `${ERROR_DIGEST_BASE}:${ERROR_DIGEST_ROUTE_ERROR_RESPONSE}:{`
    )) {
      try {
        let parsed = JSON.parse(digest.slice(40));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string") {
          return new ErrorResponseImpl(
            parsed.status,
            parsed.statusText,
            parsed.data
          );
        }
      } catch {
      }
    }
  }
  function useHref(to, { relative } = {}) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useHref() may be used only in the context of a <Router> component.`
    );
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { hash, pathname, search } = useResolvedPath(to, { relative });
    let joinedPathname = pathname;
    if (basename !== "/") {
      joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
    }
    return navigator2.createHref({ pathname: joinedPathname, search, hash });
  }
  function useInRouterContext() {
    return React2.useContext(LocationContext) != null;
  }
  function useLocation() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useLocation() may be used only in the context of a <Router> component.`
    );
    return React2.useContext(LocationContext).location;
  }
  var navigateEffectWarning = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
  function useIsomorphicLayoutEffect(cb) {
    let isStatic = React2.useContext(NavigationContext).static;
    if (!isStatic) {
      React2.useLayoutEffect(cb);
    }
  }
  function useNavigate() {
    let { isDataRoute } = React2.useContext(RouteContext);
    return isDataRoute ? useNavigateStable() : useNavigateUnstable();
  }
  function useNavigateUnstable() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useNavigate() may be used only in the context of a <Router> component.`
    );
    let dataRouterContext = React2.useContext(DataRouterContext);
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          navigator2.go(to);
          return;
        }
        let path = resolveTo(
          to,
          JSON.parse(routePathnamesJson),
          locationPathname,
          options.relative === "path"
        );
        if (dataRouterContext == null && basename !== "/") {
          path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
        }
        validateNavigationTarget(
          typeof to === "string" ? to : createPath(to),
          navigator2.createHref(path),
          getNavigatorCurrentUrl(navigator2),
          "reject"
        );
        (!!options.replace ? navigator2.replace : navigator2.push)(
          path,
          options.state,
          options
        );
      },
      [
        basename,
        navigator2,
        routePathnamesJson,
        locationPathname,
        dataRouterContext
      ]
    );
    return navigate;
  }
  var OutletContext = React2.createContext(null);
  function useResolvedPath(to, { relative } = {}) {
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    return React2.useMemo(
      () => resolveTo(
        to,
        JSON.parse(routePathnamesJson),
        locationPathname,
        relative === "path"
      ),
      [to, routePathnamesJson, locationPathname, relative]
    );
  }
  function useRoutesImpl(routes, locationArg, dataRouterOpts) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useRoutes() may be used only in the context of a <Router> component.`
    );
    let { navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches: parentMatches } = React2.useContext(RouteContext);
    let routeMatch = parentMatches[parentMatches.length - 1];
    let parentParams = routeMatch ? routeMatch.params : {};
    let parentPathname = routeMatch ? routeMatch.pathname : "/";
    let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
    let parentRoute = routeMatch && routeMatch.route;
    if (ENABLE_DEV_WARNINGS) {
      let parentPath = parentRoute && parentRoute.path || "";
      warningOnce(
        parentPathname,
        !parentRoute || parentPath.endsWith("*") || parentPath.endsWith("*?"),
        `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${parentPathname}" (under <Route path="${parentPath}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${parentPath}"> to <Route path="${parentPath === "/" ? "*" : `${parentPath}/*`}">.`
      );
    }
    let locationFromContext = useLocation();
    let location;
    if (locationArg) {
      let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
      invariant(
        parentPathnameBase === "/" || parsedLocationArg.pathname?.startsWith(parentPathnameBase),
        `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${parentPathnameBase}" but pathname "${parsedLocationArg.pathname}" was given in the \`location\` prop.`
      );
      location = parsedLocationArg;
    } else {
      location = locationFromContext;
    }
    let pathname = location.pathname || "/";
    let remainingPathname = pathname;
    if (parentPathnameBase !== "/") {
      let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
      let segments = pathname.replace(/^\//, "").split("/");
      remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
    }
    let matches = dataRouterOpts && dataRouterOpts.state.matches.length ? (
      // If we're in a data router, use the matches we've already identified but ensure
      // we have the latest route instances from the manifest in case elements have changed
      dataRouterOpts.state.matches.map(
        (m) => Object.assign(m, {
          route: dataRouterOpts.manifest[m.route.id] || m.route
        })
      )
    ) : matchRoutes(routes, { pathname: remainingPathname });
    if (ENABLE_DEV_WARNINGS) {
      warning(
        parentRoute || matches != null,
        `No routes matched location "${location.pathname}${location.search}${location.hash}" `
      );
      warning(
        matches == null || matches[matches.length - 1].route.element !== void 0 || matches[matches.length - 1].route.Component !== void 0 || matches[matches.length - 1].route.lazy !== void 0,
        `Matched leaf route at location "${location.pathname}${location.search}${location.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
      );
    }
    let renderedMatches = _renderMatches(
      matches && matches.map(
        (match) => Object.assign({}, match, {
          params: Object.assign({}, parentParams, match.params),
          pathname: joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes.
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathname
          ]),
          pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathnameBase
          ])
        })
      ),
      parentMatches,
      dataRouterOpts
    );
    if (locationArg && renderedMatches) {
      return /* @__PURE__ */ React2.createElement(
        LocationContext.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              mask: void 0,
              ...location
            },
            navigationType: "POP"
            /* Pop */
          }
        },
        renderedMatches
      );
    }
    return renderedMatches;
  }
  function DefaultErrorComponent() {
    let error = useRouteError();
    let message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : JSON.stringify(error);
    let stack = error instanceof Error ? error.stack : null;
    let lightgrey = "rgba(200,200,200, 0.5)";
    let preStyles = { padding: "0.5rem", backgroundColor: lightgrey };
    let codeStyles = { padding: "2px 4px", backgroundColor: lightgrey };
    let devInfo = null;
    if (ENABLE_DEV_WARNINGS) {
      console.error(
        "Error handled by React Router default ErrorBoundary:",
        error
      );
      devInfo = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), /* @__PURE__ */ React2.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "errorElement"), " prop on your route."));
    }
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ React2.createElement("h3", { style: { fontStyle: "italic" } }, message), stack ? /* @__PURE__ */ React2.createElement("pre", { style: preStyles }, stack) : null, devInfo);
  }
  var defaultErrorElement = /* @__PURE__ */ React2.createElement(DefaultErrorComponent, null);
  var RenderErrorBoundary = class extends React2.Component {
    constructor(props) {
      super(props);
      this.state = {
        location: props.location,
        revalidation: props.revalidation,
        error: props.error
      };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    static getDerivedStateFromProps(props, state) {
      if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
        return {
          error: props.error,
          location: props.location,
          revalidation: props.revalidation
        };
      }
      return {
        error: props.error !== void 0 ? props.error : state.error,
        location: state.location,
        revalidation: props.revalidation || state.revalidation
      };
    }
    componentDidCatch(error, errorInfo) {
      if (this.props.onError) {
        this.props.onError(error, errorInfo);
      } else {
        console.error(
          "React Router caught the following error during render",
          error
        );
      }
    }
    render() {
      let error = this.state.error;
      if (this.context && typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
        const decoded = decodeRouteErrorResponseDigest(error.digest);
        if (decoded) error = decoded;
      }
      let result = error !== void 0 ? /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: this.props.routeContext }, /* @__PURE__ */ React2.createElement(
        RouteErrorContext.Provider,
        {
          value: error,
          children: this.props.component
        }
      )) : this.props.children;
      if (this.context) {
        return /* @__PURE__ */ React2.createElement(RSCErrorHandler, { error }, result);
      }
      return result;
    }
  };
  RenderErrorBoundary.contextType = RSCRouterContext;
  var errorRedirectHandledMap = /* @__PURE__ */ new WeakMap();
  function RSCErrorHandler({
    children,
    error
  }) {
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    if (typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
      let redirect2 = decodeRedirectErrorDigest(error.digest);
      if (redirect2) {
        let existingRedirect = errorRedirectHandledMap.get(error);
        if (existingRedirect) throw existingRedirect;
        let parsed = parseToInfo(redirect2.location, basename);
        let target = parsed.absoluteURL || parsed.to;
        validateNavigationTarget(
          redirect2.location,
          target,
          getNavigatorCurrentUrl(navigator2),
          "allow-explicit"
        );
        if (hasInvalidProtocol(target)) {
          throw new Error("Invalid redirect location");
        }
        if (isBrowser && !errorRedirectHandledMap.get(error)) {
          if (parsed.isExternal || redirect2.reloadDocument) {
            window.location.href = target;
          } else {
            const redirectPromise = Promise.resolve().then(
              () => window.__reactRouterDataRouter.navigate(parsed.to, {
                replace: redirect2.replace
              })
            );
            errorRedirectHandledMap.set(error, redirectPromise);
            throw redirectPromise;
          }
        }
        return /* @__PURE__ */ React2.createElement("meta", { httpEquiv: "refresh", content: `0;url=${target}` });
      }
    }
    return children;
  }
  function RenderedRoute({ routeContext, match, children }) {
    let dataRouterContext = React2.useContext(DataRouterContext);
    if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
      dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
    }
    return /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: routeContext }, children);
  }
  function _renderMatches(matches, parentMatches = [], dataRouterOpts) {
    let dataRouterState = dataRouterOpts?.state;
    if (matches == null) {
      if (!dataRouterState) {
        return null;
      }
      if (dataRouterState.errors) {
        matches = dataRouterState.matches;
      } else if (parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
        matches = dataRouterState.matches;
      } else {
        return null;
      }
    }
    let renderedMatches = matches;
    let errors = dataRouterState?.errors;
    if (errors != null) {
      let errorIndex = renderedMatches.findIndex(
        (m) => m.route.id && errors?.[m.route.id] !== void 0
      );
      invariant(
        errorIndex >= 0,
        `Could not find a matching route for errors on route IDs: ${Object.keys(
          errors
        ).join(",")}`
      );
      renderedMatches = renderedMatches.slice(
        0,
        Math.min(renderedMatches.length, errorIndex + 1)
      );
    }
    let renderFallback = false;
    let fallbackIndex = -1;
    if (dataRouterOpts && dataRouterState) {
      renderFallback = dataRouterState.renderFallback;
      for (let i = 0; i < renderedMatches.length; i++) {
        let match = renderedMatches[i];
        if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
          fallbackIndex = i;
        }
        if (match.route.id) {
          let { loaderData, errors: errors2 } = dataRouterState;
          let needsToRunLoader = match.route.loader && !loaderData.hasOwnProperty(match.route.id) && (!errors2 || errors2[match.route.id] === void 0);
          if (match.route.lazy || needsToRunLoader) {
            if (dataRouterOpts.isStatic) {
              renderFallback = true;
            }
            if (fallbackIndex >= 0) {
              renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
            } else {
              renderedMatches = [renderedMatches[0]];
            }
            break;
          }
        }
      }
    }
    let onErrorHandler = dataRouterOpts?.onError;
    let onError = dataRouterState && onErrorHandler ? (error, errorInfo) => {
      onErrorHandler(error, {
        location: dataRouterState.location,
        params: dataRouterState.matches?.[0]?.params ?? {},
        pattern: getRoutePattern(dataRouterState.matches),
        errorInfo
      });
    } : void 0;
    return renderedMatches.reduceRight(
      (outlet, match, index) => {
        let error;
        let shouldRenderHydrateFallback = false;
        let errorElement = null;
        let hydrateFallbackElement = null;
        if (dataRouterState) {
          error = errors && match.route.id ? errors[match.route.id] : void 0;
          errorElement = match.route.errorElement || defaultErrorElement;
          if (renderFallback) {
            if (fallbackIndex < 0 && index === 0) {
              warningOnce(
                "route-fallback",
                false,
                "No `HydrateFallback` element provided to render during initial hydration"
              );
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = null;
            } else if (fallbackIndex === index) {
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = match.route.hydrateFallbackElement || null;
            }
          }
        }
        let matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
        let getChildren = () => {
          let children;
          if (error) {
            children = errorElement;
          } else if (shouldRenderHydrateFallback) {
            children = hydrateFallbackElement;
          } else if (match.route.Component) {
            children = /* @__PURE__ */ React2.createElement(match.route.Component, null);
          } else if (match.route.element) {
            children = match.route.element;
          } else {
            children = outlet;
          }
          return /* @__PURE__ */ React2.createElement(
            RenderedRoute,
            {
              match,
              routeContext: {
                outlet,
                matches: matches2,
                isDataRoute: dataRouterState != null
              },
              children
            }
          );
        };
        return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ React2.createElement(
          RenderErrorBoundary,
          {
            location: dataRouterState.location,
            revalidation: dataRouterState.revalidation,
            component: errorElement,
            error,
            children: getChildren(),
            routeContext: { outlet: null, matches: matches2, isDataRoute: true },
            onError
          }
        ) : getChildren();
      },
      null
    );
  }
  function getDataRouterConsoleError(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext(hookName) {
    let ctx = React2.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError(hookName));
    return ctx;
  }
  function useDataRouterState(hookName) {
    let state = React2.useContext(DataRouterStateContext);
    invariant(state, getDataRouterConsoleError(hookName));
    return state;
  }
  function useRouteContext(hookName) {
    let route = React2.useContext(RouteContext);
    invariant(route, getDataRouterConsoleError(hookName));
    return route;
  }
  function useCurrentRouteId(hookName) {
    let route = useRouteContext(hookName);
    let thisRoute = route.matches[route.matches.length - 1];
    invariant(
      thisRoute.route.id,
      `${hookName} can only be used on routes that contain a unique "id"`
    );
    return thisRoute.route.id;
  }
  function useRouteId() {
    return useCurrentRouteId(
      "useRouteId"
      /* UseRouteId */
    );
  }
  function useNavigation() {
    let state = useDataRouterState(
      "useNavigation"
      /* UseNavigation */
    );
    return React2.useMemo(() => {
      let { matches, historyAction, ...rest } = state.navigation;
      return rest;
    }, [state.navigation]);
  }
  function useMatches() {
    let { matches, loaderData } = useDataRouterState(
      "useMatches"
      /* UseMatches */
    );
    return React2.useMemo(
      () => matches.map((m) => convertRouteMatchToUiMatch(m, loaderData)),
      [matches, loaderData]
    );
  }
  function useRouteError() {
    let error = React2.useContext(RouteErrorContext);
    let state = useDataRouterState(
      "useRouteError"
      /* UseRouteError */
    );
    let routeId = useCurrentRouteId(
      "useRouteError"
      /* UseRouteError */
    );
    if (error !== void 0) {
      return error;
    }
    return state.errors?.[routeId];
  }
  function useNavigateStable() {
    let { router } = useDataRouterContext(
      "useNavigate"
      /* UseNavigateStable */
    );
    let id2 = useCurrentRouteId(
      "useNavigate"
      /* UseNavigateStable */
    );
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      async (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          await router.navigate(to);
        } else {
          await router.navigate(to, { fromRouteId: id2, ...options });
        }
      },
      [router, id2]
    );
    return navigate;
  }
  var alreadyWarned = {};
  function warningOnce(key, cond, message) {
    if (!cond && !alreadyWarned[key]) {
      alreadyWarned[key] = true;
      warning(false, message);
    }
  }
  var USE_OPTIMISTIC = "useOptimistic";
  var useOptimisticImpl = React3[USE_OPTIMISTIC];
  var MemoizedDataRoutes = React3.memo(DataRoutes2);
  function DataRoutes2({
    routes,
    manifest,
    future,
    state,
    isStatic,
    onError
  }) {
    return useRoutesImpl(routes, void 0, {
      manifest,
      state,
      isStatic,
      onError,
      future
    });
  }
  function MemoryRouter({
    basename,
    children,
    initialEntries,
    initialIndex,
    useTransitions
  }) {
    let historyRef = React3.useRef();
    if (historyRef.current == null) {
      historyRef.current = createMemoryHistory({
        initialEntries,
        initialIndex,
        v5Compat: true
      });
    }
    let history = historyRef.current;
    let [state, setStateImpl] = React3.useState({
      action: history.action,
      location: history.location
    });
    let setState = React3.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React3.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React3.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React3.createElement(
      Router,
      {
        basename,
        children,
        location: state.location,
        navigationType: state.action,
        navigator: history,
        useTransitions
      }
    );
  }
  function Router({
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = "POP",
    navigator: navigator2,
    static: staticProp = false,
    useTransitions
  }) {
    invariant(
      !useInRouterContext(),
      `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`
    );
    let basename = basenameProp.replace(/^\/*/, "/");
    let navigationContext = React3.useMemo(
      () => ({
        basename,
        navigator: navigator2,
        static: staticProp,
        useTransitions,
        future: {}
      }),
      [basename, navigator2, staticProp, useTransitions]
    );
    if (typeof locationProp === "string") {
      locationProp = parsePath(locationProp);
    }
    let {
      pathname = "/",
      search = "",
      hash = "",
      state = null,
      key = "default",
      mask
    } = locationProp;
    let locationContext = React3.useMemo(() => {
      let trailingPathname = stripBasename(pathname, basename);
      if (trailingPathname == null) {
        return null;
      }
      return {
        location: {
          pathname: trailingPathname,
          search,
          hash,
          state,
          key,
          mask
        },
        navigationType
      };
    }, [basename, pathname, search, hash, state, key, navigationType, mask]);
    warning(
      locationContext != null,
      `<Router basename="${basename}"> is not able to match the URL "${pathname}${search}${hash}" because it does not start with the basename, so the <Router> won't render anything.`
    );
    if (locationContext == null) {
      return null;
    }
    return /* @__PURE__ */ React3.createElement(NavigationContext.Provider, { value: navigationContext }, /* @__PURE__ */ React3.createElement(LocationContext.Provider, { children, value: locationContext }));
  }
  var defaultMethod = "get";
  var defaultEncType = "application/x-www-form-urlencoded";
  function isHtmlElement(object) {
    return typeof HTMLElement !== "undefined" && object instanceof HTMLElement;
  }
  function isButtonElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "button";
  }
  function isFormElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "form";
  }
  function isInputElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "input";
  }
  function isModifiedEvent(event) {
    return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
  }
  function shouldProcessLinkClick(event, target) {
    return event.button === 0 && // Ignore everything but left clicks
    (!target || target === "_self") && // Let browser handle "target=_blank" etc.
    !isModifiedEvent(event);
  }
  var _formDataSupportsSubmitter = null;
  function isFormDataSubmitterSupported() {
    if (_formDataSupportsSubmitter === null) {
      try {
        new FormData(
          document.createElement("form"),
          // @ts-expect-error if FormData supports the submitter parameter, this will throw
          0
        );
        _formDataSupportsSubmitter = false;
      } catch (e2) {
        _formDataSupportsSubmitter = true;
      }
    }
    return _formDataSupportsSubmitter;
  }
  var supportedFormEncTypes = /* @__PURE__ */ new Set([
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain"
  ]);
  function getFormEncType(encType) {
    if (encType != null && !supportedFormEncTypes.has(encType)) {
      warning(
        false,
        `"${encType}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${defaultEncType}"`
      );
      return null;
    }
    return encType;
  }
  function getFormSubmissionInfo(target, basename) {
    let method;
    let action;
    let encType;
    let formData;
    let body;
    if (isFormElement(target)) {
      let attr = target.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(target);
    } else if (isButtonElement(target) || isInputElement(target) && (target.type === "submit" || target.type === "image")) {
      let form = target.form;
      if (form == null) {
        throw new Error(
          `Cannot submit a <button> or <input type="submit"> without a <form>`
        );
      }
      let attr = target.getAttribute("formaction") || form.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("formmethod") || form.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("formenctype")) || getFormEncType(form.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(form, target);
      if (!isFormDataSubmitterSupported()) {
        let { name, type, value } = target;
        if (type === "image") {
          let prefix = name ? `${name}.` : "";
          formData.append(`${prefix}x`, "0");
          formData.append(`${prefix}y`, "0");
        } else if (name) {
          formData.append(name, value);
        }
      }
    } else if (isHtmlElement(target)) {
      throw new Error(
        `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`
      );
    } else {
      method = defaultMethod;
      action = null;
      encType = defaultEncType;
      body = target;
    }
    if (formData && encType === "text/plain") {
      body = formData;
      formData = void 0;
    }
    return { action, method: method.toLowerCase(), encType, formData, body };
  }
  var objectProtoNames2 = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var ESCAPE_LOOKUP = {
    "&": "\\u0026",
    ">": "\\u003e",
    "<": "\\u003c",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
  };
  var ESCAPE_REGEX = /[&><\u2028\u2029]/g;
  function escapeHtml(html) {
    return html.replace(ESCAPE_REGEX, (match) => ESCAPE_LOOKUP[match]);
  }
  function invariant2(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function singleFetchUrl(reqUrl, basename, trailingSlashAware, extension) {
    let url = typeof reqUrl === "string" ? new URL(
      reqUrl,
      // This can be called during the SSR flow via PrefetchPageLinksImpl so
      // don't assume window is available
      typeof window === "undefined" ? "server://singlefetch/" : window.location.origin
    ) : reqUrl;
    if (trailingSlashAware) {
      if (url.pathname.endsWith("/")) {
        url.pathname = `${url.pathname}_.${extension}`;
      } else {
        url.pathname = `${url.pathname}.${extension}`;
      }
    } else {
      if (url.pathname === "/") {
        url.pathname = `_root.${extension}`;
      } else if (basename && stripBasename(url.pathname, basename) === "/") {
        url.pathname = `${removeTrailingSlash(basename)}/_root.${extension}`;
      } else {
        url.pathname = `${removeTrailingSlash(url.pathname)}.${extension}`;
      }
    }
    return url;
  }
  async function loadRouteModule(route, routeModulesCache) {
    if (route.id in routeModulesCache) {
      return routeModulesCache[route.id];
    }
    try {
      let routeModule = await import(
        /* @vite-ignore */
        /* webpackIgnore: true */
        route.module
      );
      routeModulesCache[route.id] = routeModule;
      return routeModule;
    } catch (error) {
      console.error(
        `Error loading route module \`${route.module}\`, reloading page...`
      );
      console.error(error);
      if (window.__reactRouterContext && window.__reactRouterContext.isSpaMode && // @ts-expect-error
      import_meta.hot) {
        throw error;
      }
      window.location.reload();
      return new Promise(() => {
      });
    }
  }
  function isPageLinkDescriptor(object) {
    return object != null && typeof object.page === "string";
  }
  function isHtmlLinkDescriptor(object) {
    if (object == null) {
      return false;
    }
    if (object.href == null) {
      return object.rel === "preload" && typeof object.imageSrcSet === "string" && typeof object.imageSizes === "string";
    }
    return typeof object.rel === "string" && typeof object.href === "string";
  }
  async function getKeyedPrefetchLinks(matches, manifest, routeModules) {
    let links = await Promise.all(
      matches.map(async (match) => {
        let route = manifest.routes[match.route.id];
        if (route) {
          let mod = await loadRouteModule(route, routeModules);
          return mod.links ? mod.links() : [];
        }
        return [];
      })
    );
    return dedupeLinkDescriptors(
      links.flat(1).filter(isHtmlLinkDescriptor).filter((link) => link.rel === "stylesheet" || link.rel === "preload").map(
        (link) => link.rel === "stylesheet" ? { ...link, rel: "prefetch", as: "style" } : { ...link, rel: "prefetch" }
      )
    );
  }
  function getNewMatchesForLinks(page, nextMatches, currentMatches, manifest, location, mode) {
    let isNew = (match, index) => {
      if (!currentMatches[index]) return true;
      return match.route.id !== currentMatches[index].route.id;
    };
    let matchPathChanged = (match, index) => {
      return (
        // param change, /users/123 -> /users/456
        currentMatches[index].pathname !== match.pathname || // splat param changed, which is not present in match.path
        // e.g. /files/images/avatar.jpg -> files/finances.xls
        currentMatches[index].route.path?.endsWith("*") && currentMatches[index].params["*"] !== match.params["*"]
      );
    };
    if (mode === "assets") {
      return nextMatches.filter(
        (match, index) => isNew(match, index) || matchPathChanged(match, index)
      );
    }
    if (mode === "data") {
      return nextMatches.filter((match, index) => {
        let manifestRoute = manifest.routes[match.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return false;
        }
        if (isNew(match, index) || matchPathChanged(match, index)) {
          return true;
        }
        if (match.route.shouldRevalidate) {
          let routeChoice = match.route.shouldRevalidate({
            currentUrl: new URL(
              location.pathname + location.search + location.hash,
              window.origin
            ),
            currentParams: currentMatches[0]?.params || {},
            nextUrl: new URL(page, window.origin),
            nextParams: match.params,
            defaultShouldRevalidate: true
          });
          if (typeof routeChoice === "boolean") {
            return routeChoice;
          }
        }
        return true;
      });
    }
    return [];
  }
  function getModuleLinkHrefs(matches, manifest, { includeHydrateFallback } = {}) {
    return dedupeHrefs(
      matches.map((match) => {
        let route = manifest.routes[match.route.id];
        if (!route) return [];
        let hrefs = [route.module];
        if (route.clientActionModule) {
          hrefs = hrefs.concat(route.clientActionModule);
        }
        if (route.clientLoaderModule) {
          hrefs = hrefs.concat(route.clientLoaderModule);
        }
        if (includeHydrateFallback && route.hydrateFallbackModule) {
          hrefs = hrefs.concat(route.hydrateFallbackModule);
        }
        if (route.imports) {
          hrefs = hrefs.concat(route.imports);
        }
        return hrefs;
      }).flat(1)
    );
  }
  function dedupeHrefs(hrefs) {
    return [...new Set(hrefs)];
  }
  function sortKeys(obj) {
    let sorted = {};
    let keys = Object.keys(obj).sort();
    for (let key of keys) {
      sorted[key] = obj[key];
    }
    return sorted;
  }
  function dedupeLinkDescriptors(descriptors, preloads) {
    let set = /* @__PURE__ */ new Set();
    let preloadsSet = new Set(preloads);
    return descriptors.reduce((deduped, descriptor) => {
      let alreadyModulePreload = preloads && !isPageLinkDescriptor(descriptor) && descriptor.as === "script" && descriptor.href && preloadsSet.has(descriptor.href);
      if (alreadyModulePreload) {
        return deduped;
      }
      let key = JSON.stringify(sortKeys(descriptor));
      if (!set.has(key)) {
        set.add(key);
        deduped.push({ key, link: descriptor });
      }
      return deduped;
    }, []);
  }
  function useDataRouterContext2() {
    let context = React8.useContext(DataRouterContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterContext.Provider> element"
    );
    return context;
  }
  function useDataRouterStateContext() {
    let context = React8.useContext(DataRouterStateContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    );
    return context;
  }
  var FrameworkContext = React8.createContext(void 0);
  FrameworkContext.displayName = "FrameworkContext";
  function useFrameworkContext() {
    let context = React8.useContext(FrameworkContext);
    invariant2(
      context,
      "You must render this element inside a <HydratedRouter> element"
    );
    return context;
  }
  function usePrefetchBehavior(prefetch, theirElementProps) {
    let frameworkContext = React8.useContext(FrameworkContext);
    let [maybePrefetch, setMaybePrefetch] = React8.useState(false);
    let [shouldPrefetch, setShouldPrefetch] = React8.useState(false);
    let { onFocus, onBlur, onMouseEnter, onMouseLeave, onTouchStart } = theirElementProps;
    let ref = React8.useRef(null);
    React8.useEffect(() => {
      if (prefetch === "render") {
        setShouldPrefetch(true);
      }
      if (prefetch === "viewport") {
        let callback = (entries) => {
          entries.forEach((entry) => {
            setShouldPrefetch(entry.isIntersecting);
          });
        };
        let observer = new IntersectionObserver(callback, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => {
          observer.disconnect();
        };
      }
    }, [prefetch]);
    React8.useEffect(() => {
      if (maybePrefetch) {
        let id2 = setTimeout(() => {
          setShouldPrefetch(true);
        }, 100);
        return () => {
          clearTimeout(id2);
        };
      }
    }, [maybePrefetch]);
    let setIntent = () => {
      setMaybePrefetch(true);
    };
    let cancelIntent = () => {
      setMaybePrefetch(false);
      setShouldPrefetch(false);
    };
    if (!frameworkContext) {
      return [false, ref, {}];
    }
    if (prefetch !== "intent") {
      return [shouldPrefetch, ref, {}];
    }
    return [
      shouldPrefetch,
      ref,
      {
        onFocus: composeEventHandlers(onFocus, setIntent),
        onBlur: composeEventHandlers(onBlur, cancelIntent),
        onMouseEnter: composeEventHandlers(onMouseEnter, setIntent),
        onMouseLeave: composeEventHandlers(onMouseLeave, cancelIntent),
        onTouchStart: composeEventHandlers(onTouchStart, setIntent)
      }
    ];
  }
  function composeEventHandlers(theirHandler, ourHandler) {
    return (event) => {
      theirHandler && theirHandler(event);
      if (!event.defaultPrevented) {
        ourHandler(event);
      }
    };
  }
  function PrefetchPageLinks({ page, ...linkProps }) {
    let rsc = useIsRSCRouterContext();
    let { nonce: contextNonce } = useFrameworkContext();
    let { router } = useDataRouterContext2();
    let matches = React8.useMemo(
      () => matchRoutes(router.routes, page, router.basename),
      [router.routes, page, router.basename]
    );
    if (!matches) {
      return null;
    }
    if (linkProps.nonce == null && contextNonce) {
      linkProps = { ...linkProps, nonce: contextNonce };
    }
    if (rsc) {
      return /* @__PURE__ */ React8.createElement(RSCPrefetchPageLinksImpl, { page, matches, ...linkProps });
    }
    return /* @__PURE__ */ React8.createElement(PrefetchPageLinksImpl, { page, matches, ...linkProps });
  }
  function useKeyedPrefetchLinks(matches) {
    let { manifest, routeModules } = useFrameworkContext();
    let [keyedPrefetchLinks, setKeyedPrefetchLinks] = React8.useState([]);
    React8.useEffect(() => {
      let interrupted = false;
      void getKeyedPrefetchLinks(matches, manifest, routeModules).then(
        (links) => {
          if (!interrupted) {
            setKeyedPrefetchLinks(links);
          }
        }
      );
      return () => {
        interrupted = true;
      };
    }, [matches, manifest, routeModules]);
    return keyedPrefetchLinks;
  }
  function RSCPrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location = useLocation();
    let { future } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let dataHrefs = React8.useMemo(() => {
      if (page === location.pathname + location.search + location.hash) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "rsc"
      );
      let hasSomeRoutesWithShouldRevalidate = false;
      let targetRoutes = [];
      for (let match of nextMatches) {
        if (typeof match.route.shouldRevalidate === "function") {
          hasSomeRoutesWithShouldRevalidate = true;
        } else {
          targetRoutes.push(match.route.id);
        }
      }
      if (hasSomeRoutesWithShouldRevalidate && targetRoutes.length > 0) {
        url.searchParams.set("_routes", targetRoutes.join(","));
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      page,
      location,
      nextMatches
    ]);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })));
  }
  function PrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location = useLocation();
    let { future, manifest, routeModules } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let { loaderData, matches } = useDataRouterStateContext();
    let newMatchesForData = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location,
        "data"
      ),
      [page, nextMatches, matches, manifest, location]
    );
    let newMatchesForAssets = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location,
        "assets"
      ),
      [page, nextMatches, matches, manifest, location]
    );
    let dataHrefs = React8.useMemo(() => {
      if (page === location.pathname + location.search + location.hash) {
        return [];
      }
      let routesParams = /* @__PURE__ */ new Set();
      let foundOptOutRoute = false;
      nextMatches.forEach((m) => {
        let manifestRoute = manifest.routes[m.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return;
        }
        if (!newMatchesForData.some((m2) => m2.route.id === m.route.id) && m.route.id in loaderData && routeModules[m.route.id]?.shouldRevalidate) {
          foundOptOutRoute = true;
        } else if (manifestRoute.hasClientLoader) {
          foundOptOutRoute = true;
        } else {
          routesParams.add(m.route.id);
        }
      });
      if (routesParams.size === 0) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "data"
      );
      if (foundOptOutRoute && routesParams.size > 0) {
        url.searchParams.set(
          "_routes",
          nextMatches.filter((m) => routesParams.has(m.route.id)).map((m) => m.route.id).join(",")
        );
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      loaderData,
      location,
      manifest,
      newMatchesForData,
      nextMatches,
      page,
      routeModules
    ]);
    let moduleHrefs = React8.useMemo(
      () => getModuleLinkHrefs(newMatchesForAssets, manifest),
      [newMatchesForAssets, manifest]
    );
    let keyedPrefetchLinks = useKeyedPrefetchLinks(newMatchesForAssets);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })), moduleHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "modulepreload", href, ...linkProps })), keyedPrefetchLinks.map(({ key, link }) => (
      // these don't spread `linkProps` because they are full link descriptors
      // already with their own props
      /* @__PURE__ */ React8.createElement(
        "link",
        {
          key,
          nonce: linkProps.nonce,
          ...link,
          crossOrigin: link.crossOrigin ?? linkProps.crossOrigin
        }
      )
    )));
  }
  function mergeRefs(...refs) {
    return (value) => {
      refs.forEach((ref) => {
        if (typeof ref === "function") {
          ref(value);
        } else if (ref != null) {
          ref.current = value;
        }
      });
    };
  }
  var isBrowser2 = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  try {
    if (isBrowser2) {
      window.__reactRouterVersion = // @ts-expect-error
      "7.18.3";
    }
  } catch (e2) {
  }
  function HistoryRouter({
    basename,
    children,
    history,
    useTransitions
  }) {
    let [state, setStateImpl] = React10.useState({
      action: history.action,
      location: history.location
    });
    let setState = React10.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React10.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React10.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React10.createElement(
      Router,
      {
        basename,
        children,
        location: state.location,
        navigationType: state.action,
        navigator: history,
        useTransitions
      }
    );
  }
  HistoryRouter.displayName = "unstable_HistoryRouter";
  var Link = React10.forwardRef(
    function LinkWithRef({
      onClick,
      discover = "render",
      prefetch = "none",
      relative,
      reloadDocument,
      replace: replace2,
      mask,
      state,
      target,
      to,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...rest
    }, forwardedRef) {
      let { basename, navigator: navigator2, useTransitions } = React10.useContext(NavigationContext);
      let isAbsolute = typeof to === "string" && ABSOLUTE_URL_REGEX.test(to);
      let parsed = parseToInfo(to, basename);
      to = parsed.to;
      let href = useHref(to, { relative });
      let location = useLocation();
      let maskedHref = null;
      if (mask) {
        let resolved = resolveTo(
          mask,
          [],
          location.mask ? location.mask.pathname : "/",
          true
        );
        if (basename !== "/") {
          resolved.pathname = resolved.pathname === "/" ? basename : joinPaths([basename, resolved.pathname]);
        }
        maskedHref = navigator2.createHref(resolved);
      }
      let [shouldPrefetch, prefetchRef, prefetchHandlers] = usePrefetchBehavior(
        prefetch,
        rest
      );
      let internalOnClick = useLinkClickHandler(to, {
        replace: replace2,
        mask,
        state,
        target,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      });
      function handleClick(event) {
        if (onClick) onClick(event);
        if (!event.defaultPrevented) {
          internalOnClick(event);
        }
      }
      let isSpaLink = !(parsed.isExternal || reloadDocument);
      let link = (
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        /* @__PURE__ */ React10.createElement(
          "a",
          {
            ...rest,
            ...prefetchHandlers,
            href: (isSpaLink ? maskedHref : void 0) || parsed.absoluteURL || href,
            onClick: isSpaLink ? handleClick : onClick,
            ref: mergeRefs(forwardedRef, prefetchRef),
            target,
            "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
          }
        )
      );
      return shouldPrefetch && !isAbsolute ? /* @__PURE__ */ React10.createElement(React10.Fragment, null, link, /* @__PURE__ */ React10.createElement(PrefetchPageLinks, { page: href })) : link;
    }
  );
  Link.displayName = "Link";
  var NavLink = React10.forwardRef(
    function NavLinkWithRef({
      "aria-current": ariaCurrentProp = "page",
      caseSensitive = false,
      className: classNameProp = "",
      end = false,
      style: styleProp,
      to,
      viewTransition,
      children,
      ...rest
    }, ref) {
      let path = useResolvedPath(to, { relative: rest.relative });
      let location = useLocation();
      let routerState = React10.useContext(DataRouterStateContext);
      let { navigator: navigator2, basename } = React10.useContext(NavigationContext);
      let isTransitioning = routerState != null && // Conditional usage is OK here because the usage of a data router is static
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useViewTransitionState(path) && viewTransition === true;
      let toPathname = navigator2.encodeLocation ? navigator2.encodeLocation(path).pathname : path.pathname;
      let locationPathname = location.pathname;
      let nextLocationPathname = routerState && routerState.navigation && routerState.navigation.location ? routerState.navigation.location.pathname : null;
      if (!caseSensitive) {
        locationPathname = locationPathname.toLowerCase();
        nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
        toPathname = toPathname.toLowerCase();
      }
      if (nextLocationPathname && basename) {
        nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
      }
      const endSlashPosition = toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
      let isActive = locationPathname === toPathname || !end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/";
      let isPending = nextLocationPathname != null && (nextLocationPathname === toPathname || !end && nextLocationPathname.startsWith(toPathname) && nextLocationPathname.charAt(toPathname.length) === "/");
      let renderProps = {
        isActive,
        isPending,
        isTransitioning
      };
      let ariaCurrent = isActive ? ariaCurrentProp : void 0;
      let className;
      if (typeof classNameProp === "function") {
        className = classNameProp(renderProps);
      } else {
        className = [
          classNameProp,
          isActive ? "active" : null,
          isPending ? "pending" : null,
          isTransitioning ? "transitioning" : null
        ].filter(Boolean).join(" ");
      }
      let style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
      return /* @__PURE__ */ React10.createElement(
        Link,
        {
          ...rest,
          "aria-current": ariaCurrent,
          className,
          ref,
          style,
          to,
          viewTransition
        },
        typeof children === "function" ? children(renderProps) : children
      );
    }
  );
  NavLink.displayName = "NavLink";
  var Form = React10.forwardRef(
    ({
      discover = "render",
      fetcherKey,
      navigate,
      reloadDocument,
      replace: replace2,
      state,
      method = defaultMethod,
      action,
      onSubmit,
      relative,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...props
    }, forwardedRef) => {
      let { useTransitions } = React10.useContext(NavigationContext);
      let submit = useSubmit();
      let formAction = useFormAction(action, { relative });
      let formMethod = method.toLowerCase() === "get" ? "get" : "post";
      let isAbsolute = typeof action === "string" && ABSOLUTE_URL_REGEX.test(action);
      let submitHandler = (event) => {
        onSubmit && onSubmit(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        let submitter = event.nativeEvent.submitter;
        let submitMethod = submitter?.getAttribute("formmethod") || method;
        let doSubmit = () => submit(submitter || event.currentTarget, {
          fetcherKey,
          method: submitMethod,
          navigate,
          replace: replace2,
          state,
          relative,
          preventScrollReset,
          viewTransition,
          defaultShouldRevalidate
        });
        if (useTransitions && navigate !== false) {
          React10.startTransition(() => doSubmit());
        } else {
          doSubmit();
        }
      };
      return /* @__PURE__ */ React10.createElement(
        "form",
        {
          ref: forwardedRef,
          method: formMethod,
          action: formAction,
          onSubmit: reloadDocument ? onSubmit : submitHandler,
          ...props,
          "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
        }
      );
    }
  );
  Form.displayName = "Form";
  function ScrollRestoration({
    getKey,
    storageKey,
    ...props
  }) {
    let remixContext = React10.useContext(FrameworkContext);
    let { basename } = React10.useContext(NavigationContext);
    let location = useLocation();
    let matches = useMatches();
    useScrollRestoration({ getKey, storageKey });
    let ssrKey = React10.useMemo(
      () => {
        if (!remixContext || !getKey) return null;
        let userKey = getScrollRestorationKey(
          location,
          matches,
          basename,
          getKey
        );
        return userKey !== location.key ? userKey : null;
      },
      // Nah, we only need this the first time for the SSR render
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    if (!remixContext || remixContext.isSpaMode) {
      return null;
    }
    let restoreScroll = ((storageKey2, restoreKey) => {
      if (!window.history.state || !window.history.state.key) {
        let key = Math.random().toString(32).slice(2);
        window.history.replaceState({ key }, "");
      }
      try {
        let positions = JSON.parse(sessionStorage.getItem(storageKey2) || "{}");
        let storedY = positions[restoreKey || window.history.state.key];
        if (typeof storedY === "number") {
          window.scrollTo(0, storedY);
        }
      } catch (error) {
        console.error(error);
        sessionStorage.removeItem(storageKey2);
      }
    }).toString();
    if (props.nonce == null && remixContext?.nonce) {
      props.nonce = remixContext.nonce;
    }
    return /* @__PURE__ */ React10.createElement(
      "script",
      {
        ...props,
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: {
          __html: `(${restoreScroll})(${escapeHtml(
            JSON.stringify(storageKey || SCROLL_RESTORATION_STORAGE_KEY)
          )}, ${escapeHtml(JSON.stringify(ssrKey))})`
        }
      }
    );
  }
  ScrollRestoration.displayName = "ScrollRestoration";
  function getDataRouterConsoleError2(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext3(hookName) {
    let ctx = React10.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError2(hookName));
    return ctx;
  }
  function useDataRouterState2(hookName) {
    let state = React10.useContext(DataRouterStateContext);
    invariant(state, getDataRouterConsoleError2(hookName));
    return state;
  }
  function useLinkClickHandler(to, {
    target,
    replace: replaceProp,
    mask,
    state,
    preventScrollReset,
    relative,
    viewTransition,
    defaultShouldRevalidate,
    useTransitions
  } = {}) {
    let navigate = useNavigate();
    let location = useLocation();
    let path = useResolvedPath(to, { relative });
    return React10.useCallback(
      (event) => {
        if (shouldProcessLinkClick(event, target)) {
          event.preventDefault();
          let replace2 = replaceProp !== void 0 ? replaceProp : createPath(location) === createPath(path);
          let doNavigate = () => navigate(to, {
            replace: replace2,
            mask,
            state,
            preventScrollReset,
            relative,
            viewTransition,
            defaultShouldRevalidate
          });
          if (useTransitions) {
            React10.startTransition(() => doNavigate());
          } else {
            doNavigate();
          }
        }
      },
      [
        location,
        navigate,
        path,
        replaceProp,
        mask,
        state,
        target,
        to,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      ]
    );
  }
  var fetcherId = 0;
  var getUniqueFetcherId = () => `__${String(++fetcherId)}__`;
  function useSubmit() {
    let { router } = useDataRouterContext3(
      "useSubmit"
      /* UseSubmit */
    );
    let { basename } = React10.useContext(NavigationContext);
    let currentRouteId = useRouteId();
    let routerFetch = router.fetch;
    let routerNavigate = router.navigate;
    return React10.useCallback(
      async (target, options = {}) => {
        let { action, method, encType, formData, body } = getFormSubmissionInfo(
          target,
          basename
        );
        if (options.navigate === false) {
          let key = options.fetcherKey || getUniqueFetcherId();
          await routerFetch(key, currentRouteId, options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            flushSync: options.flushSync
          });
        } else {
          await routerNavigate(options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            replace: options.replace,
            state: options.state,
            fromRouteId: currentRouteId,
            flushSync: options.flushSync,
            viewTransition: options.viewTransition
          });
        }
      },
      [routerFetch, routerNavigate, basename, currentRouteId]
    );
  }
  function useFormAction(action, { relative } = {}) {
    let { basename } = React10.useContext(NavigationContext);
    let routeContext = React10.useContext(RouteContext);
    invariant(routeContext, "useFormAction must be used inside a RouteContext");
    let [match] = routeContext.matches.slice(-1);
    let path = { ...useResolvedPath(action ? action : ".", { relative }) };
    let location = useLocation();
    if (action == null) {
      path.search = location.search;
      let params = new URLSearchParams(path.search);
      let indexValues = params.getAll("index");
      let hasNakedIndexParam = indexValues.some((v) => v === "");
      if (hasNakedIndexParam) {
        params.delete("index");
        indexValues.filter((v) => v).forEach((v) => params.append("index", v));
        let qs = params.toString();
        path.search = qs ? `?${qs}` : "";
      }
    }
    if ((!action || action === ".") && match.route.index) {
      path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
    }
    if (basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    return createPath(path);
  }
  var SCROLL_RESTORATION_STORAGE_KEY = "react-router-scroll-positions";
  var savedScrollPositions = {};
  function getScrollRestorationKey(location, matches, basename, getKey) {
    let key = null;
    if (getKey) {
      if (basename !== "/") {
        key = getKey(
          {
            ...location,
            pathname: stripBasename(location.pathname, basename) || location.pathname
          },
          matches
        );
      } else {
        key = getKey(location, matches);
      }
    }
    if (key == null) {
      key = location.key;
    }
    return key;
  }
  function useScrollRestoration({
    getKey,
    storageKey
  } = {}) {
    let { router } = useDataRouterContext3(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { restoreScrollPosition, preventScrollReset } = useDataRouterState2(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { basename } = React10.useContext(NavigationContext);
    let location = useLocation();
    let matches = useMatches();
    let navigation = useNavigation();
    React10.useEffect(() => {
      window.history.scrollRestoration = "manual";
      return () => {
        window.history.scrollRestoration = "auto";
      };
    }, []);
    usePageHide(
      React10.useCallback(() => {
        if (navigation.state === "idle") {
          let key = getScrollRestorationKey(location, matches, basename, getKey);
          savedScrollPositions[key] = window.scrollY;
        }
        try {
          sessionStorage.setItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY,
            JSON.stringify(savedScrollPositions)
          );
        } catch (error) {
          warning(
            false,
            `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${error}).`
          );
        }
        window.history.scrollRestoration = "auto";
      }, [navigation.state, getKey, basename, location, matches, storageKey])
    );
    if (typeof document !== "undefined") {
      React10.useLayoutEffect(() => {
        try {
          let sessionPositions = sessionStorage.getItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY
          );
          if (sessionPositions) {
            savedScrollPositions = JSON.parse(sessionPositions);
          }
        } catch (e2) {
        }
      }, [storageKey]);
      React10.useLayoutEffect(() => {
        let disableScrollRestoration = router?.enableScrollRestoration(
          savedScrollPositions,
          () => window.scrollY,
          getKey ? (location2, matches2) => getScrollRestorationKey(location2, matches2, basename, getKey) : void 0
        );
        return () => disableScrollRestoration && disableScrollRestoration();
      }, [router, basename, getKey]);
      React10.useLayoutEffect(() => {
        if (restoreScrollPosition === false) {
          return;
        }
        if (typeof restoreScrollPosition === "number") {
          window.scrollTo(0, restoreScrollPosition);
          return;
        }
        try {
          if (location.hash) {
            let el2 = document.getElementById(
              decodeURIComponent(location.hash.slice(1))
            );
            if (el2) {
              el2.scrollIntoView();
              return;
            }
          }
        } catch {
          warning(
            false,
            `"${location.hash.slice(
              1
            )}" is not a decodable element ID. The view will not scroll to it.`
          );
        }
        if (preventScrollReset === true) {
          return;
        }
        window.scrollTo(0, 0);
      }, [location, restoreScrollPosition, preventScrollReset]);
    }
  }
  function usePageHide(callback, options) {
    let { capture } = options || {};
    React10.useEffect(() => {
      let opts = capture != null ? { capture } : void 0;
      window.addEventListener("pagehide", callback, opts);
      return () => {
        window.removeEventListener("pagehide", callback, opts);
      };
    }, [callback, capture]);
  }
  function useViewTransitionState(to, { relative } = {}) {
    let vtContext = React10.useContext(ViewTransitionContext);
    invariant(
      vtContext != null,
      "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
    );
    let { basename } = useDataRouterContext3(
      "useViewTransitionState"
      /* useViewTransitionState */
    );
    let path = useResolvedPath(to, { relative });
    if (!vtContext.isTransitioning) {
      return false;
    }
    let currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
    let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
    return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
  }

  // ../../opt/files/kit/index.tsx
  var import_jsx_runtime26 = __toESM(require_jsx_runtime());
  function RouteBridge() {
    const location = useLocation();
    const navigate = useNavigate();
    (0, import_react29.useEffect)(() => {
      window.instinctFile.route(location.pathname + location.search + location.hash);
    }, [location]);
    (0, import_react29.useEffect)(() => {
      const restore = (event) => navigate(event.detail, { replace: true });
      window.addEventListener("instinct-route", restore);
      return () => window.removeEventListener("instinct-route", restore);
    }, [navigate]);
    return null;
  }
  function FileRouter({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(MemoryRouter, { initialEntries: [window.instinctFile.initialRoute], children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(RouteBridge, {}),
      children
    ] });
  }

  // src/App.tsx
  var import_react31 = __toESM(require_react());

  // src/fontdata.ts
  var AMIRI = "data:font/woff;base64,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";

  // src/audio.ts
  var SONG = "";

  // src/Guestbook.tsx
  var import_react30 = __toESM(require_react());
  var import_jsx_runtime27 = __toESM(require_jsx_runtime());
  var SB_URL = "https://czwtwqoqdoskrbpxrqsm.supabase.co";
  var SB_KEY = "sb_publishable_gW0_i5hy6fMAaTMOK_e4kQ_oxz8y11J";
  var headers = { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, "Content-Type": "application/json" };
  var CSS2 = `
.gb-wrap{position:relative;z-index:2;padding:34px 16px 54px;direction:rtl;font-family:inherit;line-height:1.7;text-align:right}
.gb-card{max-width:460px;margin:0 auto;background:var(--gb-card);color:var(--gb-text);border:1.5px solid var(--gb-border);border-radius:22px;padding:22px 18px 18px;box-shadow:0 10px 30px rgba(0,0,0,.14)}
.gb-card h3{margin:0 0 4px;text-align:center;font-size:24px;font-weight:700;color:var(--gb-title)}
.gb-sub{margin:0 0 14px;text-align:center;font-size:13.5px;opacity:.78}
.gb-in{display:block;width:100%;box-sizing:border-box;margin:0 0 10px;padding:11px 14px;border-radius:14px;border:1.5px solid var(--gb-border);background:rgba(255,255,255,.12);color:inherit;font:inherit;font-size:16px;outline:none;direction:rtl;resize:vertical}
.gb-in::placeholder{color:inherit;opacity:.5}
.gb-in:focus{border-color:var(--gb-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--gb-accent) 30%,transparent)}
.gb-btn{display:block;width:100%;padding:12px;border:0;border-radius:999px;background:var(--gb-accent);color:var(--gb-acct);font:inherit;font-size:17px;font-weight:700;cursor:pointer}
.gb-btn:disabled{opacity:.55;cursor:default}
.gb-st{min-height:20px;margin:8px 0 2px;text-align:center;font-size:13.5px}
.gb-list{margin-top:10px;display:flex;flex-direction:column;gap:9px;max-height:380px;overflow-y:auto}
.gb-msg{padding:10px 13px;border-radius:14px;background:rgba(127,127,127,.12);border-inline-start:3px solid var(--gb-accent)}
.gb-msg b{display:block;font-size:15px;color:var(--gb-title)}
.gb-msg p{margin:2px 0 0;font-size:15px;white-space:pre-wrap;overflow-wrap:anywhere}
.gb-empty{text-align:center;font-size:14px;opacity:.7;margin:8px 0 0}
`;
  function Guestbook({ design, theme }) {
    const [name, setName] = (0, import_react30.useState)("");
    const [text, setText] = (0, import_react30.useState)("");
    const [wishes, setWishes] = (0, import_react30.useState)(null);
    const [status, setStatus] = (0, import_react30.useState)("");
    const [busy, setBusy] = (0, import_react30.useState)(false);
    const [loadErr, setLoadErr] = (0, import_react30.useState)(false);
    const lastSend = (0, import_react30.useRef)(0);
    const load = () => {
      fetch(SB_URL + "/rest/v1/rpc/list_all_wishes", { method: "POST", headers, body: "{}" }).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      }).then((rows) => {
        setWishes(rows);
        setLoadErr(false);
      }).catch(() => {
        setLoadErr(true);
        setWishes((w2) => w2 ?? []);
      });
    };
    (0, import_react30.useEffect)(load, [design]);
    const send = async () => {
      const n = name.trim(), m = text.trim();
      if (!n || !m) {
        setStatus("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0648\u062A\u0647\u0646\u0626\u062A\u0643 \u0627\u0644\u0623\u0648\u0644");
        return;
      }
      if (Date.now() - lastSend.current < 8e3) {
        setStatus("\u0627\u0633\u062A\u0646\u0649 \u062B\u0648\u0627\u0646\u064A \u0648\u0627\u0628\u0639\u062A \u062A\u0627\u0646\u064A");
        return;
      }
      setBusy(true);
      setStatus("");
      try {
        const r = await fetch(SB_URL + "/rest/v1/wishes", { method: "POST", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ design, name: n.slice(0, 40), message: m.slice(0, 300) }) });
        if (!r.ok) throw new Error(String(r.status));
        lastSend.current = Date.now();
        setTimeout(load, 900);
        setWishes((w2) => [{ name: n, message: m, created_at: (/* @__PURE__ */ new Date()).toISOString() }, ...w2 ?? []]);
        setText("");
        setStatus("\u0648\u0635\u0644\u062A \u062A\u0647\u0646\u0626\u062A\u0643\u060C \u0634\u0643\u0631\u064B\u0627 \u0644\u064A\u0643 \u{1F90D}");
      } catch {
        setStatus("\u0645\u0627 \u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u0628\u0639\u062A \u0627\u0644\u062A\u0647\u0646\u0626\u0629\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A");
      }
      setBusy(false);
    };
    const vars = {
      ["--gb-card"]: theme.card,
      ["--gb-text"]: theme.text,
      ["--gb-accent"]: theme.accent,
      ["--gb-acct"]: theme.accentText,
      ["--gb-border"]: theme.border ?? theme.accent,
      ["--gb-title"]: theme.title ?? theme.accent
    };
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("section", { className: "gb-wrap", "aria-label": "\u0633\u062C\u0644 \u0627\u0644\u062A\u0647\u0627\u0646\u064A", style: vars, children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("style", { children: CSS2 }),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "gb-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("h3", { children: "\u0633\u062C\u0644 \u0627\u0644\u062A\u0647\u0627\u0646\u064A" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "gb-sub", children: "\u0627\u0643\u062A\u0628 \u062A\u0647\u0646\u0626\u062A\u0643 \u0644\u0644\u0639\u0631\u0648\u0633\u064A\u0646 \u0648\u0647\u062A\u0648\u0635\u0644\u0647\u0645" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("input", { className: "gb-in", placeholder: "\u0627\u0633\u0645\u0643", value: name, maxLength: 40, onChange: (e2) => setName(e2.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("textarea", { className: "gb-in", placeholder: "\u0627\u0643\u062A\u0628 \u062A\u0647\u0646\u0626\u062A\u0643", rows: 3, value: text, maxLength: 300, onChange: (e2) => setText(e2.target.value) }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "gb-btn", disabled: busy, onClick: () => {
          void send();
        }, children: busy ? "\u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u2026" : "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u062A\u0647\u0646\u0626\u0629" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "gb-st", role: "status", children: status }),
        loadErr && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "gb-empty", children: "\u0645\u0627 \u0642\u062F\u0631\u0646\u0627\u0634 \u0646\u062D\u0645\u0651\u0644 \u0627\u0644\u062A\u0647\u0627\u0646\u064A \u062F\u0644\u0648\u0642\u062A\u064A" }),
        wishes && wishes.length === 0 && !loadErr && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "gb-empty", children: "\u0643\u0646 \u0623\u0648\u0644 \u0645\u0646 \u064A\u0647\u0646\u0651\u0626" }),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "gb-list", children: (wishes ?? []).map((w2, i) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "gb-msg", children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("b", { children: w2.name }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { children: w2.message })
        ] }, i)) })
      ] })
    ] });
  }

  // src/App.tsx
  var import_jsx_runtime28 = __toESM(require_jsx_runtime());
  var songUrl = (() => {
    if (!SONG) return null;
    try {
      const bin = atob(SONG.split(",")[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
    } catch {
      return SONG;
    }
  })();
  var FONT_CSS = `@font-face{font-family:'WdAmiri';src:url("${AMIRI}") format('woff');font-weight:400 700;font-display:swap}`;
  var GROOM = "\u0625\u0633\u0644\u0627\u0645";
  var BRIDE = "\u0623\u0645\u0627\u0646\u064A";
  var AR = (n) => n.toLocaleString("ar-EG");
  var HOME = "2026-12-12T00:00:00+02:00";
  var HOTEL = "2026-12-14T00:00:00+02:00";
  var ICS = "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding//AR", "BEGIN:VEVENT", "UID:home-20261212@wedding", "DTSTAMP:20261201T000000Z", "DTSTART;VALUE=DATE:20261212", "DTEND;VALUE=DATE:20261213", "SUMMARY:\u0641\u0631\u062D\u0629 \u0627\u0644\u0628\u064A\u062A - \u0625\u0633\u0644\u0627\u0645 \u0648\u0623\u0645\u0627\u0646\u064A", "END:VEVENT", "BEGIN:VEVENT", "UID:hotel-20261214@wedding", "DTSTAMP:20261201T000000Z", "DTSTART;TZID=Africa/Cairo:20261214T180000", "DTEND;TZID=Africa/Cairo:20261214T220000", "SUMMARY:\u062D\u0641\u0644 \u0632\u0641\u0627\u0641 \u0625\u0633\u0644\u0627\u0645 \u0648\u0623\u0645\u0627\u0646\u064A - \u0641\u0646\u062F\u0642 \u062C\u0648\u0644\u062F\u0646 \u062C\u0648\u064A\u0644 - \u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629", "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
  function Leaf({ x: x2, y, r, s = 1, c = 0 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { transform: `translate(${x2} ${y}) rotate(${r}) scale(${s})`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M0 0 C14 -10 34 -10 54 0 C34 10 14 10 0 0Z", fill: `url(#w12lf${c % 3})` }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M2 0 H48", stroke: "#e8e2c4", strokeOpacity: ".55", strokeWidth: ".8" })
    ] });
  }
  function Magnolia({ x: x2, y, s = 1, r = 0 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { transform: `translate(${x2} ${y}) rotate(${r}) scale(${s})`, children: [
      [0, 51, 103, 154, 206, 257, 308].map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { transform: `rotate(${a})`, d: "M0 0 C-16 -14 -15 -40 0 -50 C15 -40 16 -14 0 0Z", fill: "url(#w12pt)", stroke: "#d9c79a", strokeWidth: ".7", strokeOpacity: ".7", opacity: 0.92 - i % 2 * 0.05 }, "o" + a)),
      [25, 78, 130, 182, 233, 285].map((a) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { transform: `rotate(${a})`, d: "M0 0 C-11 -9 -10 -27 0 -33 C10 -27 11 -9 0 0Z", fill: "url(#w12pt2)", stroke: "#d9c79a", strokeWidth: ".6", strokeOpacity: ".7" }, "i" + a)),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { r: "7", fill: "#e5c777" }),
      Array.from({ length: 12 }, (_2, k3) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: Math.cos(k3 * 0.52) * 6.5, cy: Math.sin(k3 * 0.52) * 6.5, r: "1.3", fill: "#a9772a" }, k3))
    ] });
  }
  function Bud({ x: x2, y, r, s = 1 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { transform: `translate(${x2} ${y}) rotate(${r}) scale(${s})`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M0 0 C-9 -8 -8 -22 0 -30 C8 -22 9 -8 0 0Z", fill: "url(#w12pt)", stroke: "#d9c79a", strokeWidth: ".6" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M0 0 C-3 8 -8 14 -14 16", stroke: "#3f6a45", strokeWidth: "2", fill: "none" })
    ] });
  }
  function Defs() {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("radialGradient", { id: "w12pt", cx: ".5", cy: ".85", r: ".9", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#f3e7c3" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: ".55", stopColor: "#fffaf0" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#fff" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("radialGradient", { id: "w12pt2", cx: ".5", cy: ".85", r: ".9", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#efe1b8" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#fffdf6" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("linearGradient", { id: "w12lf0", x1: "0", x2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#2d5a3a" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#6f9a6a" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("linearGradient", { id: "w12lf1", x1: "0", x2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#23472f" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#4d7d55" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("linearGradient", { id: "w12lf2", x1: "0", x2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#7aa27a" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#c3d3a8" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("linearGradient", { id: "w12gold", x1: "0", x2: "1", y1: "0", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#e6c36e" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: ".5", stopColor: "#b8893a" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#8f6420" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("radialGradient", { id: "w12wash", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#9bb69b", stopOpacity: ".5" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#9bb69b", stopOpacity: "0" })
      ] })
    ] });
  }
  var Cluster = import_react31.default.memo(({ size = 230, flip = false }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("svg", { className: "w12-cluster", width: size, height: size, viewBox: "0 0 230 230", "aria-hidden": "true", style: flip ? { transform: "scale(-1,-1)" } : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Defs, {}),
    /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { className: "w12-sway", children: [
      [[8, 40, 20, 1.2, 0], [20, 12, 48, 1.1, 1], [4, 100, -5, 1.1, 1], [30, 20, 30, 1.5, 0], [10, 70, 5, 1.4, 2], [56, 8, 65, 1, 0], [14, 130, -25, 1, 0], [70, 4, 75, 0.9, 2]].map(([x2, y, r, s, c], i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Leaf, { x: x2, y, r, s, c }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Leaf, { x: 74, y: 56, r: -30, s: 1.5, c: 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Leaf, { x: 60, y: 92, r: 40, s: 1.4, c: 0 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Leaf, { x: 96, y: 58, r: 20, s: 1.3, c: 2 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Magnolia, { x: 74, y: 78, s: 1.25, r: 10 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Magnolia, { x: 36, y: 120, s: 0.8, r: -30 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Magnolia, { x: 118, y: 40, s: 0.65, r: 40 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Bud, { x: 128, y: 78, r: 70, s: 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Bud, { x: 20, y: 170, r: -20, s: 0.9 }),
      [[100, 98], [50, 54], [140, 24], [24, 94], [90, 20]].map(([x2, y], i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: x2, cy: y, r: "1.8", fill: "#d9ad4f", opacity: ".85" }, i))
    ] })
  ] }));
  var Garland = import_react31.default.memo(({ h: h2 = 260 }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("svg", { width: "56", height: h2, viewBox: `0 0 56 ${h2}`, "aria-hidden": "true", children: [
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Defs, {}),
    Array.from({ length: Math.floor(h2 / 36) }, (_2, i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Leaf, { x: 4, y: 14 + i * 36, r: i % 2 ? -50 : 35, s: 0.9, c: i }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Leaf, { x: 8, y: 26 + i * 36, r: i % 2 ? 40 : -35, s: 0.7, c: i + 1 })
    ] }, i)),
    /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: `M4 0 Q 22 ${h2 / 2} 4 ${h2}`, stroke: "#4a7a50", strokeWidth: "1.6", fill: "none" })
  ] }));
  function Ornament() {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("svg", { className: "w12-orn", viewBox: "0 0 300 36", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Defs, {}),
      [0, 1].map((side) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { transform: side ? "translate(300 0) scale(-1 1)" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M138 18 H40", stroke: "url(#w12gold)", strokeWidth: "1", opacity: ".7" }),
        [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { transform: `translate(${128 - i * 18} 18) rotate(${-28})`, d: "M0 0 C6 -6 16 -6 22 0 C16 5 6 5 0 0Z", fill: "#c9a24f", opacity: 0.95 - i * 0.1 }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { transform: `translate(${128 - i * 18} 18) rotate(${28})`, d: "M0 0 C6 -6 16 -6 22 0 C16 5 6 5 0 0Z", fill: "#d7b86a", opacity: 0.95 - i * 0.1 })
        ] }, i))
      ] }, side)),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M150 30 C132 18 134 7 142 7 C146 7 150 11 150 14 C150 11 154 7 158 7 C166 7 168 18 150 30Z", fill: "url(#w12gold)" })
    ] });
  }
  var Heart = ({ s = 20, c = "#fff" }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("svg", { width: s, height: s, viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M12 21 C-2 11 4 1 12 7 C20 1 26 11 12 21Z", fill: c }) });
  var CARDS = [{ t: "\u062E\u0627\u062A\u0645\u064A\u0646 \u0648\u0642\u0644\u0628\u064A\u0646", k: 0 }, { t: "\u0623\u0648\u0644 \u0648\u0631\u062F", k: 1 }, { t: "\u0642\u0644\u0628 \u0648\u0627\u062D\u062F", k: 2 }, { t: "\u0641\u0627\u0646\u0648\u0633 \u0627\u0644\u0641\u0631\u062D\u0629", k: 3 }, { t: "\u0642\u0645\u0631 \u062F\u064A\u0633\u0645\u0628\u0631", k: 4 }];
  function Reveal({ children, d = 0 }) {
    const ref = (0, import_react31.useRef)(null);
    const [on2, setOn] = (0, import_react31.useState)(false);
    (0, import_react31.useEffect)(() => {
      const el2 = ref.current;
      if (!el2) return;
      const root = el2.closest(".w12-root");
      const io2 = new IntersectionObserver((es2) => {
        if (es2.some((e2) => e2.isIntersecting)) {
          setOn(true);
          io2.disconnect();
        }
      }, { root, threshold: 0.12 });
      io2.observe(el2);
      return () => io2.disconnect();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref, className: "w12-rv" + (on2 ? " on" : ""), style: { transitionDelay: d + "ms" }, children });
  }
  function App() {
    const [open, setOpen] = (0, import_react31.useState)(false);
    const [closing, setClosing] = (0, import_react31.useState)(false);
    const [muted, setMuted] = (0, import_react31.useState)(false);
    const [now, setNow] = (0, import_react31.useState)(Date.now());
    const [idx, setIdx] = (0, import_react31.useState)(2);
    const [gift, setGift] = (0, import_react31.useState)(false);
    const [msgs, setMsgs] = (0, import_react31.useState)([{ n: "\u0645\u062B\u0627\u0644", t: "\u0623\u0644\u0641 \u0645\u0628\u0631\u0648\u0643 \u064A\u0627 \u0625\u0633\u0644\u0627\u0645 \u0648\u0623\u0645\u0627\u0646\u064A! (\u0631\u0633\u0627\u0644\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629)" }]);
    const [nm, setNm] = (0, import_react31.useState)("");
    const [tx, setTx] = (0, import_react31.useState)("");
    const audioRef = (0, import_react31.useRef)(null);
    const userMuted = (0, import_react31.useRef)(false);
    const rootRef = (0, import_react31.useRef)(null);
    const par1 = (0, import_react31.useRef)(null);
    const par2 = (0, import_react31.useRef)(null);
    const touch = (0, import_react31.useRef)(0);
    (0, import_react31.useEffect)(() => {
      const t = setInterval(() => setNow(Date.now()), 6e4);
      return () => clearInterval(t);
    }, []);
    (0, import_react31.useEffect)(() => {
      if (!open || !songUrl) return;
      const kick = () => {
        const a = audioRef.current;
        if (a && a.paused && !userMuted.current) a.play().catch(() => {
        });
      };
      window.addEventListener("pointerdown", kick);
      return () => window.removeEventListener("pointerdown", kick);
    }, [open]);
    (0, import_react31.useEffect)(() => {
      if (!open) return;
      const el2 = rootRef.current;
      if (!el2) return;
      const on2 = () => {
        const y = el2.scrollTop;
        if (par1.current) par1.current.style.transform = `translate3d(0,${(y * 0.18).toFixed(1)}px,0)`;
        if (par2.current) par2.current.style.transform = `translate3d(0,${(-y * 0.12).toFixed(1)}px,0)`;
      };
      el2.addEventListener("scroll", on2, { passive: true });
      return () => el2.removeEventListener("scroll", on2);
    }, [open]);
    const go2 = () => {
      const a = audioRef.current;
      if (a) {
        a.currentTime = 0;
        a.play().catch(() => {
        });
      }
      setClosing(true);
      setTimeout(() => {
        setOpen(true);
        rootRef.current?.scrollTo?.(0, 0);
      }, 900);
    };
    const days = (iso) => Math.max(0, Math.ceil((new Date(iso).getTime() - now) / 864e5));
    const dh = days(HOME), dw = days(HOTEL);
    const step = (d) => setIdx((i) => Math.min(CARDS.length - 1, Math.max(0, i + d)));
    const send = () => {
      if (!tx.trim()) return;
      setMsgs((m) => [{ n: nm.trim() || "\u0636\u064A\u0641", t: tx.trim() }, ...m]);
      setTx("");
    };
    const cal = [null, null, null, ...Array.from({ length: 31 }, (_2, i) => i + 1)];
    const wd2 = ["\u0633\u0628\u062A", "\u0623\u062D\u062F", "\u0627\u062B\u0646\u064A\u0646", "\u062B\u0644\u0627\u062B\u0627\u0621", "\u0623\u0631\u0628\u0639\u0627\u0621", "\u062E\u0645\u064A\u0633", "\u062C\u0645\u0639\u0629"];
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-root", dir: "rtl", lang: "ar", ref: rootRef, children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("style", { children: FONT_CSS }),
      songUrl && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("audio", { ref: audioRef, src: songUrl, loop: true, preload: "auto" }),
      !open && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-cover" + (closing ? " is-closing" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-fl", children: Array.from({ length: 14 }, (_2, i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { style: { left: i * 37 % 100 + "%", animationDelay: i * 0.9 % 7 + "s", animationDuration: 7 + i % 5 + "s" } }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-corner tl", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Cluster, { size: 170 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-corner br", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Cluster, { size: 170, flip: true }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-medal", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Heart, { s: 22 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("h1", { className: "w12-c-names", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: GROOM }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { children: "&" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: BRIDE })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Ornament, {}),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-c-date", children: "\u0661\u0662 \u0648 \u0661\u0664 \u062F\u064A\u0633\u0645\u0628\u0631 \u0662\u0660\u0662\u0666" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-c-inv", children: "\u0646\u062A\u0634\u0631\u0641 \u0628\u062F\u0639\u0648\u062A\u0643\u0645" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", className: "w12-btn", onClick: go2, children: "\u0641\u062A\u062D" })
        ] })
      ] }),
      open && songUrl && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "w12-audio", onClick: () => {
        const a = audioRef.current;
        if (!a) return;
        if (a.paused) {
          userMuted.current = false;
          a.play().catch(() => {
          });
          setMuted(false);
        } else {
          userMuted.current = true;
          a.pause();
          setMuted(true);
        }
      }, "aria-label": muted ? "\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649" : "\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("svg", { width: "22", height: "22", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M9 17V5l11-2v12", fill: "none", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: "6.5", cy: "17.5", r: "3", fill: "#fff" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: "17.5", cy: "15.5", r: "3", fill: "#fff" }),
        muted && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M3 3 L21 21", stroke: "#ffd98a", strokeWidth: "2.4", strokeLinecap: "round" })
      ] }) }),
      open && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("main", { className: "w12-page", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-wash a" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-wash b" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-wash c" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-par p1", ref: par1, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Cluster, { size: 250 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-par p2", ref: par2, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Cluster, { size: 250, flip: true }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-gar l", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Garland, { h: 520 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-gar r", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Garland, { h: 520 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "w12-hero", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-arch", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(Reveal, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-h-k", children: "\u0623\u0647\u0644\u0627\u064B \u0628\u0643\u0645 \u0641\u064A \u062D\u0641\u0644 \u0632\u0641\u0627\u0641\u0646\u0627" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-hl", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", {}),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Heart, { s: 14, c: "#b8893a" }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", {})
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(Reveal, { d: 150, children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "w12-h-n", children: GROOM }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-amp", children: "&" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h2", { className: "w12-h-n", children: BRIDE })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { d: 300, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Ornament, {}) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "w12-sec", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-box", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { className: "w12-t", children: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062D\u0641\u0644" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-gold", children: "\u0628\u0643\u0644 \u0627\u0644\u062D\u0628 \u0648\u0627\u0644\u0633\u0631\u0648\u0631 \u0646\u0639\u0644\u0646 \u0639\u0646 \u0632\u0641\u0627\u0641\u0646\u0627" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-bigname", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: GROOM }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { children: "&" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: BRIDE })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-ev", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-lab", children: "\u0641\u0631\u062D\u0629 \u0627\u0644\u0628\u064A\u062A" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-day", children: "\u0627\u0644\u0633\u0628\u062A" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-date", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: AR(12) }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("u", {}),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { children: [
                "\u062F\u064A\u0633\u0645\u0628\u0631",
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("br", {}),
                AR(2026)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Ornament, {}),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-ev", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-lab", children: "\u062D\u0641\u0644 \u0627\u0644\u0632\u0641\u0627\u0641" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "w12-day", children: [
              "\u0627\u0644\u0627\u062B\u0646\u064A\u0646 \xB7 ",
              AR(6),
              " \u0645\u0633\u0627\u0621\u064B"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-date", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: AR(14) }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("u", {}),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("span", { children: [
                "\u062F\u064A\u0633\u0645\u0628\u0631",
                /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("br", {}),
                AR(2026)
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w12-place", children: "\u0641\u0646\u062F\u0642 \u062C\u0648\u0644\u062F\u0646 \u062C\u0648\u064A\u0644 \xB7 \u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629" })
          ] })
        ] }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "w12-sec", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-box", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { className: "w12-t", children: "\u0627\u0644\u0639\u062F \u0627\u0644\u062A\u0646\u0627\u0632\u0644\u064A" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "w12-cd", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: AR(dh) }),
            " \u064A\u0648\u0645 \u0639\u0644\u0649 \u0641\u0631\u062D\u0629 \u0627\u0644\u0628\u064A\u062A"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "w12-cd", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: AR(dw) }),
            " \u064A\u0648\u0645 \u0639\u0644\u0649 \u062D\u0641\u0644 \u0627\u0644\u0632\u0641\u0627\u0641"
          ] })
        ] }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "w12-sec", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(Reveal, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w12-calbox", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("h3", { className: "w12-cm", children: [
              "\u062F\u064A\u0633\u0645\u0628\u0631 ",
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("em", { children: "\u0662\u0660\u0662\u0666" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-wd", children: wd2.map((d) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: d }, d)) }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w12-days", children: cal.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: d === 12 || d === 14 ? "hot" : "", children: d === 12 || d === 14 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Heart, { s: 30, c: "#fff" }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: AR(d) })
            ] }) : d ? AR(d) : "" }, i)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("a", { className: "w12-addcal", href: ICS, download: "wedding-islam-amani.ics", children: "\u0623\u0636\u0641 \u0625\u0644\u0649 \u0627\u0644\u062A\u0642\u0648\u064A\u0645" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Guestbook, { design: "kmcollvj9whk", theme: { card: "#fffdf8", text: "#2f4a33", accent: "#b8893a", accentText: "#ffffff", title: "#2f4a33" } }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("footer", { className: "w12-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Ornament, {}),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { children: [
            GROOM,
            " & ",
            BRIDE
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("small", { children: "\u0661\u0662 \u0648 \u0661\u0664 \u062F\u064A\u0633\u0645\u0628\u0631 \u0662\u0660\u0662\u0666" })
        ] })
      ] })
    ] });
  }

  // src/main.tsx
  var import_jsx_runtime29 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime29.jsx)(FileRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(App, {}) }));
})();
/*! Bundled license information:

classnames/index.js:
  (*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  *)
*/
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-router/dist/development/chunk-BV7QT456.mjs:
react-router/dist/development/index.mjs:
  (**
   * react-router v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
