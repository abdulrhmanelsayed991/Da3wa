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
  var SCHE = "data:font/woff;base64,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";
  var ALMARAI = "data:font/woff;base64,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";
  var ALMARAI_B = "data:font/woff;base64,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";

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
      fetch(SB_URL + "/rest/v1/rpc/list_wishes_by_design", { method: "POST", headers, body: JSON.stringify({ p_design: design }) }).then((r) => {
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
  var FONT_CSS = `@font-face{font-family:'WdSche';src:url("${SCHE}") format('woff');font-display:swap}@font-face{font-family:'WdBody8';src:url("${ALMARAI}") format('woff');font-weight:400;font-display:swap}@font-face{font-family:'WdBody8';src:url("${ALMARAI_B}") format('woff');font-weight:700;font-display:swap}`;
  var GROOM = "\u0625\u0633\u0644\u0627\u0645";
  var BRIDE = "\u0623\u0645\u0627\u0646\u064A";
  var DAYS = [
    { id: "home", n: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0623\u0648\u0644", title: "الحنة", place: "", date: "\u0627\u0644\u0633\u0628\u062A 12 \u062F\u064A\u0633\u0645\u0628\u0631 2026", time: "", day: 12, target: "2026-12-12T00:00:00+02:00" },
    { id: "hotel", n: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062B\u0627\u0646\u064A", title: "\u062D\u0641\u0644 \u0627\u0644\u0632\u0641\u0627\u0641", place: "\u0641\u0646\u062F\u0642 \u062C\u0648\u0644\u062F\u0646 \u062C\u0648\u064A\u0644\u060C \u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629", date: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646 14 \u062F\u064A\u0633\u0645\u0628\u0631 2026", time: "\u0627\u0644\u0633\u0627\u0639\u0629 6 \u0645\u0633\u0627\u0621\u064B", day: 14, target: "2026-12-14T00:00:00+02:00" }
  ];
  var AR = (n) => n.toLocaleString("ar-EG");
  function Boat({ flip }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("svg", { viewBox: "0 0 90 80", className: "w8-boat-svg", style: { transform: flip ? "scaleX(-1)" : void 0 }, "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M44 6 L44 52 L14 52 Z", fill: "#fffaf2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M48 14 L48 52 L72 52 Z", fill: "#ffe3c4" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "43", y: "4", width: "2.5", height: "52", fill: "#7a5238" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M6 56 L84 56 C 78 70 66 74 54 74 L36 74 C 24 74 12 70 6 56 Z", fill: "#d6407f" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M10 60 L80 60", stroke: "#fffaf2", strokeWidth: "2" })
    ] });
  }
  function Scene({ id: id2 }) {
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("svg", { viewBox: "0 0 390 844", preserveAspectRatio: "xMidYMid slice", className: "w8-scene", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("defs", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("linearGradient", { id: id2 + "sky", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#8fbdea" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: ".55", stopColor: "#fddfcc" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#ffc79c" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("linearGradient", { id: id2 + "sea", x1: "0", y1: "0", x2: "0", y2: "1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#7ccfdc" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: ".5", stopColor: "#2a86b9" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#123f7c" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("radialGradient", { id: id2 + "sun", cx: "50%", cy: "50%", r: "50%", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "0", stopColor: "#fff3cc", stopOpacity: ".95" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("stop", { offset: "1", stopColor: "#ffd2a0", stopOpacity: "0" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { width: "390", height: "430", fill: `url(#${id2}sky)` }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: "262", cy: "330", r: "130", fill: `url(#${id2}sun)` }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: "262", cy: "340", r: "38", fill: "#fff4d2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { className: "w8-cloud c1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ellipse", { cx: "80", cy: "120", rx: "48", ry: "13", fill: "#fff", opacity: ".85" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ellipse", { cx: "108", cy: "110", rx: "30", ry: "14", fill: "#fff", opacity: ".9" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { className: "w8-cloud c2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ellipse", { cx: "290", cy: "80", rx: "55", ry: "12", fill: "#fff", opacity: ".8" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ellipse", { cx: "270", cy: "72", rx: "28", ry: "13", fill: "#fff", opacity: ".9" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("g", { className: "w8-cloud c3", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ellipse", { cx: "200", cy: "210", rx: "40", ry: "10", fill: "#fff", opacity: ".7" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M0 420 C 60 392 120 398 170 408 S 300 396 390 416 V 440 H0Z", fill: "#bfaedb", opacity: ".85" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { y: "430", width: "390", height: "414", fill: `url(#${id2}sea)` }),
      [0, 1, 2, 3, 4, 5].map((k3) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { className: "w8-glint", style: { ["--d"]: k3 * 0.4 + "s" }, x: 262 - (40 - k3 * 4), y: 440 + k3 * 13, width: (40 - k3 * 4) * 2, height: "3", rx: "1.5", fill: "#fff0c0", opacity: ".6" }, k3)),
      [0, 1, 2, 3].map((k3) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { className: "w8-wave" + (k3 % 2 ? " b" : ""), d: `M-40 ${520 + k3 * 58} q 20 -9 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`, fill: "none", stroke: "#fff", strokeOpacity: ".4", strokeWidth: "2" }, k3)),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("ellipse", { cx: "344", cy: "432", rx: "50", ry: "12", fill: "#e8cdb0" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "336", y: "372", width: "16", height: "58", fill: "#fffaf2" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "336", y: "392", width: "16", height: "9", fill: "#d6407f" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "336", y: "412", width: "16", height: "9", fill: "#d6407f" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "333", y: "366", width: "22", height: "8", fill: "#2a6fc0" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M335 366 L344 354 L353 366 Z", fill: "#d6407f" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M0 372 C 70 366 124 392 152 436 C 176 476 152 526 112 566 C 80 598 40 626 0 646 Z", fill: "#f2dfc8" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M0 520 C 50 520 100 500 120 470 C 128 520 90 580 0 646 Z", fill: "#e4c9aa", opacity: ".7" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "6", y: "384", width: "58", height: "46", fill: "#fffaf2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "52", y: "384", width: "12", height: "46", fill: "#efe3d0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M13 384 a22 22 0 0 1 44 0 Z", fill: "#2a6fc0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "33", y: "358", width: "3", height: "8", fill: "#fffaf2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "68", y: "414", width: "50", height: "38", fill: "#fffaf2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "106", y: "414", width: "12", height: "38", fill: "#efe3d0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M76 414 a17 17 0 0 1 34 0 Z", fill: "#2a6fc0", opacity: ".95" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "14", y: "436", width: "72", height: "42", fill: "#fffaf2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "74", y: "436", width: "12", height: "42", fill: "#efe3d0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M42 478 v-20 a10 10 0 0 1 20 0 v20 Z", fill: "#2a6fc0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "88", y: "462", width: "46", height: "36", fill: "#fffaf2" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "124", y: "462", width: "10", height: "36", fill: "#efe3d0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "100", y: "474", width: "10", height: "14", rx: "5", fill: "#2a6fc0" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M20 500 L130 500 M30 512 L120 512 M40 524 L108 524", stroke: "#d9c3a6", strokeWidth: "3" }),
      [[118, 405, 14], [132, 424, 11], [22, 482, 13], [96, 458, 10], [4, 434, 12], [128, 452, 9], [60, 440, 8]].map(([x2, y, r], k3) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: x2, cy: y, r, fill: "#d6407f" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("circle", { cx: x2 + 5, cy: y - 4, r: r * 0.62, fill: "#f06bb4" })
      ] }, k3)),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("g", { className: "w8-boat", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("g", { transform: "translate(236 478) scale(.7)", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M44 6 L44 52 L14 52 Z", fill: "#fffaf2" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M48 14 L48 52 L72 52 Z", fill: "#ffe3c4" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("rect", { x: "43", y: "4", width: "2.5", height: "52", fill: "#7a5238" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("path", { d: "M6 56 L84 56 C 78 70 66 74 54 74 L36 74 C 24 74 12 70 6 56 Z", fill: "#d6407f" })
      ] }) })
    ] });
  }
  function Sea() {
    const [x2, setX] = (0, import_react31.useState)(30);
    const [flip, setFlip] = (0, import_react31.useState)(false);
    const [rip, setRip] = (0, import_react31.useState)([]);
    const [taps, setTaps] = (0, import_react31.useState)(0);
    const ref = (0, import_react31.useRef)(null);
    const tap = (e2) => {
      const r = ref.current.getBoundingClientRect();
      const px = (e2.clientX - r.left) / r.width * 100;
      const py = e2.clientY - r.top;
      setFlip(px < x2);
      setX(Math.min(Math.max(px, 12), 88));
      setTaps((t) => t + 1);
      const id2 = Date.now() + Math.random();
      setRip((s) => [...s.slice(-4), { id: id2, x: px, y: Math.max(py, 100) }]);
      setTimeout(() => setRip((s) => s.filter((q2) => q2.id !== id2)), 1400);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-seabox", ref, onClick: tap, role: "button", "aria-label": "\u0627\u0644\u0645\u0633 \u0627\u0644\u0628\u062D\u0631 \u0644\u062A\u0628\u062D\u0631 \u0627\u0644\u0645\u0631\u0643\u0628", style: { direction: "ltr" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w8-seabox-sun" }),
        rip.map((q2) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { className: "w8-rip", style: { left: q2.x + "%", top: q2.y } }, q2.id)),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w8-sail", style: { left: x2 + "%" }, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w8-sail-in", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Boat, { flip }) }) }),
        taps === 0 && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "w8-sea-t", children: "\u0627\u0644\u0645\u0633 \u0627\u0644\u0628\u062D\u0631 \u0644\u062A\u0628\u062D\u0631 \u0627\u0644\u0645\u0631\u0643\u0628" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-tip", children: taps === 0 ? "\u0627\u0644\u0645\u0631\u0643\u0628 \u062A\u062A\u062D\u0631\u0643 \u0644\u0623\u064A \u0645\u0643\u0627\u0646 \u062A\u0644\u0645\u0633\u0647" : taps < 5 ? "\u0631\u062D\u0644\u0629 \u0633\u0639\u064A\u062F\u0629" : "\u0645\u0631\u0643\u0628 \u0645\u0627\u0647\u0631\u0629\u060C \u0627\u0644\u0644\u0647 \u064A\u0628\u0627\u0631\u0643" })
    ] });
  }
  function Reveal({ children, delay = 0 }) {
    const ref = (0, import_react31.useRef)(null);
    const [on2, setOn] = (0, import_react31.useState)(false);
    (0, import_react31.useEffect)(() => {
      const el2 = ref.current;
      if (!el2) return;
      if (typeof IntersectionObserver === "undefined") {
        setOn(true);
        return;
      }
      const io2 = new IntersectionObserver((es2) => es2.forEach((e2) => {
        if (e2.isIntersecting) {
          setOn(true);
          io2.disconnect();
        }
      }), { threshold: 0.15 });
      io2.observe(el2);
      return () => io2.disconnect();
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref, className: "w8-reveal" + (on2 ? " is-on" : ""), style: { transitionDelay: delay + "ms" }, children });
  }
  function Countdown() {
    const [i, setI] = (0, import_react31.useState)(0);
    const [now, setNow] = (0, import_react31.useState)(Date.now());
    (0, import_react31.useEffect)(() => {
      const t = setInterval(() => setNow(Date.now()), 1e3);
      return () => clearInterval(t);
    }, []);
    const d = DAYS[i];
    const days = Math.ceil((new Date(d.target).getTime() - now) / 864e5);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-count", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w8-tabs", role: "tablist", children: DAYS.map((x2, k3) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", role: "tab", "aria-selected": k3 === i, className: k3 === i ? "is-on" : "", onClick: () => setI(k3), children: x2.title }, x2.id)) }),
      days <= 0 ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-bigtxt", children: "\u0627\u0644\u064A\u0648\u0645 \u0647\u0648 \u0627\u0644\u0645\u0648\u0639\u062F\u060C \u0627\u0644\u0644\u0647 \u064A\u0628\u0627\u0631\u0643 \u0644\u0647\u0645" }) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "w8-sunnum", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", { children: AR(days) }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: "\u064A\u0648\u0645 \u0645\u062A\u0628\u0642\u064A" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-sub", children: d.date })
    ] });
  }
  function Calendar() {
    const first = new Date(Date.UTC(2026, 11, 1)).getUTCDay();
    const offset = (first + 1) % 7;
    const names = ["\u0633", "\u062D", "\u0646", "\u062B", "\u0631", "\u062E", "\u062C"];
    const cells = [...Array(offset).fill(null), ...Array.from({ length: 31 }, (_2, k3) => k3 + 1)];
    const mark = DAYS.map((x2) => x2.day);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-cal", children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { children: "\u062F\u064A\u0633\u0645\u0628\u0631 2026" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-grid", children: [
        names.map((n) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { className: "w8-dn", children: n }, n)),
        cells.map((c, k3) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: c && mark.includes(c) ? "is-mark" : "", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("em", { children: c ? AR(c) : "" }) }, k3))
      ] })
    ] });
  }
  function App() {
    const [phase, setPhase] = (0, import_react31.useState)(0);
    const [open, setOpen] = (0, import_react31.useState)(false);
    const [closing, setClosing] = (0, import_react31.useState)(false);
    const [muted, setMuted] = (0, import_react31.useState)(false);
    const audioRef = (0, import_react31.useRef)(null);
    const userMuted = (0, import_react31.useRef)(false);
    const rootRef = (0, import_react31.useRef)(null);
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
    const knock = () => {
      if (phase !== 0) return;
      setPhase(1);
      const a = audioRef.current;
      if (a) {
        a.currentTime = 0;
        a.play().catch(() => {
        });
      }
      setTimeout(() => setPhase(2), 650);
      setTimeout(() => setPhase(3), 2300);
      setTimeout(() => setPhase(4), 3500);
    };
    const go2 = () => {
      setClosing(true);
      setTimeout(() => {
        setOpen(true);
        rootRef.current?.scrollTo?.(0, 0);
      }, 800);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-root", dir: "rtl", lang: "ar", ref: rootRef, children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("style", { children: FONT_CSS }),
      songUrl && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("audio", { ref: audioRef, src: songUrl, loop: true, preload: "auto" }),
      !open && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-cover p" + phase + (closing ? " is-closing" : ""), children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-cover-k", children: "\u062F\u0639\u0648\u0629 \u0632\u0641\u0627\u0641" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-arch", style: { direction: "ltr" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Scene, { id: "a" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-door l", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-door r", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("b", {})
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", className: "w8-knock", onClick: knock, "aria-label": "\u0627\u0637\u0631\u0642 \u0627\u0644\u0628\u0627\u0628", disabled: phase !== 0 }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-hint", children: "\u0627\u0644\u0645\u0633 \u0627\u0644\u0628\u0627\u0628 \u0627\u0644\u0623\u0632\u0631\u0642 \u0644\u062A\u0637\u0631\u0642\u0647" }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-names-wrap", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-glass", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-glass-k", children: "\u064A\u062F\u0639\u0648\u0643\u0645" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("h1", { children: [
              GROOM,
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { children: "&" }),
              BRIDE
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { type: "button", className: "w8-open", onClick: go2, tabIndex: phase >= 4 ? 0 : -1, children: "\u0627\u062F\u062E\u0644 \u0627\u0644\u062F\u0639\u0648\u0629" })
        ] })
      ] }),
      open && songUrl && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("button", { className: "w8-audio", onClick: () => {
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
      }, "aria-label": "music", children: muted ? "\u{1F507}" : "\u{1F3B5}" }),
      open && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("main", { className: "w8-page", children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "w8-hero", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Scene, { id: "b" }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-glass big", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-glass-k", children: "\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0648\u0627\u0644\u062D\u0645\u062F \u0644\u0644\u0647" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("h2", { className: "w8-names", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: GROOM }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("i", { children: "&" }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { children: BRIDE })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-dates", children: "\u0661\u0662 \u0648 \u0661\u0664 \u062F\u064A\u0633\u0645\u0628\u0631 \u0662\u0660\u0662\u0666" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "w8-inv", children: [
            "\u064A\u062A\u0634\u0631\u0641 ",
            GROOM,
            " \u0648",
            BRIDE,
            " \u0628\u062F\u0639\u0648\u062A\u0643\u0645 \u0644\u0645\u0634\u0627\u0631\u0643\u062A\u0647\u0645\u0627 \u0641\u0631\u062D\u062A\u0647\u0645\u0627 \u0641\u064A \u064A\u0648\u0645\u064A\u0646 \u0645\u0646 \u0627\u0644\u0641\u0631\u062D\u060C \u0641\u062A\u0641\u0636\u0644\u0648\u0627 \u0628\u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0634\u0627\u0631\u0643\u0648\u0646\u0627 \u0627\u0644\u062F\u0639\u0627\u0621."
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "w8-sec", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { className: "w8-h", children: "\u064A\u0648\u0645\u0627\u0646 \u0645\u0646 \u0627\u0644\u0641\u0631\u062D" }),
            DAYS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "w8-card", children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-n", children: d.n }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h4", { children: d.title }),
              d.place ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-place", children: d.place }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-dt", children: d.date }),
              d.time ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-time", children: d.time }) : null
            ] }, d.id))
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "w8-sec", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { className: "w8-h", children: "\u0623\u0628\u062D\u0631 \u0645\u0639\u0646\u0627" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Sea, {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "w8-sec", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { className: "w8-h", children: "\u0627\u0644\u0639\u062F \u0627\u0644\u062A\u0646\u0627\u0632\u0644\u064A" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Countdown, {})
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("section", { className: "w8-sec", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Calendar, {}) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("footer", { className: "w8-foot", children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "w8-foot-big", children: "\u0628\u062D\u0636\u0648\u0631\u0643\u0645 \u062A\u0643\u062A\u0645\u0644 \u0641\u0631\u062D\u062A\u0646\u0627" }),
            /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "w8-foot-n", children: [
              GROOM,
              " \u0648",
              BRIDE
            ] })
          ] }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Guestbook, { design: "jxzjqoa3w4zo", theme: { card: "#fff8ec", text: "#17325c", accent: "#d6407f", accentText: "#ffffff" } })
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
