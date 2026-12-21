var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/react/cjs/react.production.min.js
var require_react_production_min = __commonJS({
  "node_modules/react/cjs/react.production.min.js"(exports2) {
    "use strict";
    var l = Symbol.for("react.element");
    var n = Symbol.for("react.portal");
    var p = Symbol.for("react.fragment");
    var q = Symbol.for("react.strict_mode");
    var r = Symbol.for("react.profiler");
    var t = Symbol.for("react.provider");
    var u = Symbol.for("react.context");
    var v = Symbol.for("react.forward_ref");
    var w = Symbol.for("react.suspense");
    var x = Symbol.for("react.memo");
    var y = Symbol.for("react.lazy");
    var z = Symbol.iterator;
    function A(a) {
      if (null === a || "object" !== typeof a) return null;
      a = z && a[z] || a["@@iterator"];
      return "function" === typeof a ? a : null;
    }
    var B = { isMounted: function() {
      return false;
    }, enqueueForceUpdate: function() {
    }, enqueueReplaceState: function() {
    }, enqueueSetState: function() {
    } };
    var C2 = Object.assign;
    var D = {};
    function E(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    E.prototype.isReactComponent = {};
    E.prototype.setState = function(a, b) {
      if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, a, b, "setState");
    };
    E.prototype.forceUpdate = function(a) {
      this.updater.enqueueForceUpdate(this, a, "forceUpdate");
    };
    function F() {
    }
    F.prototype = E.prototype;
    function G(a, b, e) {
      this.props = a;
      this.context = b;
      this.refs = D;
      this.updater = e || B;
    }
    var H = G.prototype = new F();
    H.constructor = G;
    C2(H, E.prototype);
    H.isPureReactComponent = true;
    var I = Array.isArray;
    var J = Object.prototype.hasOwnProperty;
    var K = { current: null };
    var L = { key: true, ref: true, __self: true, __source: true };
    function M(a, b, e) {
      var d, c = {}, k = null, h = null;
      if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
      var g = arguments.length - 2;
      if (1 === g) c.children = e;
      else if (1 < g) {
        for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
        c.children = f;
      }
      if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
      return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
    }
    function N(a, b) {
      return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
    }
    function O(a) {
      return "object" === typeof a && null !== a && a.$$typeof === l;
    }
    function escape(a) {
      var b = { "=": "=0", ":": "=2" };
      return "$" + a.replace(/[=:]/g, function(a2) {
        return b[a2];
      });
    }
    var P = /\/+/g;
    function Q(a, b) {
      return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
    }
    function R(a, b, e, d, c) {
      var k = typeof a;
      if ("undefined" === k || "boolean" === k) a = null;
      var h = false;
      if (null === a) h = true;
      else switch (k) {
        case "string":
        case "number":
          h = true;
          break;
        case "object":
          switch (a.$$typeof) {
            case l:
            case n:
              h = true;
          }
      }
      if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
        return a2;
      })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
      h = 0;
      d = "" === d ? "." : d + ":";
      if (I(a)) for (var g = 0; g < a.length; g++) {
        k = a[g];
        var f = d + Q(k, g);
        h += R(k, b, e, f, c);
      }
      else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
      else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
      return h;
    }
    function S(a, b, e) {
      if (null == a) return a;
      var d = [], c = 0;
      R(a, d, "", "", function(a2) {
        return b.call(e, a2, c++);
      });
      return d;
    }
    function T2(a) {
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
    var U = { current: null };
    var V = { transition: null };
    var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
    function X() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    exports2.Children = { map: S, forEach: function(a, b, e) {
      S(a, function() {
        b.apply(this, arguments);
      }, e);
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
      if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
      return a;
    } };
    exports2.Component = E;
    exports2.Fragment = p;
    exports2.Profiler = r;
    exports2.PureComponent = G;
    exports2.StrictMode = q;
    exports2.Suspense = w;
    exports2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
    exports2.act = X;
    exports2.cloneElement = function(a, b, e) {
      if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
      var d = C2({}, a.props), c = a.key, k = a.ref, h = a._owner;
      if (null != b) {
        void 0 !== b.ref && (k = b.ref, h = K.current);
        void 0 !== b.key && (c = "" + b.key);
        if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
        for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
      }
      var f = arguments.length - 2;
      if (1 === f) d.children = e;
      else if (1 < f) {
        g = Array(f);
        for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
        d.children = g;
      }
      return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
    };
    exports2.createContext = function(a) {
      a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
      a.Provider = { $$typeof: t, _context: a };
      return a.Consumer = a;
    };
    exports2.createElement = M;
    exports2.createFactory = function(a) {
      var b = M.bind(null, a);
      b.type = a;
      return b;
    };
    exports2.createRef = function() {
      return { current: null };
    };
    exports2.forwardRef = function(a) {
      return { $$typeof: v, render: a };
    };
    exports2.isValidElement = O;
    exports2.lazy = function(a) {
      return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T2 };
    };
    exports2.memo = function(a, b) {
      return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
    };
    exports2.startTransition = function(a) {
      var b = V.transition;
      V.transition = {};
      try {
        a();
      } finally {
        V.transition = b;
      }
    };
    exports2.unstable_act = X;
    exports2.useCallback = function(a, b) {
      return U.current.useCallback(a, b);
    };
    exports2.useContext = function(a) {
      return U.current.useContext(a);
    };
    exports2.useDebugValue = function() {
    };
    exports2.useDeferredValue = function(a) {
      return U.current.useDeferredValue(a);
    };
    exports2.useEffect = function(a, b) {
      return U.current.useEffect(a, b);
    };
    exports2.useId = function() {
      return U.current.useId();
    };
    exports2.useImperativeHandle = function(a, b, e) {
      return U.current.useImperativeHandle(a, b, e);
    };
    exports2.useInsertionEffect = function(a, b) {
      return U.current.useInsertionEffect(a, b);
    };
    exports2.useLayoutEffect = function(a, b) {
      return U.current.useLayoutEffect(a, b);
    };
    exports2.useMemo = function(a, b) {
      return U.current.useMemo(a, b);
    };
    exports2.useReducer = function(a, b, e) {
      return U.current.useReducer(a, b, e);
    };
    exports2.useRef = function(a) {
      return U.current.useRef(a);
    };
    exports2.useState = function(a) {
      return U.current.useState(a);
    };
    exports2.useSyncExternalStore = function(a, b, e) {
      return U.current.useSyncExternalStore(a, b, e);
    };
    exports2.useTransition = function() {
      return U.current.useTransition();
    };
    exports2.version = "18.3.1";
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports2, module2) {
    "use strict";
    if (true) {
      module2.exports = require_react_production_min();
    } else {
      module2.exports = null;
    }
  }
});

// node_modules/react-dom/cjs/react-dom-server-legacy.node.production.min.js
var require_react_dom_server_legacy_node_production_min = __commonJS({
  "node_modules/react-dom/cjs/react-dom-server-legacy.node.production.min.js"(exports2) {
    "use strict";
    var ea = require_react();
    var fa = require("stream");
    var n = Object.prototype.hasOwnProperty;
    var ha = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
    var ia = {};
    var ja = {};
    function ka(a) {
      if (n.call(ja, a)) return true;
      if (n.call(ia, a)) return false;
      if (ha.test(a)) return ja[a] = true;
      ia[a] = true;
      return false;
    }
    function q(a, b, c, d, f, e, g) {
      this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
      this.attributeName = d;
      this.attributeNamespace = f;
      this.mustUseProperty = c;
      this.propertyName = a;
      this.type = b;
      this.sanitizeURL = e;
      this.removeEmptyString = g;
    }
    var r = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
      r[a] = new q(a, 0, false, a, null, false, false);
    });
    [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
      var b = a[0];
      r[b] = new q(b, 1, false, a[1], null, false, false);
    });
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
      r[a] = new q(a, 2, false, a.toLowerCase(), null, false, false);
    });
    ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
      r[a] = new q(a, 2, false, a, null, false, false);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
      r[a] = new q(a, 3, false, a.toLowerCase(), null, false, false);
    });
    ["checked", "multiple", "muted", "selected"].forEach(function(a) {
      r[a] = new q(a, 3, true, a, null, false, false);
    });
    ["capture", "download"].forEach(function(a) {
      r[a] = new q(a, 4, false, a, null, false, false);
    });
    ["cols", "rows", "size", "span"].forEach(function(a) {
      r[a] = new q(a, 6, false, a, null, false, false);
    });
    ["rowSpan", "start"].forEach(function(a) {
      r[a] = new q(a, 5, false, a.toLowerCase(), null, false, false);
    });
    var la = /[\-:]([a-z])/g;
    function ma(a) {
      return a[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
      var b = a.replace(
        la,
        ma
      );
      r[b] = new q(b, 1, false, a, null, false, false);
    });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
      var b = a.replace(la, ma);
      r[b] = new q(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
    });
    ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
      var b = a.replace(la, ma);
      r[b] = new q(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
    });
    ["tabIndex", "crossOrigin"].forEach(function(a) {
      r[a] = new q(a, 1, false, a.toLowerCase(), null, false, false);
    });
    r.xlinkHref = new q("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
    ["src", "href", "action", "formAction"].forEach(function(a) {
      r[a] = new q(a, 1, false, a.toLowerCase(), null, true, true);
    });
    var t = {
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
    var na = ["Webkit", "ms", "Moz", "O"];
    Object.keys(t).forEach(function(a) {
      na.forEach(function(b) {
        b = b + a.charAt(0).toUpperCase() + a.substring(1);
        t[b] = t[a];
      });
    });
    var oa = /["'&<>]/;
    function u(a) {
      if ("boolean" === typeof a || "number" === typeof a) return "" + a;
      a = "" + a;
      var b = oa.exec(a);
      if (b) {
        var c = "", d, f = 0;
        for (d = b.index; d < a.length; d++) {
          switch (a.charCodeAt(d)) {
            case 34:
              b = "&quot;";
              break;
            case 38:
              b = "&amp;";
              break;
            case 39:
              b = "&#x27;";
              break;
            case 60:
              b = "&lt;";
              break;
            case 62:
              b = "&gt;";
              break;
            default:
              continue;
          }
          f !== d && (c += a.substring(f, d));
          f = d + 1;
          c += b;
        }
        a = f !== d ? c + a.substring(f, d) : c;
      }
      return a;
    }
    var pa = /([A-Z])/g;
    var qa = /^ms-/;
    var ra = Array.isArray;
    function v(a, b) {
      return { insertionMode: a, selectedValue: b };
    }
    function sa(a, b, c) {
      switch (b) {
        case "select":
          return v(1, null != c.value ? c.value : c.defaultValue);
        case "svg":
          return v(2, null);
        case "math":
          return v(3, null);
        case "foreignObject":
          return v(1, null);
        case "table":
          return v(4, null);
        case "thead":
        case "tbody":
        case "tfoot":
          return v(5, null);
        case "colgroup":
          return v(7, null);
        case "tr":
          return v(6, null);
      }
      return 4 <= a.insertionMode || 0 === a.insertionMode ? v(1, null) : a;
    }
    var ta = /* @__PURE__ */ new Map();
    function ua(a, b, c) {
      if ("object" !== typeof c) throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      b = true;
      for (var d in c) if (n.call(c, d)) {
        var f = c[d];
        if (null != f && "boolean" !== typeof f && "" !== f) {
          if (0 === d.indexOf("--")) {
            var e = u(d);
            f = u(("" + f).trim());
          } else {
            e = d;
            var g = ta.get(e);
            void 0 !== g ? e = g : (g = u(e.replace(pa, "-$1").toLowerCase().replace(qa, "-ms-")), ta.set(e, g), e = g);
            f = "number" === typeof f ? 0 === f || n.call(
              t,
              d
            ) ? "" + f : f + "px" : u(("" + f).trim());
          }
          b ? (b = false, a.push(' style="', e, ":", f)) : a.push(";", e, ":", f);
        }
      }
      b || a.push('"');
    }
    function w(a, b, c, d) {
      switch (c) {
        case "style":
          ua(a, b, d);
          return;
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          return;
      }
      if (!(2 < c.length) || "o" !== c[0] && "O" !== c[0] || "n" !== c[1] && "N" !== c[1]) {
        if (b = r.hasOwnProperty(c) ? r[c] : null, null !== b) {
          switch (typeof d) {
            case "function":
            case "symbol":
              return;
            case "boolean":
              if (!b.acceptsBooleans) return;
          }
          c = b.attributeName;
          switch (b.type) {
            case 3:
              d && a.push(" ", c, '=""');
              break;
            case 4:
              true === d ? a.push(" ", c, '=""') : false !== d && a.push(" ", c, '="', u(d), '"');
              break;
            case 5:
              isNaN(d) || a.push(" ", c, '="', u(d), '"');
              break;
            case 6:
              !isNaN(d) && 1 <= d && a.push(" ", c, '="', u(d), '"');
              break;
            default:
              b.sanitizeURL && (d = "" + d), a.push(" ", c, '="', u(d), '"');
          }
        } else if (ka(c)) {
          switch (typeof d) {
            case "function":
            case "symbol":
              return;
            case "boolean":
              if (b = c.toLowerCase().slice(0, 5), "data-" !== b && "aria-" !== b) return;
          }
          a.push(" ", c, '="', u(d), '"');
        }
      }
    }
    function x(a, b, c) {
      if (null != b) {
        if (null != c) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
        if ("object" !== typeof b || !("__html" in b)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
        b = b.__html;
        null !== b && void 0 !== b && a.push("" + b);
      }
    }
    function va(a) {
      var b = "";
      ea.Children.forEach(a, function(a2) {
        null != a2 && (b += a2);
      });
      return b;
    }
    function wa(a, b, c, d) {
      a.push(z(c));
      var f = c = null, e;
      for (e in b) if (n.call(b, e)) {
        var g = b[e];
        if (null != g) switch (e) {
          case "children":
            c = g;
            break;
          case "dangerouslySetInnerHTML":
            f = g;
            break;
          default:
            w(a, d, e, g);
        }
      }
      a.push(">");
      x(a, f, c);
      return "string" === typeof c ? (a.push(u(c)), null) : c;
    }
    var xa = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/;
    var ya = /* @__PURE__ */ new Map();
    function z(a) {
      var b = ya.get(a);
      if (void 0 === b) {
        if (!xa.test(a)) throw Error("Invalid tag: " + a);
        b = "<" + a;
        ya.set(a, b);
      }
      return b;
    }
    function za(a, b, c, d, f) {
      switch (b) {
        case "select":
          a.push(z("select"));
          var e = null, g = null;
          for (l in c) if (n.call(c, l)) {
            var h = c[l];
            if (null != h) switch (l) {
              case "children":
                e = h;
                break;
              case "dangerouslySetInnerHTML":
                g = h;
                break;
              case "defaultValue":
              case "value":
                break;
              default:
                w(a, d, l, h);
            }
          }
          a.push(">");
          x(a, g, e);
          return e;
        case "option":
          g = f.selectedValue;
          a.push(z("option"));
          var k = h = null, m = null;
          var l = null;
          for (e in c) if (n.call(c, e)) {
            var p = c[e];
            if (null != p) switch (e) {
              case "children":
                h = p;
                break;
              case "selected":
                m = p;
                break;
              case "dangerouslySetInnerHTML":
                l = p;
                break;
              case "value":
                k = p;
              default:
                w(a, d, e, p);
            }
          }
          if (null != g) if (c = null !== k ? "" + k : va(h), ra(g)) for (d = 0; d < g.length; d++) {
            if ("" + g[d] === c) {
              a.push(' selected=""');
              break;
            }
          }
          else "" + g === c && a.push(' selected=""');
          else m && a.push(' selected=""');
          a.push(">");
          x(a, l, h);
          return h;
        case "textarea":
          a.push(z("textarea"));
          l = g = e = null;
          for (h in c) if (n.call(c, h) && (k = c[h], null != k)) switch (h) {
            case "children":
              l = k;
              break;
            case "value":
              e = k;
              break;
            case "defaultValue":
              g = k;
              break;
            case "dangerouslySetInnerHTML":
              throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
            default:
              w(a, d, h, k);
          }
          null === e && null !== g && (e = g);
          a.push(">");
          if (null != l) {
            if (null != e) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (ra(l) && 1 < l.length) throw Error("<textarea> can only have at most one child.");
            e = "" + l;
          }
          "string" === typeof e && "\n" === e[0] && a.push("\n");
          null !== e && a.push(u("" + e));
          return null;
        case "input":
          a.push(z("input"));
          k = l = h = e = null;
          for (g in c) if (n.call(c, g) && (m = c[g], null != m)) switch (g) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error("input is a self-closing tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
            case "defaultChecked":
              k = m;
              break;
            case "defaultValue":
              h = m;
              break;
            case "checked":
              l = m;
              break;
            case "value":
              e = m;
              break;
            default:
              w(a, d, g, m);
          }
          null !== l ? w(a, d, "checked", l) : null !== k && w(a, d, "checked", k);
          null !== e ? w(a, d, "value", e) : null !== h && w(a, d, "value", h);
          a.push("/>");
          return null;
        case "menuitem":
          a.push(z("menuitem"));
          for (var B in c) if (n.call(c, B) && (e = c[B], null != e)) switch (B) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error("menuitems cannot have `children` nor `dangerouslySetInnerHTML`.");
            default:
              w(
                a,
                d,
                B,
                e
              );
          }
          a.push(">");
          return null;
        case "title":
          a.push(z("title"));
          e = null;
          for (p in c) if (n.call(c, p) && (g = c[p], null != g)) switch (p) {
            case "children":
              e = g;
              break;
            case "dangerouslySetInnerHTML":
              throw Error("`dangerouslySetInnerHTML` does not make sense on <title>.");
            default:
              w(a, d, p, g);
          }
          a.push(">");
          return e;
        case "listing":
        case "pre":
          a.push(z(b));
          g = e = null;
          for (k in c) if (n.call(c, k) && (h = c[k], null != h)) switch (k) {
            case "children":
              e = h;
              break;
            case "dangerouslySetInnerHTML":
              g = h;
              break;
            default:
              w(a, d, k, h);
          }
          a.push(">");
          if (null != g) {
            if (null != e) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
            if ("object" !== typeof g || !("__html" in g)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
            c = g.__html;
            null !== c && void 0 !== c && ("string" === typeof c && 0 < c.length && "\n" === c[0] ? a.push("\n", c) : a.push("" + c));
          }
          "string" === typeof e && "\n" === e[0] && a.push("\n");
          return e;
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "img":
        case "keygen":
        case "link":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
          a.push(z(b));
          for (var C2 in c) if (n.call(c, C2) && (e = c[C2], null != e)) switch (C2) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(b + " is a self-closing tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
            default:
              w(a, d, C2, e);
          }
          a.push("/>");
          return null;
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return wa(a, c, b, d);
        case "html":
          return 0 === f.insertionMode && a.push("<!DOCTYPE html>"), wa(a, c, b, d);
        default:
          if (-1 === b.indexOf("-") && "string" !== typeof c.is) return wa(a, c, b, d);
          a.push(z(b));
          g = e = null;
          for (m in c) if (n.call(c, m) && (h = c[m], null != h)) switch (m) {
            case "children":
              e = h;
              break;
            case "dangerouslySetInnerHTML":
              g = h;
              break;
            case "style":
              ua(a, d, h);
              break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
              break;
            default:
              ka(m) && "function" !== typeof h && "symbol" !== typeof h && a.push(" ", m, '="', u(h), '"');
          }
          a.push(">");
          x(a, g, e);
          return e;
      }
    }
    function Aa(a, b, c) {
      a.push('<!--$?--><template id="');
      if (null === c) throw Error("An ID must have been assigned before we can complete the boundary.");
      a.push(c);
      return a.push('"></template>');
    }
    function Ba(a, b, c, d) {
      switch (c.insertionMode) {
        case 0:
        case 1:
          return a.push('<div hidden id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        case 2:
          return a.push('<svg aria-hidden="true" style="display:none" id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        case 3:
          return a.push('<math aria-hidden="true" style="display:none" id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        case 4:
          return a.push('<table hidden id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        case 5:
          return a.push('<table hidden><tbody id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        case 6:
          return a.push('<table hidden><tr id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        case 7:
          return a.push('<table hidden><colgroup id="'), a.push(b.segmentPrefix), b = d.toString(16), a.push(b), a.push('">');
        default:
          throw Error("Unknown insertion mode. This is a bug in React.");
      }
    }
    function Ca(a, b) {
      switch (b.insertionMode) {
        case 0:
        case 1:
          return a.push("</div>");
        case 2:
          return a.push("</svg>");
        case 3:
          return a.push("</math>");
        case 4:
          return a.push("</table>");
        case 5:
          return a.push("</tbody></table>");
        case 6:
          return a.push("</tr></table>");
        case 7:
          return a.push("</colgroup></table>");
        default:
          throw Error("Unknown insertion mode. This is a bug in React.");
      }
    }
    var Da = /[<\u2028\u2029]/g;
    function Ea(a) {
      return JSON.stringify(a).replace(Da, function(a2) {
        switch (a2) {
          case "<":
            return "\\u003c";
          case "\u2028":
            return "\\u2028";
          case "\u2029":
            return "\\u2029";
          default:
            throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
        }
      });
    }
    function Fa(a, b) {
      b = void 0 === b ? "" : b;
      return { bootstrapChunks: [], startInlineScript: "<script>", placeholderPrefix: b + "P:", segmentPrefix: b + "S:", boundaryPrefix: b + "B:", idPrefix: b, nextSuspenseID: 0, sentCompleteSegmentFunction: false, sentCompleteBoundaryFunction: false, sentClientRenderFunction: false, generateStaticMarkup: a };
    }
    function Ga() {
      return { insertionMode: 1, selectedValue: null };
    }
    function Ha(a, b, c, d) {
      if (c.generateStaticMarkup) return a.push(u(b)), false;
      "" === b ? a = d : (d && a.push("<!-- -->"), a.push(u(b)), a = true);
      return a;
    }
    var A = Object.assign;
    var Ia = Symbol.for("react.element");
    var Ja = Symbol.for("react.portal");
    var Ka = Symbol.for("react.fragment");
    var La = Symbol.for("react.strict_mode");
    var Ma = Symbol.for("react.profiler");
    var Na = Symbol.for("react.provider");
    var Oa = Symbol.for("react.context");
    var Pa = Symbol.for("react.forward_ref");
    var Qa = Symbol.for("react.suspense");
    var Ra = Symbol.for("react.suspense_list");
    var Sa = Symbol.for("react.memo");
    var Ta = Symbol.for("react.lazy");
    var Ua = Symbol.for("react.scope");
    var Va = Symbol.for("react.debug_trace_mode");
    var Wa = Symbol.for("react.legacy_hidden");
    var Xa = Symbol.for("react.default_value");
    var Ya = Symbol.iterator;
    function Za(a) {
      if (null == a) return null;
      if ("function" === typeof a) return a.displayName || a.name || null;
      if ("string" === typeof a) return a;
      switch (a) {
        case Ka:
          return "Fragment";
        case Ja:
          return "Portal";
        case Ma:
          return "Profiler";
        case La:
          return "StrictMode";
        case Qa:
          return "Suspense";
        case Ra:
          return "SuspenseList";
      }
      if ("object" === typeof a) switch (a.$$typeof) {
        case Oa:
          return (a.displayName || "Context") + ".Consumer";
        case Na:
          return (a._context.displayName || "Context") + ".Provider";
        case Pa:
          var b = a.render;
          a = a.displayName;
          a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          return a;
        case Sa:
          return b = a.displayName || null, null !== b ? b : Za(a.type) || "Memo";
        case Ta:
          b = a._payload;
          a = a._init;
          try {
            return Za(a(b));
          } catch (c) {
          }
      }
      return null;
    }
    var $a = {};
    function ab(a, b) {
      a = a.contextTypes;
      if (!a) return $a;
      var c = {}, d;
      for (d in a) c[d] = b[d];
      return c;
    }
    var D = null;
    function E(a, b) {
      if (a !== b) {
        a.context._currentValue2 = a.parentValue;
        a = a.parent;
        var c = b.parent;
        if (null === a) {
          if (null !== c) throw Error("The stacks must reach the root at the same time. This is a bug in React.");
        } else {
          if (null === c) throw Error("The stacks must reach the root at the same time. This is a bug in React.");
          E(a, c);
        }
        b.context._currentValue2 = b.value;
      }
    }
    function bb(a) {
      a.context._currentValue2 = a.parentValue;
      a = a.parent;
      null !== a && bb(a);
    }
    function cb(a) {
      var b = a.parent;
      null !== b && cb(b);
      a.context._currentValue2 = a.value;
    }
    function db(a, b) {
      a.context._currentValue2 = a.parentValue;
      a = a.parent;
      if (null === a) throw Error("The depth must equal at least at zero before reaching the root. This is a bug in React.");
      a.depth === b.depth ? E(a, b) : db(a, b);
    }
    function eb(a, b) {
      var c = b.parent;
      if (null === c) throw Error("The depth must equal at least at zero before reaching the root. This is a bug in React.");
      a.depth === c.depth ? E(a, c) : eb(a, c);
      b.context._currentValue2 = b.value;
    }
    function F(a) {
      var b = D;
      b !== a && (null === b ? cb(a) : null === a ? bb(b) : b.depth === a.depth ? E(b, a) : b.depth > a.depth ? db(b, a) : eb(b, a), D = a);
    }
    var fb = { isMounted: function() {
      return false;
    }, enqueueSetState: function(a, b) {
      a = a._reactInternals;
      null !== a.queue && a.queue.push(b);
    }, enqueueReplaceState: function(a, b) {
      a = a._reactInternals;
      a.replace = true;
      a.queue = [b];
    }, enqueueForceUpdate: function() {
    } };
    function gb(a, b, c, d) {
      var f = void 0 !== a.state ? a.state : null;
      a.updater = fb;
      a.props = c;
      a.state = f;
      var e = { queue: [], replace: false };
      a._reactInternals = e;
      var g = b.contextType;
      a.context = "object" === typeof g && null !== g ? g._currentValue2 : d;
      g = b.getDerivedStateFromProps;
      "function" === typeof g && (g = g(c, f), f = null === g || void 0 === g ? f : A({}, f, g), a.state = f);
      if ("function" !== typeof b.getDerivedStateFromProps && "function" !== typeof a.getSnapshotBeforeUpdate && ("function" === typeof a.UNSAFE_componentWillMount || "function" === typeof a.componentWillMount)) if (b = a.state, "function" === typeof a.componentWillMount && a.componentWillMount(), "function" === typeof a.UNSAFE_componentWillMount && a.UNSAFE_componentWillMount(), b !== a.state && fb.enqueueReplaceState(a, a.state, null), null !== e.queue && 0 < e.queue.length) if (b = e.queue, g = e.replace, e.queue = null, e.replace = false, g && 1 === b.length) a.state = b[0];
      else {
        e = g ? b[0] : a.state;
        f = true;
        for (g = g ? 1 : 0; g < b.length; g++) {
          var h = b[g];
          h = "function" === typeof h ? h.call(a, e, c, d) : h;
          null != h && (f ? (f = false, e = A({}, e, h)) : A(e, h));
        }
        a.state = e;
      }
      else e.queue = null;
    }
    var hb = { id: 1, overflow: "" };
    function ib(a, b, c) {
      var d = a.id;
      a = a.overflow;
      var f = 32 - G(d) - 1;
      d &= ~(1 << f);
      c += 1;
      var e = 32 - G(b) + f;
      if (30 < e) {
        var g = f - f % 5;
        e = (d & (1 << g) - 1).toString(32);
        d >>= g;
        f -= g;
        return { id: 1 << 32 - G(b) + f | c << f | d, overflow: e + a };
      }
      return { id: 1 << e | c << f | d, overflow: a };
    }
    var G = Math.clz32 ? Math.clz32 : jb;
    var kb = Math.log;
    var lb = Math.LN2;
    function jb(a) {
      a >>>= 0;
      return 0 === a ? 32 : 31 - (kb(a) / lb | 0) | 0;
    }
    function mb(a, b) {
      return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
    }
    var nb = "function" === typeof Object.is ? Object.is : mb;
    var H = null;
    var ob = null;
    var I = null;
    var J = null;
    var K = false;
    var L = false;
    var M = 0;
    var N = null;
    var O = 0;
    function P() {
      if (null === H) throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.");
      return H;
    }
    function rb() {
      if (0 < O) throw Error("Rendered more hooks than during the previous render");
      return { memoizedState: null, queue: null, next: null };
    }
    function sb() {
      null === J ? null === I ? (K = false, I = J = rb()) : (K = true, J = I) : null === J.next ? (K = false, J = J.next = rb()) : (K = true, J = J.next);
      return J;
    }
    function tb() {
      ob = H = null;
      L = false;
      I = null;
      O = 0;
      J = N = null;
    }
    function ub(a, b) {
      return "function" === typeof b ? b(a) : b;
    }
    function vb(a, b, c) {
      H = P();
      J = sb();
      if (K) {
        var d = J.queue;
        b = d.dispatch;
        if (null !== N && (c = N.get(d), void 0 !== c)) {
          N.delete(d);
          d = J.memoizedState;
          do
            d = a(d, c.action), c = c.next;
          while (null !== c);
          J.memoizedState = d;
          return [d, b];
        }
        return [J.memoizedState, b];
      }
      a = a === ub ? "function" === typeof b ? b() : b : void 0 !== c ? c(b) : b;
      J.memoizedState = a;
      a = J.queue = { last: null, dispatch: null };
      a = a.dispatch = wb.bind(null, H, a);
      return [J.memoizedState, a];
    }
    function xb(a, b) {
      H = P();
      J = sb();
      b = void 0 === b ? null : b;
      if (null !== J) {
        var c = J.memoizedState;
        if (null !== c && null !== b) {
          var d = c[1];
          a: if (null === d) d = false;
          else {
            for (var f = 0; f < d.length && f < b.length; f++) if (!nb(b[f], d[f])) {
              d = false;
              break a;
            }
            d = true;
          }
          if (d) return c[0];
        }
      }
      a = a();
      J.memoizedState = [a, b];
      return a;
    }
    function wb(a, b, c) {
      if (25 <= O) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
      if (a === H) if (L = true, a = { action: c, next: null }, null === N && (N = /* @__PURE__ */ new Map()), c = N.get(b), void 0 === c) N.set(b, a);
      else {
        for (b = c; null !== b.next; ) b = b.next;
        b.next = a;
      }
    }
    function yb() {
      throw Error("startTransition cannot be called during server rendering.");
    }
    function Q() {
    }
    var zb = { readContext: function(a) {
      return a._currentValue2;
    }, useContext: function(a) {
      P();
      return a._currentValue2;
    }, useMemo: xb, useReducer: vb, useRef: function(a) {
      H = P();
      J = sb();
      var b = J.memoizedState;
      return null === b ? (a = { current: a }, J.memoizedState = a) : b;
    }, useState: function(a) {
      return vb(ub, a);
    }, useInsertionEffect: Q, useLayoutEffect: function() {
    }, useCallback: function(a, b) {
      return xb(function() {
        return a;
      }, b);
    }, useImperativeHandle: Q, useEffect: Q, useDebugValue: Q, useDeferredValue: function(a) {
      P();
      return a;
    }, useTransition: function() {
      P();
      return [false, yb];
    }, useId: function() {
      var a = ob.treeContext;
      var b = a.overflow;
      a = a.id;
      a = (a & ~(1 << 32 - G(a) - 1)).toString(32) + b;
      var c = R;
      if (null === c) throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component.");
      b = M++;
      a = ":" + c.idPrefix + "R" + a;
      0 < b && (a += "H" + b.toString(32));
      return a + ":";
    }, useMutableSource: function(a, b) {
      P();
      return b(a._source);
    }, useSyncExternalStore: function(a, b, c) {
      if (void 0 === c) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
      return c();
    } };
    var R = null;
    var Ab = ea.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
    function Bb(a) {
      console.error(a);
      return null;
    }
    function S() {
    }
    function Cb(a, b, c, d, f, e, g, h, k) {
      var m = [], l = /* @__PURE__ */ new Set();
      b = { destination: null, responseState: b, progressiveChunkSize: void 0 === d ? 12800 : d, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: l, pingedTasks: m, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: void 0 === f ? Bb : f, onAllReady: void 0 === e ? S : e, onShellReady: void 0 === g ? S : g, onShellError: void 0 === h ? S : h, onFatalError: void 0 === k ? S : k };
      c = T2(b, 0, null, c, false, false);
      c.parentFlushed = true;
      a = Db(b, a, null, c, l, $a, null, hb);
      m.push(a);
      return b;
    }
    function Db(a, b, c, d, f, e, g, h) {
      a.allPendingTasks++;
      null === c ? a.pendingRootTasks++ : c.pendingTasks++;
      var k = { node: b, ping: function() {
        var b2 = a.pingedTasks;
        b2.push(k);
        1 === b2.length && Eb(a);
      }, blockedBoundary: c, blockedSegment: d, abortSet: f, legacyContext: e, context: g, treeContext: h };
      f.add(k);
      return k;
    }
    function T2(a, b, c, d, f, e) {
      return { status: 0, id: -1, index: b, parentFlushed: false, chunks: [], children: [], formatContext: d, boundary: c, lastPushedText: f, textEmbedded: e };
    }
    function U(a, b) {
      a = a.onError(b);
      if (null != a && "string" !== typeof a) throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof a + '" instead');
      return a;
    }
    function V(a, b) {
      var c = a.onShellError;
      c(b);
      c = a.onFatalError;
      c(b);
      null !== a.destination ? (a.status = 2, a.destination.destroy(b)) : (a.status = 1, a.fatalError = b);
    }
    function Fb(a, b, c, d, f) {
      H = {};
      ob = b;
      M = 0;
      for (a = c(d, f); L; ) L = false, M = 0, O += 1, J = null, a = c(d, f);
      tb();
      return a;
    }
    function Gb(a, b, c, d) {
      var f = c.render(), e = d.childContextTypes;
      if (null !== e && void 0 !== e) {
        var g = b.legacyContext;
        if ("function" !== typeof c.getChildContext) d = g;
        else {
          c = c.getChildContext();
          for (var h in c) if (!(h in e)) throw Error((Za(d) || "Unknown") + '.getChildContext(): key "' + h + '" is not defined in childContextTypes.');
          d = A({}, g, c);
        }
        b.legacyContext = d;
        W(a, b, f);
        b.legacyContext = g;
      } else W(a, b, f);
    }
    function Hb(a, b) {
      if (a && a.defaultProps) {
        b = A({}, b);
        a = a.defaultProps;
        for (var c in a) void 0 === b[c] && (b[c] = a[c]);
        return b;
      }
      return b;
    }
    function Ib(a, b, c, d, f) {
      if ("function" === typeof c) if (c.prototype && c.prototype.isReactComponent) {
        f = ab(c, b.legacyContext);
        var e = c.contextType;
        e = new c(d, "object" === typeof e && null !== e ? e._currentValue2 : f);
        gb(e, c, d, f);
        Gb(a, b, e, c);
      } else {
        e = ab(c, b.legacyContext);
        f = Fb(a, b, c, d, e);
        var g = 0 !== M;
        if ("object" === typeof f && null !== f && "function" === typeof f.render && void 0 === f.$$typeof) gb(f, c, d, e), Gb(a, b, f, c);
        else if (g) {
          d = b.treeContext;
          b.treeContext = ib(d, 1, 0);
          try {
            W(a, b, f);
          } finally {
            b.treeContext = d;
          }
        } else W(a, b, f);
      }
      else if ("string" === typeof c) {
        f = b.blockedSegment;
        e = za(f.chunks, c, d, a.responseState, f.formatContext);
        f.lastPushedText = false;
        g = f.formatContext;
        f.formatContext = sa(g, c, d);
        Jb(a, b, e);
        f.formatContext = g;
        switch (c) {
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "img":
          case "input":
          case "keygen":
          case "link":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
            break;
          default:
            f.chunks.push("</", c, ">");
        }
        f.lastPushedText = false;
      } else {
        switch (c) {
          case Wa:
          case Va:
          case La:
          case Ma:
          case Ka:
            W(a, b, d.children);
            return;
          case Ra:
            W(a, b, d.children);
            return;
          case Ua:
            throw Error("ReactDOMServer does not yet support scope components.");
          case Qa:
            a: {
              c = b.blockedBoundary;
              f = b.blockedSegment;
              e = d.fallback;
              d = d.children;
              g = /* @__PURE__ */ new Set();
              var h = { id: null, rootSegmentID: -1, parentFlushed: false, pendingTasks: 0, forceClientRender: false, completedSegments: [], byteSize: 0, fallbackAbortableTasks: g, errorDigest: null }, k = T2(a, f.chunks.length, h, f.formatContext, false, false);
              f.children.push(k);
              f.lastPushedText = false;
              var m = T2(a, 0, null, f.formatContext, false, false);
              m.parentFlushed = true;
              b.blockedBoundary = h;
              b.blockedSegment = m;
              try {
                if (Jb(a, b, d), a.responseState.generateStaticMarkup || m.lastPushedText && m.textEmbedded && m.chunks.push("<!-- -->"), m.status = 1, X(h, m), 0 === h.pendingTasks) break a;
              } catch (l) {
                m.status = 4, h.forceClientRender = true, h.errorDigest = U(a, l);
              } finally {
                b.blockedBoundary = c, b.blockedSegment = f;
              }
              b = Db(a, e, c, k, g, b.legacyContext, b.context, b.treeContext);
              a.pingedTasks.push(b);
            }
            return;
        }
        if ("object" === typeof c && null !== c) switch (c.$$typeof) {
          case Pa:
            d = Fb(a, b, c.render, d, f);
            if (0 !== M) {
              c = b.treeContext;
              b.treeContext = ib(c, 1, 0);
              try {
                W(a, b, d);
              } finally {
                b.treeContext = c;
              }
            } else W(a, b, d);
            return;
          case Sa:
            c = c.type;
            d = Hb(c, d);
            Ib(a, b, c, d, f);
            return;
          case Na:
            f = d.children;
            c = c._context;
            d = d.value;
            e = c._currentValue2;
            c._currentValue2 = d;
            g = D;
            D = d = { parent: g, depth: null === g ? 0 : g.depth + 1, context: c, parentValue: e, value: d };
            b.context = d;
            W(a, b, f);
            a = D;
            if (null === a) throw Error("Tried to pop a Context at the root of the app. This is a bug in React.");
            d = a.parentValue;
            a.context._currentValue2 = d === Xa ? a.context._defaultValue : d;
            a = D = a.parent;
            b.context = a;
            return;
          case Oa:
            d = d.children;
            d = d(c._currentValue2);
            W(a, b, d);
            return;
          case Ta:
            f = c._init;
            c = f(c._payload);
            d = Hb(c, d);
            Ib(a, b, c, d, void 0);
            return;
        }
        throw Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + ((null == c ? c : typeof c) + "."));
      }
    }
    function W(a, b, c) {
      b.node = c;
      if ("object" === typeof c && null !== c) {
        switch (c.$$typeof) {
          case Ia:
            Ib(a, b, c.type, c.props, c.ref);
            return;
          case Ja:
            throw Error("Portals are not currently supported by the server renderer. Render them conditionally so that they only appear on the client render.");
          case Ta:
            var d = c._init;
            c = d(c._payload);
            W(a, b, c);
            return;
        }
        if (ra(c)) {
          Kb(a, b, c);
          return;
        }
        null === c || "object" !== typeof c ? d = null : (d = Ya && c[Ya] || c["@@iterator"], d = "function" === typeof d ? d : null);
        if (d && (d = d.call(c))) {
          c = d.next();
          if (!c.done) {
            var f = [];
            do
              f.push(c.value), c = d.next();
            while (!c.done);
            Kb(a, b, f);
          }
          return;
        }
        a = Object.prototype.toString.call(c);
        throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === a ? "object with keys {" + Object.keys(c).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
      }
      "string" === typeof c ? (d = b.blockedSegment, d.lastPushedText = Ha(b.blockedSegment.chunks, c, a.responseState, d.lastPushedText)) : "number" === typeof c && (d = b.blockedSegment, d.lastPushedText = Ha(
        b.blockedSegment.chunks,
        "" + c,
        a.responseState,
        d.lastPushedText
      ));
    }
    function Kb(a, b, c) {
      for (var d = c.length, f = 0; f < d; f++) {
        var e = b.treeContext;
        b.treeContext = ib(e, d, f);
        try {
          Jb(a, b, c[f]);
        } finally {
          b.treeContext = e;
        }
      }
    }
    function Jb(a, b, c) {
      var d = b.blockedSegment.formatContext, f = b.legacyContext, e = b.context;
      try {
        return W(a, b, c);
      } catch (k) {
        if (tb(), "object" === typeof k && null !== k && "function" === typeof k.then) {
          c = k;
          var g = b.blockedSegment, h = T2(a, g.chunks.length, null, g.formatContext, g.lastPushedText, true);
          g.children.push(h);
          g.lastPushedText = false;
          a = Db(a, b.node, b.blockedBoundary, h, b.abortSet, b.legacyContext, b.context, b.treeContext).ping;
          c.then(a, a);
          b.blockedSegment.formatContext = d;
          b.legacyContext = f;
          b.context = e;
          F(e);
        } else throw b.blockedSegment.formatContext = d, b.legacyContext = f, b.context = e, F(e), k;
      }
    }
    function Lb(a) {
      var b = a.blockedBoundary;
      a = a.blockedSegment;
      a.status = 3;
      Mb(this, b, a);
    }
    function Nb(a, b, c) {
      var d = a.blockedBoundary;
      a.blockedSegment.status = 3;
      null === d ? (b.allPendingTasks--, 2 !== b.status && (b.status = 2, null !== b.destination && b.destination.push(null))) : (d.pendingTasks--, d.forceClientRender || (d.forceClientRender = true, d.errorDigest = b.onError(void 0 === c ? Error("The render was aborted by the server without a reason.") : c), d.parentFlushed && b.clientRenderedBoundaries.push(d)), d.fallbackAbortableTasks.forEach(function(a2) {
        return Nb(a2, b, c);
      }), d.fallbackAbortableTasks.clear(), b.allPendingTasks--, 0 === b.allPendingTasks && (a = b.onAllReady, a()));
    }
    function X(a, b) {
      if (0 === b.chunks.length && 1 === b.children.length && null === b.children[0].boundary) {
        var c = b.children[0];
        c.id = b.id;
        c.parentFlushed = true;
        1 === c.status && X(a, c);
      } else a.completedSegments.push(b);
    }
    function Mb(a, b, c) {
      if (null === b) {
        if (c.parentFlushed) {
          if (null !== a.completedRootSegment) throw Error("There can only be one root segment. This is a bug in React.");
          a.completedRootSegment = c;
        }
        a.pendingRootTasks--;
        0 === a.pendingRootTasks && (a.onShellError = S, b = a.onShellReady, b());
      } else b.pendingTasks--, b.forceClientRender || (0 === b.pendingTasks ? (c.parentFlushed && 1 === c.status && X(b, c), b.parentFlushed && a.completedBoundaries.push(b), b.fallbackAbortableTasks.forEach(Lb, a), b.fallbackAbortableTasks.clear()) : c.parentFlushed && 1 === c.status && (X(b, c), 1 === b.completedSegments.length && b.parentFlushed && a.partialBoundaries.push(b)));
      a.allPendingTasks--;
      0 === a.allPendingTasks && (a = a.onAllReady, a());
    }
    function Eb(a) {
      if (2 !== a.status) {
        var b = D, c = Ab.current;
        Ab.current = zb;
        var d = R;
        R = a.responseState;
        try {
          var f = a.pingedTasks, e;
          for (e = 0; e < f.length; e++) {
            var g = f[e];
            var h = a, k = g.blockedSegment;
            if (0 === k.status) {
              F(g.context);
              try {
                W(h, g, g.node), h.responseState.generateStaticMarkup || k.lastPushedText && k.textEmbedded && k.chunks.push("<!-- -->"), g.abortSet.delete(g), k.status = 1, Mb(h, g.blockedBoundary, k);
              } catch (y) {
                if (tb(), "object" === typeof y && null !== y && "function" === typeof y.then) {
                  var m = g.ping;
                  y.then(m, m);
                } else {
                  g.abortSet.delete(g);
                  k.status = 4;
                  var l = g.blockedBoundary, p = y, B = U(h, p);
                  null === l ? V(h, p) : (l.pendingTasks--, l.forceClientRender || (l.forceClientRender = true, l.errorDigest = B, l.parentFlushed && h.clientRenderedBoundaries.push(l)));
                  h.allPendingTasks--;
                  if (0 === h.allPendingTasks) {
                    var C2 = h.onAllReady;
                    C2();
                  }
                }
              } finally {
              }
            }
          }
          f.splice(0, e);
          null !== a.destination && Ob(a, a.destination);
        } catch (y) {
          U(a, y), V(a, y);
        } finally {
          R = d, Ab.current = c, c === zb && F(b);
        }
      }
    }
    function Y(a, b, c) {
      c.parentFlushed = true;
      switch (c.status) {
        case 0:
          var d = c.id = a.nextSegmentId++;
          c.lastPushedText = false;
          c.textEmbedded = false;
          a = a.responseState;
          b.push('<template id="');
          b.push(a.placeholderPrefix);
          a = d.toString(16);
          b.push(a);
          return b.push('"></template>');
        case 1:
          c.status = 2;
          var f = true;
          d = c.chunks;
          var e = 0;
          c = c.children;
          for (var g = 0; g < c.length; g++) {
            for (f = c[g]; e < f.index; e++) b.push(d[e]);
            f = Z(a, b, f);
          }
          for (; e < d.length - 1; e++) b.push(d[e]);
          e < d.length && (f = b.push(d[e]));
          return f;
        default:
          throw Error("Aborted, errored or already flushed boundaries should not be flushed again. This is a bug in React.");
      }
    }
    function Z(a, b, c) {
      var d = c.boundary;
      if (null === d) return Y(a, b, c);
      d.parentFlushed = true;
      if (d.forceClientRender) return a.responseState.generateStaticMarkup || (d = d.errorDigest, b.push("<!--$!-->"), b.push("<template"), d && (b.push(' data-dgst="'), d = u(d), b.push(d), b.push('"')), b.push("></template>")), Y(a, b, c), a = a.responseState.generateStaticMarkup ? true : b.push("<!--/$-->"), a;
      if (0 < d.pendingTasks) {
        d.rootSegmentID = a.nextSegmentId++;
        0 < d.completedSegments.length && a.partialBoundaries.push(d);
        var f = a.responseState;
        var e = f.nextSuspenseID++;
        f = f.boundaryPrefix + e.toString(16);
        d = d.id = f;
        Aa(b, a.responseState, d);
        Y(a, b, c);
        return b.push("<!--/$-->");
      }
      if (d.byteSize > a.progressiveChunkSize) return d.rootSegmentID = a.nextSegmentId++, a.completedBoundaries.push(d), Aa(b, a.responseState, d.id), Y(a, b, c), b.push("<!--/$-->");
      a.responseState.generateStaticMarkup || b.push("<!--$-->");
      c = d.completedSegments;
      if (1 !== c.length) throw Error("A previously unvisited boundary must have exactly one root segment. This is a bug in React.");
      Z(a, b, c[0]);
      a = a.responseState.generateStaticMarkup ? true : b.push("<!--/$-->");
      return a;
    }
    function Pb(a, b, c) {
      Ba(b, a.responseState, c.formatContext, c.id);
      Z(a, b, c);
      return Ca(b, c.formatContext);
    }
    function Qb(a, b, c) {
      for (var d = c.completedSegments, f = 0; f < d.length; f++) Rb(a, b, c, d[f]);
      d.length = 0;
      a = a.responseState;
      d = c.id;
      c = c.rootSegmentID;
      b.push(a.startInlineScript);
      a.sentCompleteBoundaryFunction ? b.push('$RC("') : (a.sentCompleteBoundaryFunction = true, b.push('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("'));
      if (null === d) throw Error("An ID must have been assigned before we can complete the boundary.");
      c = c.toString(16);
      b.push(d);
      b.push('","');
      b.push(a.segmentPrefix);
      b.push(c);
      return b.push('")</script>');
    }
    function Rb(a, b, c, d) {
      if (2 === d.status) return true;
      var f = d.id;
      if (-1 === f) {
        if (-1 === (d.id = c.rootSegmentID)) throw Error("A root segment ID must have been assigned by now. This is a bug in React.");
        return Pb(a, b, d);
      }
      Pb(a, b, d);
      a = a.responseState;
      b.push(a.startInlineScript);
      a.sentCompleteSegmentFunction ? b.push('$RS("') : (a.sentCompleteSegmentFunction = true, b.push('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("'));
      b.push(a.segmentPrefix);
      f = f.toString(16);
      b.push(f);
      b.push('","');
      b.push(a.placeholderPrefix);
      b.push(f);
      return b.push('")</script>');
    }
    function Ob(a, b) {
      try {
        var c = a.completedRootSegment;
        if (null !== c && 0 === a.pendingRootTasks) {
          Z(a, b, c);
          a.completedRootSegment = null;
          var d = a.responseState.bootstrapChunks;
          for (c = 0; c < d.length - 1; c++) b.push(d[c]);
          c < d.length && b.push(d[c]);
        }
        var f = a.clientRenderedBoundaries, e;
        for (e = 0; e < f.length; e++) {
          var g = f[e];
          d = b;
          var h = a.responseState, k = g.id, m = g.errorDigest, l = g.errorMessage, p = g.errorComponentStack;
          d.push(h.startInlineScript);
          h.sentClientRenderFunction ? d.push('$RX("') : (h.sentClientRenderFunction = true, d.push('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("'));
          if (null === k) throw Error("An ID must have been assigned before we can complete the boundary.");
          d.push(k);
          d.push('"');
          if (m || l || p) {
            d.push(",");
            var B = Ea(m || "");
            d.push(B);
          }
          if (l || p) {
            d.push(",");
            var C2 = Ea(l || "");
            d.push(C2);
          }
          if (p) {
            d.push(",");
            var y = Ea(p);
            d.push(y);
          }
          if (!d.push(")</script>")) {
            a.destination = null;
            e++;
            f.splice(0, e);
            return;
          }
        }
        f.splice(0, e);
        var aa = a.completedBoundaries;
        for (e = 0; e < aa.length; e++) if (!Qb(a, b, aa[e])) {
          a.destination = null;
          e++;
          aa.splice(0, e);
          return;
        }
        aa.splice(0, e);
        var ba = a.partialBoundaries;
        for (e = 0; e < ba.length; e++) {
          var pb = ba[e];
          a: {
            f = a;
            g = b;
            var ca = pb.completedSegments;
            for (h = 0; h < ca.length; h++) if (!Rb(f, g, pb, ca[h])) {
              h++;
              ca.splice(0, h);
              var qb = false;
              break a;
            }
            ca.splice(0, h);
            qb = true;
          }
          if (!qb) {
            a.destination = null;
            e++;
            ba.splice(0, e);
            return;
          }
        }
        ba.splice(0, e);
        var da = a.completedBoundaries;
        for (e = 0; e < da.length; e++) if (!Qb(a, b, da[e])) {
          a.destination = null;
          e++;
          da.splice(0, e);
          return;
        }
        da.splice(0, e);
      } finally {
        0 === a.allPendingTasks && 0 === a.pingedTasks.length && 0 === a.clientRenderedBoundaries.length && 0 === a.completedBoundaries.length && b.push(null);
      }
    }
    function Sb(a, b) {
      if (1 === a.status) a.status = 2, b.destroy(a.fatalError);
      else if (2 !== a.status && null === a.destination) {
        a.destination = b;
        try {
          Ob(a, b);
        } catch (c) {
          U(a, c), V(a, c);
        }
      }
    }
    function Tb(a, b) {
      try {
        var c = a.abortableTasks;
        c.forEach(function(c2) {
          return Nb(c2, a, b);
        });
        c.clear();
        null !== a.destination && Ob(a, a.destination);
      } catch (d) {
        U(a, d), V(a, d);
      }
    }
    function Ub() {
    }
    function Vb(a, b, c, d) {
      var f = false, e = null, g = "", h = false;
      a = Cb(a, Fa(c, b ? b.identifierPrefix : void 0), Ga(), Infinity, Ub, void 0, function() {
        h = true;
      }, void 0, void 0);
      Eb(a);
      Tb(a, d);
      Sb(a, { push: function(a2) {
        null !== a2 && (g += a2);
        return true;
      }, destroy: function(a2) {
        f = true;
        e = a2;
      } });
      if (f) throw e;
      if (!h) throw Error("A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition.");
      return g;
    }
    function Wb(a, b) {
      a.prototype = Object.create(b.prototype);
      a.prototype.constructor = a;
      a.__proto__ = b;
    }
    var Xb = function(a) {
      function b() {
        var b2 = a.call(this, {}) || this;
        b2.request = null;
        b2.startedFlowing = false;
        return b2;
      }
      Wb(b, a);
      var c = b.prototype;
      c._destroy = function(a2, b2) {
        Tb(this.request);
        b2(a2);
      };
      c._read = function() {
        this.startedFlowing && Sb(this.request, this);
      };
      return b;
    }(fa.Readable);
    function Yb() {
    }
    function Zb(a, b) {
      var c = new Xb(), d = Cb(a, Fa(false, b ? b.identifierPrefix : void 0), Ga(), Infinity, Yb, function() {
        c.startedFlowing = true;
        Sb(d, c);
      }, void 0, void 0);
      c.request = d;
      Eb(d);
      return c;
    }
    exports2.renderToNodeStream = function(a, b) {
      return Zb(a, b);
    };
    exports2.renderToStaticMarkup = function(a, b) {
      return Vb(a, b, true, 'The server used "renderToStaticMarkup" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to "renderToPipeableStream" which supports Suspense on the server');
    };
    exports2.renderToStaticNodeStream = function(a, b) {
      return Zb(a, b);
    };
    exports2.renderToString = function(a, b) {
      return Vb(a, b, false, 'The server used "renderToString" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to "renderToPipeableStream" which supports Suspense on the server');
    };
    exports2.version = "18.3.1";
  }
});

// node_modules/react-dom/cjs/react-dom-server.node.production.min.js
var require_react_dom_server_node_production_min = __commonJS({
  "node_modules/react-dom/cjs/react-dom-server.node.production.min.js"(exports2) {
    "use strict";
    var aa = require("util");
    var ba = require_react();
    var k = null;
    var l = 0;
    var q = true;
    function r(a, b) {
      if ("string" === typeof b) {
        if (0 !== b.length) if (2048 < 3 * b.length) 0 < l && (t(a, k.subarray(0, l)), k = new Uint8Array(2048), l = 0), t(a, u.encode(b));
        else {
          var c = k;
          0 < l && (c = k.subarray(l));
          c = u.encodeInto(b, c);
          var d = c.read;
          l += c.written;
          d < b.length && (t(a, k), k = new Uint8Array(2048), l = u.encodeInto(b.slice(d), k).written);
          2048 === l && (t(a, k), k = new Uint8Array(2048), l = 0);
        }
      } else 0 !== b.byteLength && (2048 < b.byteLength ? (0 < l && (t(a, k.subarray(0, l)), k = new Uint8Array(2048), l = 0), t(a, b)) : (c = k.length - l, c < b.byteLength && (0 === c ? t(
        a,
        k
      ) : (k.set(b.subarray(0, c), l), l += c, t(a, k), b = b.subarray(c)), k = new Uint8Array(2048), l = 0), k.set(b, l), l += b.byteLength, 2048 === l && (t(a, k), k = new Uint8Array(2048), l = 0)));
    }
    function t(a, b) {
      a = a.write(b);
      q = q && a;
    }
    function w(a, b) {
      r(a, b);
      return q;
    }
    function ca(a) {
      k && 0 < l && a.write(k.subarray(0, l));
      k = null;
      l = 0;
      q = true;
    }
    var u = new aa.TextEncoder();
    function x(a) {
      return u.encode(a);
    }
    var y = Object.prototype.hasOwnProperty;
    var da = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
    var ea = {};
    var fa = {};
    function ha(a) {
      if (y.call(fa, a)) return true;
      if (y.call(ea, a)) return false;
      if (da.test(a)) return fa[a] = true;
      ea[a] = true;
      return false;
    }
    function z(a, b, c, d, f, e, g) {
      this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
      this.attributeName = d;
      this.attributeNamespace = f;
      this.mustUseProperty = c;
      this.propertyName = a;
      this.type = b;
      this.sanitizeURL = e;
      this.removeEmptyString = g;
    }
    var A = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
      A[a] = new z(a, 0, false, a, null, false, false);
    });
    [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
      var b = a[0];
      A[b] = new z(b, 1, false, a[1], null, false, false);
    });
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
      A[a] = new z(a, 2, false, a.toLowerCase(), null, false, false);
    });
    ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
      A[a] = new z(a, 2, false, a, null, false, false);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
      A[a] = new z(a, 3, false, a.toLowerCase(), null, false, false);
    });
    ["checked", "multiple", "muted", "selected"].forEach(function(a) {
      A[a] = new z(a, 3, true, a, null, false, false);
    });
    ["capture", "download"].forEach(function(a) {
      A[a] = new z(a, 4, false, a, null, false, false);
    });
    ["cols", "rows", "size", "span"].forEach(function(a) {
      A[a] = new z(a, 6, false, a, null, false, false);
    });
    ["rowSpan", "start"].forEach(function(a) {
      A[a] = new z(a, 5, false, a.toLowerCase(), null, false, false);
    });
    var ia = /[\-:]([a-z])/g;
    function ja(a) {
      return a[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
      var b = a.replace(
        ia,
        ja
      );
      A[b] = new z(b, 1, false, a, null, false, false);
    });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
      var b = a.replace(ia, ja);
      A[b] = new z(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
    });
    ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
      var b = a.replace(ia, ja);
      A[b] = new z(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
    });
    ["tabIndex", "crossOrigin"].forEach(function(a) {
      A[a] = new z(a, 1, false, a.toLowerCase(), null, false, false);
    });
    A.xlinkHref = new z("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
    ["src", "href", "action", "formAction"].forEach(function(a) {
      A[a] = new z(a, 1, false, a.toLowerCase(), null, true, true);
    });
    var B = {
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
    var ka = ["Webkit", "ms", "Moz", "O"];
    Object.keys(B).forEach(function(a) {
      ka.forEach(function(b) {
        b = b + a.charAt(0).toUpperCase() + a.substring(1);
        B[b] = B[a];
      });
    });
    var la = /["'&<>]/;
    function F(a) {
      if ("boolean" === typeof a || "number" === typeof a) return "" + a;
      a = "" + a;
      var b = la.exec(a);
      if (b) {
        var c = "", d, f = 0;
        for (d = b.index; d < a.length; d++) {
          switch (a.charCodeAt(d)) {
            case 34:
              b = "&quot;";
              break;
            case 38:
              b = "&amp;";
              break;
            case 39:
              b = "&#x27;";
              break;
            case 60:
              b = "&lt;";
              break;
            case 62:
              b = "&gt;";
              break;
            default:
              continue;
          }
          f !== d && (c += a.substring(f, d));
          f = d + 1;
          c += b;
        }
        a = f !== d ? c + a.substring(f, d) : c;
      }
      return a;
    }
    var ma = /([A-Z])/g;
    var pa = /^ms-/;
    var qa = Array.isArray;
    var ra = x("<script>");
    var sa = x("</script>");
    var ta = x('<script src="');
    var ua = x('<script type="module" src="');
    var va = x('" async=""></script>');
    var wa = /(<\/|<)(s)(cript)/gi;
    function xa(a, b, c, d) {
      return "" + b + ("s" === c ? "\\u0073" : "\\u0053") + d;
    }
    function G(a, b) {
      return { insertionMode: a, selectedValue: b };
    }
    function ya(a, b, c) {
      switch (b) {
        case "select":
          return G(1, null != c.value ? c.value : c.defaultValue);
        case "svg":
          return G(2, null);
        case "math":
          return G(3, null);
        case "foreignObject":
          return G(1, null);
        case "table":
          return G(4, null);
        case "thead":
        case "tbody":
        case "tfoot":
          return G(5, null);
        case "colgroup":
          return G(7, null);
        case "tr":
          return G(6, null);
      }
      return 4 <= a.insertionMode || 0 === a.insertionMode ? G(1, null) : a;
    }
    var za = x("<!-- -->");
    function Aa(a, b, c, d) {
      if ("" === b) return d;
      d && a.push(za);
      a.push(F(b));
      return true;
    }
    var Ba = /* @__PURE__ */ new Map();
    var Ca = x(' style="');
    var Da = x(":");
    var Ea = x(";");
    function Fa(a, b, c) {
      if ("object" !== typeof c) throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
      b = true;
      for (var d in c) if (y.call(c, d)) {
        var f = c[d];
        if (null != f && "boolean" !== typeof f && "" !== f) {
          if (0 === d.indexOf("--")) {
            var e = F(d);
            f = F(("" + f).trim());
          } else {
            e = d;
            var g = Ba.get(e);
            void 0 !== g ? e = g : (g = x(F(e.replace(ma, "-$1").toLowerCase().replace(pa, "-ms-"))), Ba.set(e, g), e = g);
            f = "number" === typeof f ? 0 === f || y.call(
              B,
              d
            ) ? "" + f : f + "px" : F(("" + f).trim());
          }
          b ? (b = false, a.push(Ca, e, Da, f)) : a.push(Ea, e, Da, f);
        }
      }
      b || a.push(H);
    }
    var I = x(" ");
    var J = x('="');
    var H = x('"');
    var Ga = x('=""');
    function K(a, b, c, d) {
      switch (c) {
        case "style":
          Fa(a, b, d);
          return;
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          return;
      }
      if (!(2 < c.length) || "o" !== c[0] && "O" !== c[0] || "n" !== c[1] && "N" !== c[1]) {
        if (b = A.hasOwnProperty(c) ? A[c] : null, null !== b) {
          switch (typeof d) {
            case "function":
            case "symbol":
              return;
            case "boolean":
              if (!b.acceptsBooleans) return;
          }
          c = b.attributeName;
          switch (b.type) {
            case 3:
              d && a.push(I, c, Ga);
              break;
            case 4:
              true === d ? a.push(I, c, Ga) : false !== d && a.push(I, c, J, F(d), H);
              break;
            case 5:
              isNaN(d) || a.push(I, c, J, F(d), H);
              break;
            case 6:
              !isNaN(d) && 1 <= d && a.push(I, c, J, F(d), H);
              break;
            default:
              b.sanitizeURL && (d = "" + d), a.push(I, c, J, F(d), H);
          }
        } else if (ha(c)) {
          switch (typeof d) {
            case "function":
            case "symbol":
              return;
            case "boolean":
              if (b = c.toLowerCase().slice(0, 5), "data-" !== b && "aria-" !== b) return;
          }
          a.push(I, c, J, F(d), H);
        }
      }
    }
    var L = x(">");
    var Ha = x("/>");
    function M(a, b, c) {
      if (null != b) {
        if (null != c) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
        if ("object" !== typeof b || !("__html" in b)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
        b = b.__html;
        null !== b && void 0 !== b && a.push("" + b);
      }
    }
    function Ia(a) {
      var b = "";
      ba.Children.forEach(a, function(a2) {
        null != a2 && (b += a2);
      });
      return b;
    }
    var Ja = x(' selected=""');
    function Ka(a, b, c, d) {
      a.push(N(c));
      var f = c = null, e;
      for (e in b) if (y.call(b, e)) {
        var g = b[e];
        if (null != g) switch (e) {
          case "children":
            c = g;
            break;
          case "dangerouslySetInnerHTML":
            f = g;
            break;
          default:
            K(a, d, e, g);
        }
      }
      a.push(L);
      M(a, f, c);
      return "string" === typeof c ? (a.push(F(c)), null) : c;
    }
    var La = x("\n");
    var Ma = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/;
    var Na = /* @__PURE__ */ new Map();
    function N(a) {
      var b = Na.get(a);
      if (void 0 === b) {
        if (!Ma.test(a)) throw Error("Invalid tag: " + a);
        b = x("<" + a);
        Na.set(a, b);
      }
      return b;
    }
    var Oa = x("<!DOCTYPE html>");
    function Pa(a, b, c, d, f) {
      switch (b) {
        case "select":
          a.push(N("select"));
          var e = null, g = null;
          for (p in c) if (y.call(c, p)) {
            var h = c[p];
            if (null != h) switch (p) {
              case "children":
                e = h;
                break;
              case "dangerouslySetInnerHTML":
                g = h;
                break;
              case "defaultValue":
              case "value":
                break;
              default:
                K(a, d, p, h);
            }
          }
          a.push(L);
          M(a, g, e);
          return e;
        case "option":
          g = f.selectedValue;
          a.push(N("option"));
          var m = h = null, n = null;
          var p = null;
          for (e in c) if (y.call(c, e)) {
            var v = c[e];
            if (null != v) switch (e) {
              case "children":
                h = v;
                break;
              case "selected":
                n = v;
                break;
              case "dangerouslySetInnerHTML":
                p = v;
                break;
              case "value":
                m = v;
              default:
                K(a, d, e, v);
            }
          }
          if (null != g) if (c = null !== m ? "" + m : Ia(h), qa(g)) for (d = 0; d < g.length; d++) {
            if ("" + g[d] === c) {
              a.push(Ja);
              break;
            }
          }
          else "" + g === c && a.push(Ja);
          else n && a.push(Ja);
          a.push(L);
          M(a, p, h);
          return h;
        case "textarea":
          a.push(N("textarea"));
          p = g = e = null;
          for (h in c) if (y.call(c, h) && (m = c[h], null != m)) switch (h) {
            case "children":
              p = m;
              break;
            case "value":
              e = m;
              break;
            case "defaultValue":
              g = m;
              break;
            case "dangerouslySetInnerHTML":
              throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
            default:
              K(a, d, h, m);
          }
          null === e && null !== g && (e = g);
          a.push(L);
          if (null != p) {
            if (null != e) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
            if (qa(p) && 1 < p.length) throw Error("<textarea> can only have at most one child.");
            e = "" + p;
          }
          "string" === typeof e && "\n" === e[0] && a.push(La);
          null !== e && a.push(F("" + e));
          return null;
        case "input":
          a.push(N("input"));
          m = p = h = e = null;
          for (g in c) if (y.call(c, g) && (n = c[g], null != n)) switch (g) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error("input is a self-closing tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
            case "defaultChecked":
              m = n;
              break;
            case "defaultValue":
              h = n;
              break;
            case "checked":
              p = n;
              break;
            case "value":
              e = n;
              break;
            default:
              K(a, d, g, n);
          }
          null !== p ? K(a, d, "checked", p) : null !== m && K(a, d, "checked", m);
          null !== e ? K(a, d, "value", e) : null !== h && K(a, d, "value", h);
          a.push(Ha);
          return null;
        case "menuitem":
          a.push(N("menuitem"));
          for (var C2 in c) if (y.call(c, C2) && (e = c[C2], null != e)) switch (C2) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error("menuitems cannot have `children` nor `dangerouslySetInnerHTML`.");
            default:
              K(a, d, C2, e);
          }
          a.push(L);
          return null;
        case "title":
          a.push(N("title"));
          e = null;
          for (v in c) if (y.call(c, v) && (g = c[v], null != g)) switch (v) {
            case "children":
              e = g;
              break;
            case "dangerouslySetInnerHTML":
              throw Error("`dangerouslySetInnerHTML` does not make sense on <title>.");
            default:
              K(a, d, v, g);
          }
          a.push(L);
          return e;
        case "listing":
        case "pre":
          a.push(N(b));
          g = e = null;
          for (m in c) if (y.call(c, m) && (h = c[m], null != h)) switch (m) {
            case "children":
              e = h;
              break;
            case "dangerouslySetInnerHTML":
              g = h;
              break;
            default:
              K(a, d, m, h);
          }
          a.push(L);
          if (null != g) {
            if (null != e) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
            if ("object" !== typeof g || !("__html" in g)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://reactjs.org/link/dangerously-set-inner-html for more information.");
            c = g.__html;
            null !== c && void 0 !== c && ("string" === typeof c && 0 < c.length && "\n" === c[0] ? a.push(La, c) : a.push("" + c));
          }
          "string" === typeof e && "\n" === e[0] && a.push(La);
          return e;
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "img":
        case "keygen":
        case "link":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
          a.push(N(b));
          for (var D in c) if (y.call(c, D) && (e = c[D], null != e)) switch (D) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(b + " is a self-closing tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
            default:
              K(a, d, D, e);
          }
          a.push(Ha);
          return null;
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return Ka(a, c, b, d);
        case "html":
          return 0 === f.insertionMode && a.push(Oa), Ka(
            a,
            c,
            b,
            d
          );
        default:
          if (-1 === b.indexOf("-") && "string" !== typeof c.is) return Ka(a, c, b, d);
          a.push(N(b));
          g = e = null;
          for (n in c) if (y.call(c, n) && (h = c[n], null != h)) switch (n) {
            case "children":
              e = h;
              break;
            case "dangerouslySetInnerHTML":
              g = h;
              break;
            case "style":
              Fa(a, d, h);
              break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
              break;
            default:
              ha(n) && "function" !== typeof h && "symbol" !== typeof h && a.push(I, n, J, F(h), H);
          }
          a.push(L);
          M(a, g, e);
          return e;
      }
    }
    var Qa = x("</");
    var Ra = x(">");
    var Sa = x('<template id="');
    var Ta = x('"></template>');
    var Ua = x("<!--$-->");
    var Va = x('<!--$?--><template id="');
    var Wa = x('"></template>');
    var Xa = x("<!--$!-->");
    var Ya = x("<!--/$-->");
    var Za = x("<template");
    var $a = x('"');
    var ab = x(' data-dgst="');
    x(' data-msg="');
    x(' data-stck="');
    var bb = x("></template>");
    function cb(a, b, c) {
      r(a, Va);
      if (null === c) throw Error("An ID must have been assigned before we can complete the boundary.");
      r(a, c);
      return w(a, Wa);
    }
    var db = x('<div hidden id="');
    var eb = x('">');
    var fb = x("</div>");
    var gb = x('<svg aria-hidden="true" style="display:none" id="');
    var hb = x('">');
    var ib = x("</svg>");
    var jb = x('<math aria-hidden="true" style="display:none" id="');
    var kb = x('">');
    var lb = x("</math>");
    var mb = x('<table hidden id="');
    var nb = x('">');
    var ob = x("</table>");
    var pb = x('<table hidden><tbody id="');
    var qb = x('">');
    var rb = x("</tbody></table>");
    var sb = x('<table hidden><tr id="');
    var tb = x('">');
    var ub = x("</tr></table>");
    var vb = x('<table hidden><colgroup id="');
    var wb = x('">');
    var xb = x("</colgroup></table>");
    function yb(a, b, c, d) {
      switch (c.insertionMode) {
        case 0:
        case 1:
          return r(a, db), r(a, b.segmentPrefix), r(a, d.toString(16)), w(a, eb);
        case 2:
          return r(a, gb), r(a, b.segmentPrefix), r(a, d.toString(16)), w(a, hb);
        case 3:
          return r(a, jb), r(a, b.segmentPrefix), r(a, d.toString(16)), w(a, kb);
        case 4:
          return r(a, mb), r(a, b.segmentPrefix), r(a, d.toString(16)), w(a, nb);
        case 5:
          return r(a, pb), r(a, b.segmentPrefix), r(a, d.toString(16)), w(a, qb);
        case 6:
          return r(a, sb), r(a, b.segmentPrefix), r(a, d.toString(16)), w(a, tb);
        case 7:
          return r(a, vb), r(
            a,
            b.segmentPrefix
          ), r(a, d.toString(16)), w(a, wb);
        default:
          throw Error("Unknown insertion mode. This is a bug in React.");
      }
    }
    function zb(a, b) {
      switch (b.insertionMode) {
        case 0:
        case 1:
          return w(a, fb);
        case 2:
          return w(a, ib);
        case 3:
          return w(a, lb);
        case 4:
          return w(a, ob);
        case 5:
          return w(a, rb);
        case 6:
          return w(a, ub);
        case 7:
          return w(a, xb);
        default:
          throw Error("Unknown insertion mode. This is a bug in React.");
      }
    }
    var Ab = x('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("');
    var Bb = x('$RS("');
    var Cb = x('","');
    var Db = x('")</script>');
    var Fb = x('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("');
    var Gb = x('$RC("');
    var Hb = x('","');
    var Ib = x('")</script>');
    var Jb = x('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("');
    var Kb = x('$RX("');
    var Lb = x('"');
    var Mb = x(")</script>");
    var Nb = x(",");
    var Ob = /[<\u2028\u2029]/g;
    function Pb(a) {
      return JSON.stringify(a).replace(Ob, function(a2) {
        switch (a2) {
          case "<":
            return "\\u003c";
          case "\u2028":
            return "\\u2028";
          case "\u2029":
            return "\\u2029";
          default:
            throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
        }
      });
    }
    var O = Object.assign;
    var Qb = Symbol.for("react.element");
    var Rb = Symbol.for("react.portal");
    var Sb = Symbol.for("react.fragment");
    var Tb = Symbol.for("react.strict_mode");
    var Ub = Symbol.for("react.profiler");
    var Vb = Symbol.for("react.provider");
    var Wb = Symbol.for("react.context");
    var Xb = Symbol.for("react.forward_ref");
    var Yb = Symbol.for("react.suspense");
    var Zb = Symbol.for("react.suspense_list");
    var $b = Symbol.for("react.memo");
    var ac = Symbol.for("react.lazy");
    var bc = Symbol.for("react.scope");
    var cc = Symbol.for("react.debug_trace_mode");
    var dc = Symbol.for("react.legacy_hidden");
    var ec = Symbol.for("react.default_value");
    var fc = Symbol.iterator;
    function gc(a) {
      if (null == a) return null;
      if ("function" === typeof a) return a.displayName || a.name || null;
      if ("string" === typeof a) return a;
      switch (a) {
        case Sb:
          return "Fragment";
        case Rb:
          return "Portal";
        case Ub:
          return "Profiler";
        case Tb:
          return "StrictMode";
        case Yb:
          return "Suspense";
        case Zb:
          return "SuspenseList";
      }
      if ("object" === typeof a) switch (a.$$typeof) {
        case Wb:
          return (a.displayName || "Context") + ".Consumer";
        case Vb:
          return (a._context.displayName || "Context") + ".Provider";
        case Xb:
          var b = a.render;
          a = a.displayName;
          a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          return a;
        case $b:
          return b = a.displayName || null, null !== b ? b : gc(a.type) || "Memo";
        case ac:
          b = a._payload;
          a = a._init;
          try {
            return gc(a(b));
          } catch (c) {
          }
      }
      return null;
    }
    var hc = {};
    function ic(a, b) {
      a = a.contextTypes;
      if (!a) return hc;
      var c = {}, d;
      for (d in a) c[d] = b[d];
      return c;
    }
    var P = null;
    function Q(a, b) {
      if (a !== b) {
        a.context._currentValue = a.parentValue;
        a = a.parent;
        var c = b.parent;
        if (null === a) {
          if (null !== c) throw Error("The stacks must reach the root at the same time. This is a bug in React.");
        } else {
          if (null === c) throw Error("The stacks must reach the root at the same time. This is a bug in React.");
          Q(a, c);
        }
        b.context._currentValue = b.value;
      }
    }
    function jc(a) {
      a.context._currentValue = a.parentValue;
      a = a.parent;
      null !== a && jc(a);
    }
    function kc(a) {
      var b = a.parent;
      null !== b && kc(b);
      a.context._currentValue = a.value;
    }
    function lc(a, b) {
      a.context._currentValue = a.parentValue;
      a = a.parent;
      if (null === a) throw Error("The depth must equal at least at zero before reaching the root. This is a bug in React.");
      a.depth === b.depth ? Q(a, b) : lc(a, b);
    }
    function mc(a, b) {
      var c = b.parent;
      if (null === c) throw Error("The depth must equal at least at zero before reaching the root. This is a bug in React.");
      a.depth === c.depth ? Q(a, c) : mc(a, c);
      b.context._currentValue = b.value;
    }
    function nc(a) {
      var b = P;
      b !== a && (null === b ? kc(a) : null === a ? jc(b) : b.depth === a.depth ? Q(b, a) : b.depth > a.depth ? lc(b, a) : mc(b, a), P = a);
    }
    var oc = { isMounted: function() {
      return false;
    }, enqueueSetState: function(a, b) {
      a = a._reactInternals;
      null !== a.queue && a.queue.push(b);
    }, enqueueReplaceState: function(a, b) {
      a = a._reactInternals;
      a.replace = true;
      a.queue = [b];
    }, enqueueForceUpdate: function() {
    } };
    function pc(a, b, c, d) {
      var f = void 0 !== a.state ? a.state : null;
      a.updater = oc;
      a.props = c;
      a.state = f;
      var e = { queue: [], replace: false };
      a._reactInternals = e;
      var g = b.contextType;
      a.context = "object" === typeof g && null !== g ? g._currentValue : d;
      g = b.getDerivedStateFromProps;
      "function" === typeof g && (g = g(c, f), f = null === g || void 0 === g ? f : O({}, f, g), a.state = f);
      if ("function" !== typeof b.getDerivedStateFromProps && "function" !== typeof a.getSnapshotBeforeUpdate && ("function" === typeof a.UNSAFE_componentWillMount || "function" === typeof a.componentWillMount)) if (b = a.state, "function" === typeof a.componentWillMount && a.componentWillMount(), "function" === typeof a.UNSAFE_componentWillMount && a.UNSAFE_componentWillMount(), b !== a.state && oc.enqueueReplaceState(a, a.state, null), null !== e.queue && 0 < e.queue.length) if (b = e.queue, g = e.replace, e.queue = null, e.replace = false, g && 1 === b.length) a.state = b[0];
      else {
        e = g ? b[0] : a.state;
        f = true;
        for (g = g ? 1 : 0; g < b.length; g++) {
          var h = b[g];
          h = "function" === typeof h ? h.call(a, e, c, d) : h;
          null != h && (f ? (f = false, e = O({}, e, h)) : O(e, h));
        }
        a.state = e;
      }
      else e.queue = null;
    }
    var qc = { id: 1, overflow: "" };
    function rc(a, b, c) {
      var d = a.id;
      a = a.overflow;
      var f = 32 - sc(d) - 1;
      d &= ~(1 << f);
      c += 1;
      var e = 32 - sc(b) + f;
      if (30 < e) {
        var g = f - f % 5;
        e = (d & (1 << g) - 1).toString(32);
        d >>= g;
        f -= g;
        return { id: 1 << 32 - sc(b) + f | c << f | d, overflow: e + a };
      }
      return { id: 1 << e | c << f | d, overflow: a };
    }
    var sc = Math.clz32 ? Math.clz32 : tc;
    var uc = Math.log;
    var vc = Math.LN2;
    function tc(a) {
      a >>>= 0;
      return 0 === a ? 32 : 31 - (uc(a) / vc | 0) | 0;
    }
    function wc(a, b) {
      return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
    }
    var xc = "function" === typeof Object.is ? Object.is : wc;
    var R = null;
    var yc = null;
    var zc = null;
    var S = null;
    var T2 = false;
    var Ac = false;
    var U = 0;
    var V = null;
    var Bc = 0;
    function W() {
      if (null === R) throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem.");
      return R;
    }
    function Cc() {
      if (0 < Bc) throw Error("Rendered more hooks than during the previous render");
      return { memoizedState: null, queue: null, next: null };
    }
    function Dc() {
      null === S ? null === zc ? (T2 = false, zc = S = Cc()) : (T2 = true, S = zc) : null === S.next ? (T2 = false, S = S.next = Cc()) : (T2 = true, S = S.next);
      return S;
    }
    function Ec() {
      yc = R = null;
      Ac = false;
      zc = null;
      Bc = 0;
      S = V = null;
    }
    function Fc(a, b) {
      return "function" === typeof b ? b(a) : b;
    }
    function Gc(a, b, c) {
      R = W();
      S = Dc();
      if (T2) {
        var d = S.queue;
        b = d.dispatch;
        if (null !== V && (c = V.get(d), void 0 !== c)) {
          V.delete(d);
          d = S.memoizedState;
          do
            d = a(d, c.action), c = c.next;
          while (null !== c);
          S.memoizedState = d;
          return [d, b];
        }
        return [S.memoizedState, b];
      }
      a = a === Fc ? "function" === typeof b ? b() : b : void 0 !== c ? c(b) : b;
      S.memoizedState = a;
      a = S.queue = { last: null, dispatch: null };
      a = a.dispatch = Hc.bind(null, R, a);
      return [S.memoizedState, a];
    }
    function Ic(a, b) {
      R = W();
      S = Dc();
      b = void 0 === b ? null : b;
      if (null !== S) {
        var c = S.memoizedState;
        if (null !== c && null !== b) {
          var d = c[1];
          a: if (null === d) d = false;
          else {
            for (var f = 0; f < d.length && f < b.length; f++) if (!xc(b[f], d[f])) {
              d = false;
              break a;
            }
            d = true;
          }
          if (d) return c[0];
        }
      }
      a = a();
      S.memoizedState = [a, b];
      return a;
    }
    function Hc(a, b, c) {
      if (25 <= Bc) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
      if (a === R) if (Ac = true, a = { action: c, next: null }, null === V && (V = /* @__PURE__ */ new Map()), c = V.get(b), void 0 === c) V.set(b, a);
      else {
        for (b = c; null !== b.next; ) b = b.next;
        b.next = a;
      }
    }
    function Jc() {
      throw Error("startTransition cannot be called during server rendering.");
    }
    function Kc() {
    }
    var Mc = { readContext: function(a) {
      return a._currentValue;
    }, useContext: function(a) {
      W();
      return a._currentValue;
    }, useMemo: Ic, useReducer: Gc, useRef: function(a) {
      R = W();
      S = Dc();
      var b = S.memoizedState;
      return null === b ? (a = { current: a }, S.memoizedState = a) : b;
    }, useState: function(a) {
      return Gc(Fc, a);
    }, useInsertionEffect: Kc, useLayoutEffect: function() {
    }, useCallback: function(a, b) {
      return Ic(function() {
        return a;
      }, b);
    }, useImperativeHandle: Kc, useEffect: Kc, useDebugValue: Kc, useDeferredValue: function(a) {
      W();
      return a;
    }, useTransition: function() {
      W();
      return [false, Jc];
    }, useId: function() {
      var a = yc.treeContext;
      var b = a.overflow;
      a = a.id;
      a = (a & ~(1 << 32 - sc(a) - 1)).toString(32) + b;
      var c = Lc;
      if (null === c) throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component.");
      b = U++;
      a = ":" + c.idPrefix + "R" + a;
      0 < b && (a += "H" + b.toString(32));
      return a + ":";
    }, useMutableSource: function(a, b) {
      W();
      return b(a._source);
    }, useSyncExternalStore: function(a, b, c) {
      if (void 0 === c) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
      return c();
    } };
    var Lc = null;
    var Nc = ba.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
    function Oc(a) {
      console.error(a);
      return null;
    }
    function X() {
    }
    function Pc(a, b) {
      var c = a.pingedTasks;
      c.push(b);
      1 === c.length && setImmediate(function() {
        return Qc(a);
      });
    }
    function Rc(a, b, c, d, f, e, g, h) {
      a.allPendingTasks++;
      null === c ? a.pendingRootTasks++ : c.pendingTasks++;
      var m = { node: b, ping: function() {
        return Pc(a, m);
      }, blockedBoundary: c, blockedSegment: d, abortSet: f, legacyContext: e, context: g, treeContext: h };
      f.add(m);
      return m;
    }
    function Sc(a, b, c, d, f, e) {
      return { status: 0, id: -1, index: b, parentFlushed: false, chunks: [], children: [], formatContext: d, boundary: c, lastPushedText: f, textEmbedded: e };
    }
    function Y(a, b) {
      a = a.onError(b);
      if (null != a && "string" !== typeof a) throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof a + '" instead');
      return a;
    }
    function Tc(a, b) {
      var c = a.onShellError;
      c(b);
      c = a.onFatalError;
      c(b);
      null !== a.destination ? (a.status = 2, a.destination.destroy(b)) : (a.status = 1, a.fatalError = b);
    }
    function Uc(a, b, c, d, f) {
      R = {};
      yc = b;
      U = 0;
      for (a = c(d, f); Ac; ) Ac = false, U = 0, Bc += 1, S = null, a = c(d, f);
      Ec();
      return a;
    }
    function Vc(a, b, c, d) {
      var f = c.render(), e = d.childContextTypes;
      if (null !== e && void 0 !== e) {
        var g = b.legacyContext;
        if ("function" !== typeof c.getChildContext) d = g;
        else {
          c = c.getChildContext();
          for (var h in c) if (!(h in e)) throw Error((gc(d) || "Unknown") + '.getChildContext(): key "' + h + '" is not defined in childContextTypes.');
          d = O({}, g, c);
        }
        b.legacyContext = d;
        Z(a, b, f);
        b.legacyContext = g;
      } else Z(a, b, f);
    }
    function Wc(a, b) {
      if (a && a.defaultProps) {
        b = O({}, b);
        a = a.defaultProps;
        for (var c in a) void 0 === b[c] && (b[c] = a[c]);
        return b;
      }
      return b;
    }
    function Xc(a, b, c, d, f) {
      if ("function" === typeof c) if (c.prototype && c.prototype.isReactComponent) {
        f = ic(c, b.legacyContext);
        var e = c.contextType;
        e = new c(d, "object" === typeof e && null !== e ? e._currentValue : f);
        pc(e, c, d, f);
        Vc(a, b, e, c);
      } else {
        e = ic(c, b.legacyContext);
        f = Uc(a, b, c, d, e);
        var g = 0 !== U;
        if ("object" === typeof f && null !== f && "function" === typeof f.render && void 0 === f.$$typeof) pc(f, c, d, e), Vc(a, b, f, c);
        else if (g) {
          d = b.treeContext;
          b.treeContext = rc(d, 1, 0);
          try {
            Z(a, b, f);
          } finally {
            b.treeContext = d;
          }
        } else Z(a, b, f);
      }
      else if ("string" === typeof c) {
        f = b.blockedSegment;
        e = Pa(f.chunks, c, d, a.responseState, f.formatContext);
        f.lastPushedText = false;
        g = f.formatContext;
        f.formatContext = ya(g, c, d);
        Yc(a, b, e);
        f.formatContext = g;
        switch (c) {
          case "area":
          case "base":
          case "br":
          case "col":
          case "embed":
          case "hr":
          case "img":
          case "input":
          case "keygen":
          case "link":
          case "meta":
          case "param":
          case "source":
          case "track":
          case "wbr":
            break;
          default:
            f.chunks.push(Qa, c, Ra);
        }
        f.lastPushedText = false;
      } else {
        switch (c) {
          case dc:
          case cc:
          case Tb:
          case Ub:
          case Sb:
            Z(a, b, d.children);
            return;
          case Zb:
            Z(
              a,
              b,
              d.children
            );
            return;
          case bc:
            throw Error("ReactDOMServer does not yet support scope components.");
          case Yb:
            a: {
              c = b.blockedBoundary;
              f = b.blockedSegment;
              e = d.fallback;
              d = d.children;
              g = /* @__PURE__ */ new Set();
              var h = { id: null, rootSegmentID: -1, parentFlushed: false, pendingTasks: 0, forceClientRender: false, completedSegments: [], byteSize: 0, fallbackAbortableTasks: g, errorDigest: null }, m = Sc(a, f.chunks.length, h, f.formatContext, false, false);
              f.children.push(m);
              f.lastPushedText = false;
              var n = Sc(a, 0, null, f.formatContext, false, false);
              n.parentFlushed = true;
              b.blockedBoundary = h;
              b.blockedSegment = n;
              try {
                if (Yc(a, b, d), n.lastPushedText && n.textEmbedded && n.chunks.push(za), n.status = 1, Zc(h, n), 0 === h.pendingTasks) break a;
              } catch (p) {
                n.status = 4, h.forceClientRender = true, h.errorDigest = Y(a, p);
              } finally {
                b.blockedBoundary = c, b.blockedSegment = f;
              }
              b = Rc(a, e, c, m, g, b.legacyContext, b.context, b.treeContext);
              a.pingedTasks.push(b);
            }
            return;
        }
        if ("object" === typeof c && null !== c) switch (c.$$typeof) {
          case Xb:
            d = Uc(a, b, c.render, d, f);
            if (0 !== U) {
              c = b.treeContext;
              b.treeContext = rc(c, 1, 0);
              try {
                Z(a, b, d);
              } finally {
                b.treeContext = c;
              }
            } else Z(
              a,
              b,
              d
            );
            return;
          case $b:
            c = c.type;
            d = Wc(c, d);
            Xc(a, b, c, d, f);
            return;
          case Vb:
            f = d.children;
            c = c._context;
            d = d.value;
            e = c._currentValue;
            c._currentValue = d;
            g = P;
            P = d = { parent: g, depth: null === g ? 0 : g.depth + 1, context: c, parentValue: e, value: d };
            b.context = d;
            Z(a, b, f);
            a = P;
            if (null === a) throw Error("Tried to pop a Context at the root of the app. This is a bug in React.");
            d = a.parentValue;
            a.context._currentValue = d === ec ? a.context._defaultValue : d;
            a = P = a.parent;
            b.context = a;
            return;
          case Wb:
            d = d.children;
            d = d(c._currentValue);
            Z(a, b, d);
            return;
          case ac:
            f = c._init;
            c = f(c._payload);
            d = Wc(c, d);
            Xc(a, b, c, d, void 0);
            return;
        }
        throw Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + ((null == c ? c : typeof c) + "."));
      }
    }
    function Z(a, b, c) {
      b.node = c;
      if ("object" === typeof c && null !== c) {
        switch (c.$$typeof) {
          case Qb:
            Xc(a, b, c.type, c.props, c.ref);
            return;
          case Rb:
            throw Error("Portals are not currently supported by the server renderer. Render them conditionally so that they only appear on the client render.");
          case ac:
            var d = c._init;
            c = d(c._payload);
            Z(a, b, c);
            return;
        }
        if (qa(c)) {
          $c(a, b, c);
          return;
        }
        null === c || "object" !== typeof c ? d = null : (d = fc && c[fc] || c["@@iterator"], d = "function" === typeof d ? d : null);
        if (d && (d = d.call(c))) {
          c = d.next();
          if (!c.done) {
            var f = [];
            do
              f.push(c.value), c = d.next();
            while (!c.done);
            $c(a, b, f);
          }
          return;
        }
        a = Object.prototype.toString.call(c);
        throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === a ? "object with keys {" + Object.keys(c).join(", ") + "}" : a) + "). If you meant to render a collection of children, use an array instead.");
      }
      "string" === typeof c ? (d = b.blockedSegment, d.lastPushedText = Aa(b.blockedSegment.chunks, c, a.responseState, d.lastPushedText)) : "number" === typeof c && (d = b.blockedSegment, d.lastPushedText = Aa(
        b.blockedSegment.chunks,
        "" + c,
        a.responseState,
        d.lastPushedText
      ));
    }
    function $c(a, b, c) {
      for (var d = c.length, f = 0; f < d; f++) {
        var e = b.treeContext;
        b.treeContext = rc(e, d, f);
        try {
          Yc(a, b, c[f]);
        } finally {
          b.treeContext = e;
        }
      }
    }
    function Yc(a, b, c) {
      var d = b.blockedSegment.formatContext, f = b.legacyContext, e = b.context;
      try {
        return Z(a, b, c);
      } catch (m) {
        if (Ec(), "object" === typeof m && null !== m && "function" === typeof m.then) {
          c = m;
          var g = b.blockedSegment, h = Sc(a, g.chunks.length, null, g.formatContext, g.lastPushedText, true);
          g.children.push(h);
          g.lastPushedText = false;
          a = Rc(a, b.node, b.blockedBoundary, h, b.abortSet, b.legacyContext, b.context, b.treeContext).ping;
          c.then(a, a);
          b.blockedSegment.formatContext = d;
          b.legacyContext = f;
          b.context = e;
          nc(e);
        } else throw b.blockedSegment.formatContext = d, b.legacyContext = f, b.context = e, nc(e), m;
      }
    }
    function ad(a) {
      var b = a.blockedBoundary;
      a = a.blockedSegment;
      a.status = 3;
      bd(this, b, a);
    }
    function cd(a, b, c) {
      var d = a.blockedBoundary;
      a.blockedSegment.status = 3;
      null === d ? (b.allPendingTasks--, 2 !== b.status && (b.status = 2, null !== b.destination && b.destination.end())) : (d.pendingTasks--, d.forceClientRender || (d.forceClientRender = true, d.errorDigest = b.onError(void 0 === c ? Error("The render was aborted by the server without a reason.") : c), d.parentFlushed && b.clientRenderedBoundaries.push(d)), d.fallbackAbortableTasks.forEach(function(a2) {
        return cd(a2, b, c);
      }), d.fallbackAbortableTasks.clear(), b.allPendingTasks--, 0 === b.allPendingTasks && (a = b.onAllReady, a()));
    }
    function Zc(a, b) {
      if (0 === b.chunks.length && 1 === b.children.length && null === b.children[0].boundary) {
        var c = b.children[0];
        c.id = b.id;
        c.parentFlushed = true;
        1 === c.status && Zc(a, c);
      } else a.completedSegments.push(b);
    }
    function bd(a, b, c) {
      if (null === b) {
        if (c.parentFlushed) {
          if (null !== a.completedRootSegment) throw Error("There can only be one root segment. This is a bug in React.");
          a.completedRootSegment = c;
        }
        a.pendingRootTasks--;
        0 === a.pendingRootTasks && (a.onShellError = X, b = a.onShellReady, b());
      } else b.pendingTasks--, b.forceClientRender || (0 === b.pendingTasks ? (c.parentFlushed && 1 === c.status && Zc(b, c), b.parentFlushed && a.completedBoundaries.push(b), b.fallbackAbortableTasks.forEach(ad, a), b.fallbackAbortableTasks.clear()) : c.parentFlushed && 1 === c.status && (Zc(b, c), 1 === b.completedSegments.length && b.parentFlushed && a.partialBoundaries.push(b)));
      a.allPendingTasks--;
      0 === a.allPendingTasks && (a = a.onAllReady, a());
    }
    function Qc(a) {
      if (2 !== a.status) {
        var b = P, c = Nc.current;
        Nc.current = Mc;
        var d = Lc;
        Lc = a.responseState;
        try {
          var f = a.pingedTasks, e;
          for (e = 0; e < f.length; e++) {
            var g = f[e];
            var h = a, m = g.blockedSegment;
            if (0 === m.status) {
              nc(g.context);
              try {
                Z(h, g, g.node), m.lastPushedText && m.textEmbedded && m.chunks.push(za), g.abortSet.delete(g), m.status = 1, bd(h, g.blockedBoundary, m);
              } catch (E) {
                if (Ec(), "object" === typeof E && null !== E && "function" === typeof E.then) {
                  var n = g.ping;
                  E.then(n, n);
                } else {
                  g.abortSet.delete(g);
                  m.status = 4;
                  var p = g.blockedBoundary, v = E, C2 = Y(h, v);
                  null === p ? Tc(h, v) : (p.pendingTasks--, p.forceClientRender || (p.forceClientRender = true, p.errorDigest = C2, p.parentFlushed && h.clientRenderedBoundaries.push(p)));
                  h.allPendingTasks--;
                  if (0 === h.allPendingTasks) {
                    var D = h.onAllReady;
                    D();
                  }
                }
              } finally {
              }
            }
          }
          f.splice(0, e);
          null !== a.destination && dd(a, a.destination);
        } catch (E) {
          Y(a, E), Tc(a, E);
        } finally {
          Lc = d, Nc.current = c, c === Mc && nc(b);
        }
      }
    }
    function ed(a, b, c) {
      c.parentFlushed = true;
      switch (c.status) {
        case 0:
          var d = c.id = a.nextSegmentId++;
          c.lastPushedText = false;
          c.textEmbedded = false;
          a = a.responseState;
          r(b, Sa);
          r(b, a.placeholderPrefix);
          a = d.toString(16);
          r(b, a);
          return w(b, Ta);
        case 1:
          c.status = 2;
          var f = true;
          d = c.chunks;
          var e = 0;
          c = c.children;
          for (var g = 0; g < c.length; g++) {
            for (f = c[g]; e < f.index; e++) r(b, d[e]);
            f = fd(a, b, f);
          }
          for (; e < d.length - 1; e++) r(b, d[e]);
          e < d.length && (f = w(b, d[e]));
          return f;
        default:
          throw Error("Aborted, errored or already flushed boundaries should not be flushed again. This is a bug in React.");
      }
    }
    function fd(a, b, c) {
      var d = c.boundary;
      if (null === d) return ed(a, b, c);
      d.parentFlushed = true;
      if (d.forceClientRender) d = d.errorDigest, w(b, Xa), r(b, Za), d && (r(b, ab), r(b, F(d)), r(b, $a)), w(b, bb), ed(a, b, c);
      else if (0 < d.pendingTasks) {
        d.rootSegmentID = a.nextSegmentId++;
        0 < d.completedSegments.length && a.partialBoundaries.push(d);
        var f = a.responseState;
        var e = f.nextSuspenseID++;
        f = x(f.boundaryPrefix + e.toString(16));
        d = d.id = f;
        cb(b, a.responseState, d);
        ed(a, b, c);
      } else if (d.byteSize > a.progressiveChunkSize) d.rootSegmentID = a.nextSegmentId++, a.completedBoundaries.push(d), cb(b, a.responseState, d.id), ed(a, b, c);
      else {
        w(b, Ua);
        c = d.completedSegments;
        if (1 !== c.length) throw Error("A previously unvisited boundary must have exactly one root segment. This is a bug in React.");
        fd(a, b, c[0]);
      }
      return w(b, Ya);
    }
    function gd(a, b, c) {
      yb(b, a.responseState, c.formatContext, c.id);
      fd(a, b, c);
      return zb(b, c.formatContext);
    }
    function hd(a, b, c) {
      for (var d = c.completedSegments, f = 0; f < d.length; f++) id(a, b, c, d[f]);
      d.length = 0;
      a = a.responseState;
      d = c.id;
      c = c.rootSegmentID;
      r(b, a.startInlineScript);
      a.sentCompleteBoundaryFunction ? r(b, Gb) : (a.sentCompleteBoundaryFunction = true, r(b, Fb));
      if (null === d) throw Error("An ID must have been assigned before we can complete the boundary.");
      c = c.toString(16);
      r(b, d);
      r(b, Hb);
      r(b, a.segmentPrefix);
      r(b, c);
      return w(b, Ib);
    }
    function id(a, b, c, d) {
      if (2 === d.status) return true;
      var f = d.id;
      if (-1 === f) {
        if (-1 === (d.id = c.rootSegmentID)) throw Error("A root segment ID must have been assigned by now. This is a bug in React.");
        return gd(a, b, d);
      }
      gd(a, b, d);
      a = a.responseState;
      r(b, a.startInlineScript);
      a.sentCompleteSegmentFunction ? r(b, Bb) : (a.sentCompleteSegmentFunction = true, r(b, Ab));
      r(b, a.segmentPrefix);
      f = f.toString(16);
      r(b, f);
      r(b, Cb);
      r(b, a.placeholderPrefix);
      r(b, f);
      return w(b, Db);
    }
    function dd(a, b) {
      k = new Uint8Array(2048);
      l = 0;
      q = true;
      try {
        var c = a.completedRootSegment;
        if (null !== c && 0 === a.pendingRootTasks) {
          fd(a, b, c);
          a.completedRootSegment = null;
          var d = a.responseState.bootstrapChunks;
          for (c = 0; c < d.length - 1; c++) r(b, d[c]);
          c < d.length && w(b, d[c]);
        }
        var f = a.clientRenderedBoundaries, e;
        for (e = 0; e < f.length; e++) {
          var g = f[e];
          d = b;
          var h = a.responseState, m = g.id, n = g.errorDigest, p = g.errorMessage, v = g.errorComponentStack;
          r(d, h.startInlineScript);
          h.sentClientRenderFunction ? r(d, Kb) : (h.sentClientRenderFunction = true, r(d, Jb));
          if (null === m) throw Error("An ID must have been assigned before we can complete the boundary.");
          r(d, m);
          r(d, Lb);
          if (n || p || v) r(d, Nb), r(d, Pb(n || ""));
          if (p || v) r(d, Nb), r(d, Pb(p || ""));
          v && (r(d, Nb), r(d, Pb(v)));
          if (!w(d, Mb)) {
            a.destination = null;
            e++;
            f.splice(0, e);
            return;
          }
        }
        f.splice(0, e);
        var C2 = a.completedBoundaries;
        for (e = 0; e < C2.length; e++) if (!hd(a, b, C2[e])) {
          a.destination = null;
          e++;
          C2.splice(0, e);
          return;
        }
        C2.splice(0, e);
        ca(b);
        k = new Uint8Array(2048);
        l = 0;
        q = true;
        var D = a.partialBoundaries;
        for (e = 0; e < D.length; e++) {
          var E = D[e];
          a: {
            f = a;
            g = b;
            var na = E.completedSegments;
            for (h = 0; h < na.length; h++) if (!id(f, g, E, na[h])) {
              h++;
              na.splice(0, h);
              var Eb = false;
              break a;
            }
            na.splice(0, h);
            Eb = true;
          }
          if (!Eb) {
            a.destination = null;
            e++;
            D.splice(0, e);
            return;
          }
        }
        D.splice(0, e);
        var oa = a.completedBoundaries;
        for (e = 0; e < oa.length; e++) if (!hd(a, b, oa[e])) {
          a.destination = null;
          e++;
          oa.splice(0, e);
          return;
        }
        oa.splice(0, e);
      } finally {
        ca(b), "function" === typeof b.flush && b.flush(), 0 === a.allPendingTasks && 0 === a.pingedTasks.length && 0 === a.clientRenderedBoundaries.length && 0 === a.completedBoundaries.length && b.end();
      }
    }
    function jd(a) {
      setImmediate(function() {
        return Qc(a);
      });
    }
    function kd(a, b) {
      if (1 === a.status) a.status = 2, b.destroy(a.fatalError);
      else if (2 !== a.status && null === a.destination) {
        a.destination = b;
        try {
          dd(a, b);
        } catch (c) {
          Y(a, c), Tc(a, c);
        }
      }
    }
    function ld(a, b) {
      try {
        var c = a.abortableTasks;
        c.forEach(function(c2) {
          return cd(c2, a, b);
        });
        c.clear();
        null !== a.destination && dd(a, a.destination);
      } catch (d) {
        Y(a, d), Tc(a, d);
      }
    }
    function md(a, b) {
      return function() {
        return kd(b, a);
      };
    }
    function nd(a, b) {
      return function() {
        return ld(a, b);
      };
    }
    function od(a, b) {
      var c = b ? b.identifierPrefix : void 0, d = b ? b.nonce : void 0, f = b ? b.bootstrapScriptContent : void 0, e = b ? b.bootstrapScripts : void 0;
      var g = b ? b.bootstrapModules : void 0;
      c = void 0 === c ? "" : c;
      d = void 0 === d ? ra : x('<script nonce="' + F(d) + '">');
      var h = [];
      void 0 !== f && h.push(d, ("" + f).replace(wa, xa), sa);
      if (void 0 !== e) for (f = 0; f < e.length; f++) h.push(ta, F(e[f]), va);
      if (void 0 !== g) for (e = 0; e < g.length; e++) h.push(ua, F(g[e]), va);
      g = {
        bootstrapChunks: h,
        startInlineScript: d,
        placeholderPrefix: x(c + "P:"),
        segmentPrefix: x(c + "S:"),
        boundaryPrefix: c + "B:",
        idPrefix: c,
        nextSuspenseID: 0,
        sentCompleteSegmentFunction: false,
        sentCompleteBoundaryFunction: false,
        sentClientRenderFunction: false
      };
      e = b ? b.namespaceURI : void 0;
      e = G("http://www.w3.org/2000/svg" === e ? 2 : "http://www.w3.org/1998/Math/MathML" === e ? 3 : 0, null);
      f = b ? b.progressiveChunkSize : void 0;
      d = b ? b.onError : void 0;
      h = b ? b.onAllReady : void 0;
      var m = b ? b.onShellReady : void 0, n = b ? b.onShellError : void 0;
      b = [];
      c = /* @__PURE__ */ new Set();
      g = {
        destination: null,
        responseState: g,
        progressiveChunkSize: void 0 === f ? 12800 : f,
        status: 0,
        fatalError: null,
        nextSegmentId: 0,
        allPendingTasks: 0,
        pendingRootTasks: 0,
        completedRootSegment: null,
        abortableTasks: c,
        pingedTasks: b,
        clientRenderedBoundaries: [],
        completedBoundaries: [],
        partialBoundaries: [],
        onError: void 0 === d ? Oc : d,
        onAllReady: void 0 === h ? X : h,
        onShellReady: void 0 === m ? X : m,
        onShellError: void 0 === n ? X : n,
        onFatalError: X
      };
      e = Sc(g, 0, null, e, false, false);
      e.parentFlushed = true;
      a = Rc(g, a, null, e, c, hc, null, qc);
      b.push(a);
      return g;
    }
    exports2.renderToPipeableStream = function(a, b) {
      var c = od(a, b), d = false;
      jd(c);
      return { pipe: function(a2) {
        if (d) throw Error("React currently only supports piping to one writable stream.");
        d = true;
        kd(c, a2);
        a2.on("drain", md(a2, c));
        a2.on("error", nd(c, Error("The destination stream errored while writing data.")));
        a2.on("close", nd(c, Error("The destination stream closed early.")));
        return a2;
      }, abort: function(a2) {
        ld(c, a2);
      } };
    };
    exports2.version = "18.3.1";
  }
});

// node_modules/react-dom/server.node.js
var require_server_node = __commonJS({
  "node_modules/react-dom/server.node.js"(exports2) {
    "use strict";
    var l;
    var s;
    if (true) {
      l = require_react_dom_server_legacy_node_production_min();
      s = require_react_dom_server_node_production_min();
    } else {
      l = null;
      s = null;
    }
    exports2.version = l.version;
    exports2.renderToString = l.renderToString;
    exports2.renderToStaticMarkup = l.renderToStaticMarkup;
    exports2.renderToNodeStream = l.renderToNodeStream;
    exports2.renderToStaticNodeStream = l.renderToStaticNodeStream;
    exports2.renderToPipeableStream = s.renderToPipeableStream;
  }
});

// node_modules/react/cjs/react-jsx-runtime.production.min.js
var require_react_jsx_runtime_production_min = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports2) {
    "use strict";
    var f = require_react();
    var k = Symbol.for("react.element");
    var l = Symbol.for("react.fragment");
    var m = Object.prototype.hasOwnProperty;
    var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
    var p = { key: true, ref: true, __self: true, __source: true };
    function q(c, a, g) {
      var b, d = {}, e = null, h = null;
      void 0 !== g && (e = "" + g);
      void 0 !== a.key && (e = "" + a.key);
      void 0 !== a.ref && (h = a.ref);
      for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
      if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
      return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
    }
    exports2.Fragment = l;
    exports2.jsx = q;
    exports2.jsxs = q;
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports2, module2) {
    "use strict";
    if (true) {
      module2.exports = require_react_jsx_runtime_production_min();
    } else {
      module2.exports = null;
    }
  }
});

// src/export/reportRenderer.jsx
var reportRenderer_exports = {};
__export(reportRenderer_exports, {
  getRenderVariants: () => getRenderVariants,
  renderCertificateHtml: () => renderCertificateHtml
});
module.exports = __toCommonJS(reportRenderer_exports);
var import_react2 = __toESM(require_react(), 1);
var import_server = __toESM(require_server_node(), 1);

// src/components/SancLogo.jsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
function SancLogo({ size = 72, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "img",
    {
      src: "/sanc-logo-print.png",
      alt: "SANC logo",
      width: size,
      height: size,
      className,
      style: {
        objectFit: "contain"
      }
    }
  );
}

// src/export/certificateSettingsShim.js
var DEFAULT_CERTIFICATE_SETTINGS = {
  email: "navreet@sanc.in",
  contactNumber: "+91 99673 28933",
  calibratedByName: "Priyanshu Surti",
  calibratedBySignature: "/surti.png",
  approvedByName: "Nitesh Yadav",
  approvedBySignature: "/yadav.png"
};
var useCertificateSettings = () => ({ settings: DEFAULT_CERTIFICATE_SETTINGS });

// src/utils/ccInstrumentSerial.js
var instrumentPrefix = (source = {}) => {
  const identity = [
    source.instrumentName,
    source.instrument?.name,
    source.instrument?.category,
    source.instrumentModel,
    source.instrument?.model
  ].filter(Boolean).join(" ").toLowerCase();
  if (!/\b(?:differential|diff)\b/.test(identity) || !/\bpressure\b/.test(identity)) return "";
  if (/\b(?:transmitter|transmittor)\b/.test(identity)) return "DPT";
  if (/\b(?:gauge|gages?|gauges?)\b/.test(identity)) return "DPG";
  return "";
};
var invoiceSequence = (source = {}) => {
  const invoiceNumber = String(
    source.invoice?.invoiceNumber || source.invoiceNumber || ""
  ).trim();
  return invoiceNumber.split("/").filter(Boolean).pop()?.replace(/[^a-z0-9-]/gi, "") || "";
};
var displayedCcInstrumentSerial = (source = {}) => {
  const sequenceValue = source.ccSerialNumber ?? source.exportSequence;
  const sequence = Number(sequenceValue);
  if (!Number.isFinite(sequence) || sequence < 1) {
    return sequenceValue ?? source.instrumentSerial ?? source.instrument?.serial ?? "";
  }
  const prefix = instrumentPrefix(source);
  const invoice = invoiceSequence(source);
  const paddedSequence = String(Math.trunc(sequence)).padStart(4, "0");
  if (prefix && invoice) return `${prefix}-${invoice}/${paddedSequence}`;
  return String(Math.trunc(sequence));
};

// src/utils/measurementDisplay.js
var resolutionWithRangeUnit = (resolution, range) => {
  const value = String(resolution ?? "").trim();
  if (!value || !/^[+-]?\d+(?:\.\d+)?$/.test(value)) return value;
  const rangeText = String(range ?? "").trim();
  const numbers = [...rangeText.matchAll(/-?\d+(?:\.\d+)?/g)];
  const lastNumber = numbers.at(-1);
  const unit = lastNumber ? rangeText.slice(lastNumber.index + lastNumber[0].length).trim() : "";
  return unit ? `${value} ${unit}` : value;
};

// src/components/CalibrationCertificate.jsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var parseJsonList = (value) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "string") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
var parseJsonValue = (value) => {
  if (!value || typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};
var formatDate = (value) => {
  if (!value) return "";
  const text = String(value).trim();
  const isoDate = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoDate) return `${isoDate[3]}-${isoDate[2]}-${isoDate[1]}`;
  const dayFirstDate = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dayFirstDate) {
    return [
      dayFirstDate[1].padStart(2, "0"),
      dayFirstDate[2].padStart(2, "0"),
      dayFirstDate[3]
    ].join("-");
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getFullYear()}`;
};
var offsetDate = (value, { years = 0, days = 0 } = {}) => {
  if (!value) return "";
  const text = String(value).trim();
  const isoDate = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const dayFirstDate = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  const date = isoDate ? new Date(Date.UTC(Number(isoDate[1]), Number(isoDate[2]) - 1, Number(isoDate[3]))) : dayFirstDate ? new Date(Date.UTC(Number(dayFirstDate[3]), Number(dayFirstDate[2]) - 1, Number(dayFirstDate[1]))) : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  date.setUTCFullYear(date.getUTCFullYear() + years);
  date.setUTCDate(date.getUTCDate() + days);
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${date.getUTCFullYear()}`;
};
var calibrationDueDate = (dueDate, calibrationDate) => offsetDate(dueDate, { days: -1 }) || offsetDate(calibrationDate, { years: 1, days: -1 });
var standardText = (standard, ...keys) => {
  if (!standard) return "";
  if (typeof standard !== "object") return String(standard);
  for (const key of keys) {
    const value = standard[key];
    if (Array.isArray(value)) {
      if (value.length) return value.join(", ");
      continue;
    }
    if (value && typeof value === "object") continue;
    if (value) return value;
  }
  return "";
};
var extractPoNumber = (source) => {
  const direct = source.poNumber ?? source.po_number;
  if (direct !== void 0 && direct !== null && String(direct).trim()) {
    return String(direct).trim();
  }
  const remark = String(source.customRemark ?? source.custom_remark ?? "");
  const match = remark.match(/\bPO:\s*([^.\n]+)/i);
  return match ? match[1].trim() : "";
};
var REFERENCE_STANDARD_IDENTITIES = [
  {
    name: "Multifunctional Calibrator",
    model: "ASC-400",
    serial: "68281901172",
    reportSuffix: "/ET/01",
    legacyKeys: ["CAL-25050083/ET/01"]
  },
  {
    name: "Digital Manometer",
    model: "477AV-00",
    serial: "005TTW",
    reportSuffix: "/PR/03",
    legacyKeys: ["CAL-25100187/PR/03"]
  },
  {
    name: "Digital Manometer",
    model: "477B-1",
    serial: "014L56",
    reportSuffix: "/PR/02",
    legacyKeys: ["CAL-25100187/PR/02"]
  },
  {
    name: "Digital Manometer",
    model: "477AV-2",
    serial: "005PWD",
    reportSuffix: "/PR/01",
    legacyKeys: ["CAL-25100187/PR/01"]
  }
];
var normalizeStandardKey = (value) => String(value || "").trim().toUpperCase();
var STANDARD_IDENTITIES_BY_KEY = new Map(
  REFERENCE_STANDARD_IDENTITIES.flatMap(
    (identity) => [identity.model, identity.serial, ...identity.legacyKeys].map((key) => [normalizeStandardKey(key), identity])
  )
);
var referenceStandardIdentity = (standard = {}) => {
  const values = [
    standard.model,
    standard.cert,
    standard.certificateNo,
    standard.reportNo,
    standard.serial,
    standard.serialNo,
    standard.id
  ].map(normalizeStandardKey).filter(Boolean);
  const exact = values.map((value) => STANDARD_IDENTITIES_BY_KEY.get(value)).find(Boolean);
  if (exact) return exact;
  return REFERENCE_STANDARD_IDENTITIES.find(
    (identity) => values.some((value) => value.endsWith(identity.reportSuffix))
  );
};
var identitySnapshot = (identity) => ({
  name: identity.name,
  model: identity.model,
  serial: identity.serial,
  cert: "",
  reportNo: "",
  certExpiry: "",
  validUpto: ""
});
var rangeStandardIdentityForSource = (source = {}) => {
  const start = numberValue(source.instrument?.rangeStart) ?? parseRangeStart(source.instrumentRange);
  const end = numberValue(source.instrument?.rangeEnd) ?? parseRangeEnd(source.instrumentRange);
  const unit = String(source.instrument?.rangeUnit || parseRangeUnit(source.instrumentRange) || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
  const model = start === 0 && end === 4 && unit === "inwc" ? "477AV-00" : start === 0 && end === 40 && unit === "inwc" ? "477AV-2" : start === -20 && end === 20 && unit === "inwc" ? "477B-1" : "";
  return REFERENCE_STANDARD_IDENTITIES.find((identity) => identity.model === model);
};
var defaultStandardForSource = (source) => {
  const rangeIdentity = rangeStandardIdentityForSource(source);
  if (rangeIdentity) return identitySnapshot(rangeIdentity);
  const raw = [
    source.instrumentName,
    source.instrumentModel,
    source.instrumentMake,
    source.instrument?.name,
    source.instrument?.model,
    source.instrument?.category
  ].join(" ").toLowerCase();
  if (raw.includes("transmitter") || raw.includes("humidity")) {
    return identitySnapshot(REFERENCE_STANDARD_IDENTITIES[0]);
  }
  if (raw.includes("gauge") || raw.includes("pressure") || raw.includes("switch")) {
    return identitySnapshot(REFERENCE_STANDARD_IDENTITIES[1]);
  }
  return identitySnapshot(REFERENCE_STANDARD_IDENTITIES[0]);
};
var filterStandardsForSource = (standards, source) => {
  const list = Array.isArray(standards) ? standards : [];
  const cleaned = list.map((standard) => {
    const cert = standardText(standard, "cert", "certificateNo", "reportNo");
    const serial = standardText(standard, "serial", "serialNo", "id");
    const meta = referenceStandardIdentity(standard);
    return {
      ...standard,
      name: standardText(standard, "name", "instrument") || meta?.name || "",
      serial: serial || meta?.serial || "",
      cert,
      reportNo: standardText(standard, "reportNo", "certificateNo", "cert"),
      validUpto: formatDate(standardText(standard, "certExpiry")) || standardText(standard, "valid", "validUpto") || ""
    };
  }).filter((standard) => standard.name || standard.serial || standard.cert || standard.validUpto);
  return cleaned.length ? cleaned : [defaultStandardForSource(source)];
};
var numberValue = (value) => {
  if (value === void 0 || value === null || value === "") return null;
  const numeric = Number(String(value).replace(/\(-\)/g, "-").replace(/,/g, "").trim().match(/-?\d+(?:\.\d+)?/)?.[0]);
  return Number.isFinite(numeric) ? numeric : null;
};
var firstPresent = (...values) => values.find((value) => value !== void 0 && value !== null && value !== "");
var REQUIRED_READING_ROWS = 5;
var READING_DECIMAL_PLACES = 2;
var formatNumber = (value, digits = READING_DECIMAL_PLACES) => {
  const numeric = numberValue(value);
  if (numeric === null) return value ?? "";
  return numeric.toFixed(digits).replace(/\.?0+$/, "");
};
var roundedDisplayNumber = (value, digits = READING_DECIMAL_PLACES) => {
  const numeric = numberValue(formatNumber(value, digits));
  return numeric === null ? numberValue(value) : numeric;
};
var parseRangeEnd = (range) => {
  if (!range) return null;
  const matches = String(range).replace(/(\d)\s*-\s*(\d)/g, "$1 $2").match(/-?\d+(?:\.\d+)?/g);
  if (!matches?.length) return null;
  return Math.max(...matches.map(Number));
};
var parseRangeStart = (range) => {
  if (!range) return null;
  const matches = String(range).replace(/(\d)\s*-\s*(\d)/g, "$1 $2").match(/-?\d+(?:\.\d+)?/g);
  if (!matches?.length) return null;
  return Number(matches[0]);
};
var normalizeUnitLabel = (value) => {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const compact = raw.replace(/\s+/g, "").toLowerCase();
  if (["degc", "degreec", "degreesc", "c", "celsius", "\xB0c"].includes(compact)) return "\xB0C";
  if (["degf", "degreef", "degreesf", "f", "fahrenheit", "\xB0f"].includes(compact)) return "\xB0F";
  if (["rh", "%rh", "percentrh"].includes(compact)) return "%RH";
  if (["pa", "pascal", "pascals"].includes(compact)) return "Pa";
  if (["kpa"].includes(compact)) return "kPa";
  if (["mpa"].includes(compact)) return "MPa";
  if (["psi"].includes(compact)) return "psi";
  if (["bar"].includes(compact)) return "bar";
  if (["mbar"].includes(compact)) return "mbar";
  if (compact === "nwc") return "NWC";
  if (["inwc", "inw.c", "inwg"].includes(compact)) return "inWC";
  return raw;
};
var parseRangeUnit = (range) => {
  const unit = String(range || "").replace(/-?\d+(?:\.\d+)?/g, " ").replace(/\b(to|from|range)\b/gi, " ").replace(/[()±:+,;]/g, " ").replace(/[-–—]/g, " ").replace(/\s+/g, " ").trim();
  return normalizeUnitLabel(unit);
};
var displayRangeFallback = (type) => type === "transmitter" ? 750 : type === "humidityTemperature" || type === "humidityHumidity" ? 100 : type === "switch" ? 20 : 60;
var isConvertedReadingType = (type) => type === "transmitter" || type === "humidityTemperature" || type === "humidityHumidity";
var SIMULATED_READING_FACTORS = [
  { up: 0.35, down: 0.18 },
  { up: -0.28, down: -0.14 },
  { up: 0.22, down: 0.08 },
  { up: -0.34, down: -0.2 },
  { up: 0.3, down: 0.12 },
  { up: -0.18, down: 0.1 },
  { up: 0.16, down: -0.06 }
];
var clampNumber = (value, min, max) => Math.min(Math.max(value, min), max);
var numbersClose = (left, right, tolerance = 1e-4) => left !== null && right !== null && Number.isFinite(left) && Number.isFinite(right) && Math.abs(left - right) <= tolerance;
var simulatedReadingStep = (source, payload, span, converted) => {
  const rawAccuracy = numberValue(
    firstPresent(
      payload?.readingAccuracy,
      payload?.accuracy,
      source.readingAccuracy,
      source.instrumentAccuracy,
      source.instrument?.readingAccuracy,
      source.instrument?.accuracy
    )
  );
  const resolution = numberValue(
    firstPresent(
      payload?.resolution,
      source.resolution,
      source.instrumentResolution,
      source.instrument?.resolution
    )
  );
  if (converted) {
    const accuracyAsMilliamp = rawAccuracy !== null && span ? Math.abs(rawAccuracy / span) * 16 : null;
    const resolutionAsMilliamp = resolution !== null && span ? Math.abs(resolution / span) * 16 : null;
    const candidate2 = accuracyAsMilliamp ?? resolutionAsMilliamp ?? 0.05;
    return clampNumber(candidate2, 0.05, 0.12);
  }
  const candidate = rawAccuracy ?? resolution ?? (span ? Math.abs(span) * 1e-3 : 0.1);
  const maxStep = span ? Math.max(Math.abs(span) * 0.01, candidate) : candidate;
  return clampNumber(Math.abs(candidate), 0.01, maxStep);
};
var simulatedReadingOffsets = (source, payload, rowIndex, span, converted) => {
  const step = simulatedReadingStep(source, payload, span, converted);
  const factors = SIMULATED_READING_FACTORS[rowIndex % SIMULATED_READING_FACTORS.length];
  return {
    up: step * factors.up,
    down: step * factors.down
  };
};
var defaultPointCount = (type) => {
  return REQUIRED_READING_ROWS;
};
var buildWorkbookPoints = (type, start, end) => {
  if (type === "transmitter" && start === 0 && end === 750) {
    return [0, 175, 375, 550, 750];
  }
  const count = defaultPointCount(type);
  const divisor = count - 1;
  const step = divisor > 0 ? (end - start) / divisor : 0;
  return Array.from({ length: count }, (_, index) => start + step * index);
};
var normalizeFourRows = (rows) => {
  const normalized = rows.slice();
  while (normalized.length < REQUIRED_READING_ROWS) {
    const last = normalized[normalized.length - 1] ?? {};
    const previous = normalized[normalized.length - 2] ?? {};
    const lastSet = numberValue(firstPresent(last.set, last.master, last.calibrationPoint));
    const previousSet = numberValue(firstPresent(previous.set, previous.master, previous.calibrationPoint));
    const step = lastSet !== null && previousSet !== null && lastSet !== previousSet ? lastSet - previousSet : 1;
    const nextSet = lastSet !== null ? formatNumber(lastSet + step) : "";
    normalized.push({
      ...last,
      set: nextSet,
      master: nextSet,
      up: "",
      down: "",
      mean: "",
      error: ""
    });
  }
  return normalized;
};
var buildDisplayRows = (rows, type, payload, source) => {
  const start = numberValue(payload?.rangeStart) ?? parseRangeStart(source.instrumentRange) ?? numberValue(rows[0]?.set) ?? 0;
  const payloadEnd = numberValue(payload?.highestRange);
  const sourceEnd = parseRangeEnd(source.instrumentRange);
  const end = (sourceEnd && sourceEnd > start ? sourceEnd : null) ?? (payloadEnd && payloadEnd > start ? payloadEnd : null) ?? displayRangeFallback(type);
  const resolvedEnd = end > start ? end : displayRangeFallback(type);
  const hasRealReadings = rows.some(
    (row) => numberValue(row.up ?? row.standardUp ?? row.switchingUp) !== null || numberValue(row.down ?? row.standardDown ?? row.switchingDown) !== null
  );
  const rowHighestRange = Math.max(
    0,
    ...rows.map((row) => numberValue(row.master ?? row.set ?? row.calibrationPoint)).filter((value) => value !== null)
  );
  const staleSampleRows = sourceEnd && sourceEnd > start && rowHighestRange > 0 && Math.abs(rowHighestRange - sourceEnd) > 1e-4;
  if (rows.length > 1 && hasRealReadings && !staleSampleRows) {
    return normalizeFourRows(rows);
  }
  const baseRow = rows[0] ?? {};
  const points = buildWorkbookPoints(type, start, resolvedEnd);
  return normalizeFourRows(points.map((point, index) => ({
    ...baseRow,
    set: formatNumber(point),
    master: formatNumber(point),
    up: index === 0 ? firstPresent(baseRow.up, "") : "",
    down: index === 0 ? firstPresent(baseRow.down, "") : "",
    mean: "",
    error: ""
  })));
};
var readingTypeLabel = {
  gauge: "Gauge",
  transmitter: "Transmitter",
  switch: "Switch",
  humidityTemperature: "Humidity Transmitter - Temperature",
  humidityHumidity: "Humidity Transmitter - Humidity"
};
var displayUnitForSection = (section, source = {}) => normalizeUnitLabel(
  firstPresent(
    section.unit,
    source.instrument?.rangeUnit,
    parseRangeUnit(source.instrumentRange)
  )
);
var correspondingValueLabel = (type, unit) => {
  const normalized = normalizeUnitLabel(unit);
  if (type === "humidityTemperature" || normalized === "\xB0C" || normalized === "\xB0F") {
    return "Corresponding Temperature";
  }
  if (type === "humidityHumidity" || normalized === "%RH") return "Corresponding Humidity";
  if (type === "transmitter" || type === "switch" || type === "gauge") return "Corresponding Pressure";
  if (/(pa|psi|bar|wc|wg)$/i.test(normalized)) return "Corresponding Pressure";
  return "Corresponding Reading";
};
var inferReadingType = (source, payload) => {
  const raw = [
    payload?.tableType,
    payload?.type,
    payload?.category,
    source.instrumentCategory,
    source.instrument?.category,
    source.instrumentName
  ].filter(Boolean).join(" ").toLowerCase();
  if (raw.includes("humidity") && raw.includes("temperature")) return "humidityTemperature";
  if (raw.includes("humidity")) return "humidityHumidity";
  if (raw.includes("switch")) return "switch";
  if (raw.includes("transmitter")) return "transmitter";
  if (raw.includes("gauge")) return "gauge";
  return "generic";
};
var calculateRows = (rows, type, payload, source) => {
  const payloadHighestRange = numberValue(payload?.highestRange);
  const sourceHighestRange = parseRangeEnd(source.instrumentRange);
  const payloadRangeStart = numberValue(payload?.rangeStart);
  const sourceRangeStart = parseRangeStart(source.instrumentRange);
  const rangeStart = payloadRangeStart ?? sourceRangeStart ?? 0;
  const rowHighestRange = Math.max(
    0,
    ...rows.map((row) => numberValue(row.master ?? row.set ?? row.calibrationPoint)).filter((value) => value !== null)
  );
  const highestRange = (payloadHighestRange && payloadHighestRange > 0 ? payloadHighestRange : null) ?? (sourceHighestRange && sourceHighestRange > 0 ? sourceHighestRange : null) ?? (rowHighestRange && rowHighestRange > 0 ? rowHighestRange : null) ?? displayRangeFallback(type);
  const rangeSpan = highestRange !== null && highestRange !== rangeStart ? highestRange - rangeStart : highestRange || displayRangeFallback(type);
  return rows.map((row, index) => {
    const set = firstPresent(row.set, row.master, row.calibrationPoint, row.point, "");
    const setNumber = numberValue(set);
    const expectedMANumber = rangeSpan && setNumber !== null ? 4 + 16 / rangeSpan * (setNumber - rangeStart) : setNumber === 0 && (type === "transmitter" || type === "humidityTemperature" || type === "humidityHumidity") ? 4 : null;
    const expectedSimpleNumber = setNumber;
    const convertedReading = isConvertedReadingType(type);
    const digits = READING_DECIMAL_PLACES;
    const fallbackReading = convertedReading ? expectedMANumber : expectedSimpleNumber;
    const simulatedOffsets = simulatedReadingOffsets(source, payload, index, rangeSpan, convertedReading);
    const fallbackUp = fallbackReading !== null && fallbackReading !== void 0 ? fallbackReading + simulatedOffsets.up : fallbackReading;
    const fallbackDown = fallbackReading !== null && fallbackReading !== void 0 ? fallbackReading + simulatedOffsets.down : fallbackReading;
    const explicitUp = firstPresent(row.up, row.standardUp, row.switchingUp);
    const explicitDown = firstPresent(row.down, row.standardDown, row.switchingDown);
    const explicitUpNumber = numberValue(explicitUp);
    const explicitDownNumber = numberValue(explicitDown);
    const explicitErrorNumber = numberValue(row.error);
    const storedFlatDefault = fallbackReading !== null && fallbackReading !== void 0 && numbersClose(explicitUpNumber, fallbackReading) && numbersClose(explicitDownNumber, fallbackReading) && (explicitErrorNumber === null || numbersClose(explicitErrorNumber, 0));
    const up = storedFlatDefault ? fallbackUp : firstPresent(explicitUp, fallbackUp, "");
    const down = storedFlatDefault ? fallbackDown : firstPresent(explicitDown, fallbackDown, "");
    const displayDownNumber = roundedDisplayNumber(down, digits);
    const roundedUpNumber = roundedDisplayNumber(up, digits);
    const displayUpNumber = index === rows.length - 1 && displayDownNumber !== null ? displayDownNumber : roundedUpNumber;
    const meanNumber = displayUpNumber !== null && displayDownNumber !== null ? (displayUpNumber + displayDownNumber) / 2 : numberValue(row.mean);
    const correspondingMANumber = numberValue(row.correspondingMA) ?? expectedMANumber;
    const calculatedCorrespondingValueNumber = convertedReading && rangeSpan && meanNumber !== null ? (meanNumber - 4) * (rangeSpan / 16) + rangeStart : convertedReading && setNumber === 0 && meanNumber === 4 ? 0 : type === "gauge" || type === "switch" || type === "generic" ? meanNumber : null;
    const correspondingValueNumber = calculatedCorrespondingValueNumber ?? numberValue(row.correspondingValue ?? row.correspondingPressure ?? row.uucReading);
    const simpleMean = meanNumber ?? numberValue(row.uucReading);
    const simpleError = setNumber !== null && simpleMean !== null ? setNumber - simpleMean : numberValue(row.error);
    const convertedError = setNumber !== null && correspondingValueNumber !== null ? setNumber - correspondingValueNumber : numberValue(row.error);
    return {
      ...row,
      set: formatNumber(set),
      unit: row.unit ?? payload?.unit ?? "",
      up: formatNumber(displayUpNumber ?? up, digits),
      down: formatNumber(displayDownNumber ?? down, digits),
      mean: meanNumber !== null ? formatNumber(meanNumber, digits) : formatNumber(row.mean, digits),
      error: type === "transmitter" || type === "humidityTemperature" || type === "humidityHumidity" ? convertedError !== null ? formatNumber(convertedError, digits) : "" : simpleError !== null ? formatNumber(simpleError, digits) : "",
      correspondingMA: correspondingMANumber !== null ? formatNumber(correspondingMANumber, digits) : "",
      correspondingValue: correspondingValueNumber !== null ? formatNumber(correspondingValueNumber, digits) : "",
      correspondingPressure: type === "gauge" || type === "switch" || type === "generic" ? setNumber !== null ? formatNumber(setNumber) : "" : correspondingValueNumber !== null ? formatNumber(correspondingValueNumber, digits) : "",
      uucReading: row.uucReading ?? (type === "gauge" || type === "switch" || type === "generic" ? setNumber !== null ? formatNumber(setNumber) : "" : correspondingValueNumber !== null ? formatNumber(correspondingValueNumber, digits) : "")
    };
  });
};
var normalizeReadingSections = (source) => {
  const payload = parseJsonValue(source.readings);
  if (payload?.sections && Array.isArray(payload.sections)) {
    return payload.sections.map((section) => {
      const type2 = inferReadingType(source, section);
      return {
        type: type2,
        title: section.title ?? readingTypeLabel[type2] ?? "Calibration Readings",
        unit: normalizeUnitLabel(section.unit ?? payload.unit ?? source.instrument?.rangeUnit ?? parseRangeUnit(source.instrumentRange)),
        rows: calculateRows(
          buildDisplayRows(section.rows ?? [], type2, section, source),
          type2,
          section,
          source
        )
      };
    });
  }
  const rows = Array.isArray(payload) ? payload : payload?.rows ?? [];
  const type = inferReadingType(source, payload);
  const displayRows = buildDisplayRows(rows, type, payload ?? {}, source);
  return [
    {
      type,
      title: payload?.title ?? readingTypeLabel[type] ?? "Calibration Readings",
      unit: normalizeUnitLabel(payload?.unit ?? source.instrument?.rangeUnit ?? parseRangeUnit(source.instrumentRange)),
      rows: calculateRows(displayRows, type, payload ?? {}, source)
    }
  ];
};
var ReadingTable = ({ section, source }) => {
  const rows = section.rows ?? [];
  const unit = displayUnitForSection(section, source);
  const correspondingLabel = correspondingValueLabel(section.type, unit);
  if (section.type === "transmitter") {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "cc-tbl cc-readings", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("thead", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { rowSpan: 2, children: "S.No." }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Master Reading",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit || "Pa" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Corresponding mA",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "mA" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { colSpan: 2, className: "cc-group-head", children: [
            "Standard Reading",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "mA" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Mean Value",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "mA" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            correspondingLabel,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit || "Pa" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Error",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit || "Pa" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Up" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Down" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.set }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.correspondingMA }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.up }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.down }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.mean }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.correspondingValue }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.error })
      ] }, i)) })
    ] });
  }
  if (section.type === "humidityTemperature" || section.type === "humidityHumidity") {
    const valueLabel = section.type === "humidityTemperature" ? "Corresponding Temperature" : "Corresponding Humidity";
    const valueUnit = normalizeUnitLabel(
      section.type === "humidityTemperature" ? "\xB0C" : "%RH"
    );
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "cc-tbl cc-readings", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("thead", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { rowSpan: 2, children: "S.No." }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Master Reading",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: valueUnit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { colSpan: 2, className: "cc-group-head", children: [
            "Standard Reading",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "mA" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Mean Value",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: "mA" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            valueLabel,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: valueUnit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Error",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: valueUnit })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Up" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Down" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.set }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.up }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.down }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.mean }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.correspondingValue }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.error })
      ] }, i)) })
    ] });
  }
  if (section.type === "switch") {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "cc-tbl cc-readings", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("thead", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { rowSpan: 2, children: "S.No." }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Master Reading",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { colSpan: 2, className: "cc-group-head", children: [
            "Switching Point",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Mean Value",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            correspondingLabel,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
            "Error",
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Up" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Down" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: i + 1 }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.set }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.up }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.down }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.mean }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.correspondingPressure }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.error })
      ] }, i)) })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "cc-tbl cc-readings", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("thead", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { rowSpan: 2, children: "S.No." }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
          "Calibration Points",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { colSpan: 2, className: "cc-group-head", children: [
          "Standard Reading",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
          "Mean Value",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
          correspondingLabel,
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("th", { rowSpan: 2, children: [
          "Error",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: unit })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Up" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Down" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: rows.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.set }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.up }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.down }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.mean }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.correspondingPressure }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-num", children: r.error })
    ] }, i)) })
  ] });
};
var C = (props) => {
  const { settings: contextSettings } = useCertificateSettings();
  const certificateSettings = props.certificateSettings ?? contextSettings;
  const source = props.data ?? props;
  const resolvedStandards = parseJsonList(source.refStandards);
  const legacyStandards = parseJsonList(source.standards);
  const standardsList = filterStandardsForSource(
    resolvedStandards.length ? resolvedStandards : legacyStandards,
    source
  );
  const readingSections = normalizeReadingSections(source);
  const normalized = {
    ...source,
    standards: standardsList,
    readingSections
  };
  const {
    certificate_no = source.certificateNo ?? "",
    ulr_no = source.ulrNo ?? "",
    calibration_date = formatDate(source.calibrationDate),
    date_of_issue = formatDate(source.issueDate),
    due_date = calibrationDueDate(source.dueDate, source.calibrationDate),
    status = source.status ?? "Calibrated & Passed",
    customer_name = source.customer?.name ?? "",
    customer_address = source.customer?.address ?? "",
    customer_contact = source.customer?.phone ?? "",
    customer_gstin = source.customer?.gstin ?? "",
    calibration_location = source.location ?? "Lab",
    calibration_address = source.calibrationAddress ?? "",
    procedure_ref = source.procedureRef ?? "",
    srf_no = source.srfNo ?? "",
    instrument_name = source.instrumentName ?? "",
    instrument_make = source.instrumentMake ?? "",
    instrument_model = source.instrumentModel ?? "",
    // Archive rendering supplies the CC sequence; the display helper combines
    // it with the instrument type and invoice without changing stored data.
    instrument_serial = displayedCcInstrumentSerial(source),
    instrument_range = source.instrumentRange ?? "",
    instrument_resolution = resolutionWithRangeUnit(source.instrumentResolution, source.instrumentRange),
    instrument_accuracy = source.instrumentAccuracy ?? "",
    instrument_tag = source.instrumentTag ?? "N/A",
    condition_on_receipt = source.conditionOnReceipt ?? "Good",
    standards = standardsList,
    env_temperature = source.envTemperature ?? "25\xB15",
    env_humidity = source.envHumidity ?? "40-70",
    env_pressure = source.envPressure ?? "",
    readingSections: sections = readingSections,
    custom_remark = source.customRemark ?? "",
    calibrated_by_name = certificateSettings.calibratedByName,
    calibrated_by_designation = "",
    approved_by_name = certificateSettings.approvedByName,
    approved_by_designation = ""
  } = normalized;
  const totalReadingRows = sections.reduce(
    (sum, section) => sum + (section.rows?.length || 0),
    0
  );
  const po_number = extractPoNumber(source);
  const useDenseLayout = sections.length > 1 || totalReadingRows > 7;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "article",
    {
      className: `cc-page ${useDenseLayout ? "cc-page-dense" : ""}`,
      role: "document",
      "aria-label": "Calibration Certificate",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "cc-letterhead", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-logo", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SancLogo, { size: 96 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-brand", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-co-name", children: "Shrirang Automation and Controls Pvt. Ltd." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-co-sub", children: "An ISO 9001:2015 Certified Company" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-head-rule" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-title-block", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h1", { className: "cc-title", children: "Calibration Certificate" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-title-ornament", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("i", { className: "cc-diamond" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {})
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Certificate Information" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-grid", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Certificate Number" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: certificate_no })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Date of Calibration" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: calibration_date })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Date of Issue" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: date_of_issue })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Calibration Due Date" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: due_date })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Customer & Calibration Details" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-customer-card", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-block", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "cc-block-h3", children: "Customer Details" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-name", children: customer_name }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-addr", children: customer_address }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-meta", children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "Contact:" }),
                  " ",
                  customer_contact
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "PO Number:" }),
                  " ",
                  po_number || "N/A"
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "GSTIN:" }),
                  " ",
                  customer_gstin
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-block", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "cc-block-h3", children: "Calibrated at" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-name", children: calibration_location }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-addr", children: calibration_address }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "cc-block-h3", style: { marginTop: 8 }, children: "Condition on Receipt" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-name", children: condition_on_receipt })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Details of Test Instrument" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-grid cc-cols-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Instrument / Description" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_name })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Make" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_make })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Model" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_model })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Serial Number" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_serial })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Range" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_range })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Resolution / Least Count" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_resolution })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Accuracy Class" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_accuracy })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Identification / Tag No." }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: instrument_tag })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Location" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-value", children: "N/A" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Details of Standard Used" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("table", { className: "cc-tbl cc-tbl-compact", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { className: "cc-center", children: "#" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Standard / Master Equipment" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Serial / ID No." }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Traceability / Cert. No." }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("th", { children: "Valid Upto" })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("tbody", { children: standards.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("tr", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-center", children: i + 1 }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { children: standardText(s, "name", "instrument") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { children: standardText(s, "serial", "serialNo", "id") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { children: standardText(s, "cert", "certificateNo", "reportNo") }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("td", { className: "cc-center", children: formatDate(standardText(s, "certExpiry")) || standardText(s, "valid", "validUpto") })
            ] }, i)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-note-italic", children: "All reference standards are traceable to National / International Standards through an accredited laboratory." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Environmental Conditions" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-grid cc-cols-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Ambient Temperature" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "cc-value", children: [
                env_temperature,
                " \xB0C"
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-info-cell", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "cc-label", children: "Relative Humidity" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "cc-value", children: [
                env_humidity,
                " % RH"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Calibration Readings & Results" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-reading-stack", children: sections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-reading-block", children: [
            sections.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-reading-title", children: section.title }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ReadingTable, { section, source })
          ] }, `${section.type}-${index}`)) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-section", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-section-title", children: "Remarks" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("ol", { className: "cc-remarks", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: "This Report Refers only to the particular Item Calibrated at Lab/Site." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: "This Certificate shall not be reproduced, except in full unless written permission for the same is obtained from SANC." }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("li", { children: "Unit under testing is in accuracy" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "cc-sign-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-sign-cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-role", children: "Calibrated By" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "img",
              {
                className: "cc-sign-img",
                src: certificateSettings.calibratedBySignature,
                alt: `${calibrated_by_name} signature`
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-sign-name", children: calibrated_by_name }),
            calibrated_by_designation ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-sign-desig", children: calibrated_by_designation }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-stamp-cell", "aria-label": "SANC stamp", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "img",
            {
              className: "cc-stamp-img",
              src: "/sanc-stamp-print.png",
              alt: "SANC stamp"
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-sign-cell", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-role", children: "Approved By" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "img",
              {
                className: "cc-sign-img",
                src: certificateSettings.approvedBySignature,
                alt: `${approved_by_name} signature`
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-sign-name", children: approved_by_name }),
            approved_by_designation ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "cc-sign-desig", children: approved_by_designation }) : null
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-footer-wrap", role: "contentinfo", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "svg",
            {
              className: "cc-footer-svg",
              viewBox: "0 0 794 115",
              preserveAspectRatio: "none",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("rect", { x: "0", y: "32", width: "794", height: "83", fill: "#0d7cbc" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "polygon",
                  {
                    points: "0,32 446,32 495,0 794,0 794,115 0,115",
                    fill: "#0d84cb",
                    opacity: "0.62"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "polygon",
                  {
                    points: "0,32 438,32 498,115 0,115",
                    fill: "#0b6aa5",
                    opacity: "0.48"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                  "polygon",
                  {
                    points: "530,0 794,0 794,115 618,115",
                    fill: "#1ea7e8",
                    opacity: "0.95"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-footer-content", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-f-left", children: [
              "Plot No. 733, Road No. 85,",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
              "GIDC\u2013Sachin, Dist. Surat \u2013 394 230,",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
              "Gujarat, India."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-f-right", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "Contact :" }),
              " ",
              certificateSettings.contactNumber,
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "Website :" }),
              " www.sanc.in",
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("br", {}),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "E-mail :" }),
              " ",
              certificateSettings.email
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "cc-footer-band", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "\xA9 Shrirang Automation and Controls Pvt. Ltd. \u2014 Confidential Calibration Record" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "cc-page-num", children: [
              "Doc\xA0\xB7\xA0",
              certificate_no
            ] })
          ] })
        ] })
      ]
    }
  );
};
var CalibrationCertificate_default = C;

// src/components/TestConformanceCertificate.jsx
var import_react = __toESM(require_react(), 1);
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var parseJsonList2 = (value) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "string") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
var formatDate2 = (value) => {
  if (!value) return "";
  const text = String(value).trim();
  const isoDate = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoDate) return `${isoDate[3]}-${isoDate[2]}-${isoDate[1]}`;
  const dayFirstDate = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (dayFirstDate) {
    return [
      dayFirstDate[1].padStart(2, "0"),
      dayFirstDate[2].padStart(2, "0"),
      dayFirstDate[3]
    ].join("-");
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return text;
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};
var asList = (value) => Array.isArray(value) ? value : [];
var firstText = (...values) => values.find((value) => String(value ?? "").trim()) ?? "";
var DEFAULT_NOTE = "This is to certify that the material has been checked for Visual, Dimensional and Performance tests and found within accuracy.";
var printableNote = (...values) => {
  const value = firstText(...values);
  return /^pending\s*:/i.test(String(value).trim()) ? DEFAULT_NOTE : value;
};
var metadataLine = (line) => /^(reference standards?|old data source|legacy import id)\s*:/i.test(line);
var normalizeKey = (value) => String(value ?? "").replace(/\s+/g, " ").replace(/\s+:/g, "").trim().toUpperCase();
var normalizeValue = (value) => String(value ?? "").replace(/\s+/g, " ").trim();
var descriptionSpecs = (description) => {
  const rows = [];
  const lines = String(description ?? "").split(/\r?\n/).map((line) => line.trim());
  for (const line of lines) {
    if (!line) continue;
    if (metadataLine(line)) break;
    const match = line.match(/^([^:]+?)\s*:\s*(.*)$/);
    if (match) {
      rows.push({
        key: normalizeKey(match[1]),
        value: normalizeValue(match[2])
      });
    } else if (rows.length) {
      rows[rows.length - 1].value = normalizeValue(`${rows[rows.length - 1].value} ${line}`);
    }
  }
  return rows.filter((row) => row.key && row.value);
};
var mergeSpecs = (...groups) => {
  const seen = /* @__PURE__ */ new Set();
  const rows = [];
  groups.flat().forEach((row) => {
    const key = normalizeKey(row?.key);
    const value = normalizeValue(row?.value);
    if (!key || !value || seen.has(key)) return;
    seen.add(key);
    rows.push({ key, value });
  });
  return rows;
};
var itemDescription = (item) => firstText(
  item.instrumentDescription,
  item.deviceDescription,
  item.productDescription,
  /\r?\n|:/.test(String(item.description ?? "")) ? item.description : ""
);
var normalizeItems = (items) => asList(items).map((item, index) => {
  const specs = mergeSpecs(asList(item.specs), descriptionSpecs(itemDescription(item)));
  return {
    sr: item.sr ?? index + 1,
    name: item.name ?? item.title ?? "Instrument",
    qty: item.qty ?? item.quantity ?? 1,
    specs
  };
});
var chunkItems = (items, size = 1) => {
  const pages = [];
  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size));
  }
  return pages.length ? pages : [[]];
};
var fallbackItems = (source) => {
  const name = source.instrumentName ?? source.instrument?.name ?? "";
  const make = source.instrumentMake ?? source.instrument?.make ?? "";
  const model = source.instrumentModel ?? source.instrument?.model ?? "";
  const serial = source.instrumentSerial ?? source.instrument?.serial ?? "";
  const category = source.instrument?.category ?? "";
  const range = source.instrumentRange ?? "";
  const accuracy = source.instrumentAccuracy ?? "";
  const description = source.instrumentDescription ?? source.instrument?.description ?? "";
  if (!name && !make && !model && !serial && !range) return [];
  return [
    {
      sr: 1,
      name: name || "Instrument",
      qty: 1,
      specs: mergeSpecs(
        [
          { key: "MAKE", value: make || "N/A" },
          { key: "MODEL", value: model || "N/A" },
          { key: "CATEGORY", value: category || "N/A" },
          { key: "SERIAL NO", value: serial || "N/A" },
          { key: "RANGE", value: range || "N/A" },
          { key: "ACCURACY", value: accuracy || "N/A" }
        ],
        descriptionSpecs(description)
      )
    }
  ];
};
var T = (props) => {
  const { settings: contextSettings } = useCertificateSettings();
  const certificateSettings = props.certificateSettings ?? contextSettings;
  const source = props.data ?? props;
  const parsedItems = normalizeItems(parseJsonList2(source.items));
  const items = parsedItems.length ? parsedItems : fallbackItems(source);
  const pages = chunkItems(items, 1);
  const customer_name = firstText(source.customer_name, source.customer?.name);
  const tc_number = firstText(source.tcNumber, source.tc_number, source.certificateNo);
  const po_number = firstText(source.poNumber, source.po_number, `PO-${tc_number || "DRAFT"}`);
  const tc_date = firstText(
    formatDate2(source.tc_date),
    formatDate2(source.tcDate),
    formatDate2(source.issueDate)
  );
  const note = printableNote(
    source.notes,
    source.note,
    DEFAULT_NOTE
  );
  const legal = firstText(
    source.legalDisclaimer,
    source.legal,
    "We confirm the specifications and performance for a period of 12 months from the date of commissioning or 18 months from the date of dispatch, whichever is earlier, for manufacturing defects only. We reserve the right of repair or to replace the defective material in parts or in full depending upon the nature of the defect & observation. Furthermore, all warranties cease to apply if the instruction manual is not followed."
  );
  return pages.map((pageItems, pageIndex) => {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { className: "tc-page", role: "document", "aria-label": "Test & Conformance Certificate", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-corner-accent" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-watermark", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: "/sanc-logo-print.png", alt: "", style: { width: "100%", height: "100%", objectFit: "contain" } }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "tc-letterhead", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: "/sanc-logo-print.png", alt: "SANC", className: "tc-logo-svg", style: { objectFit: "contain" } }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-brand-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-company", children: "SHRIRANG AUTOMATION AND CONTROLS PVT. LTD." }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-iso", children: "An ISO 9001:2015 Certified Company" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-cert-title", children: "Test & Conformance Certificate" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-content", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-doc", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-cell tc-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tc-label", children: "Customer's Name" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tc-value", children: [
            ":\xA0 ",
            customer_name
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-cell tc-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tc-label", children: "Purchase Order number" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tc-value", children: [
            ":\xA0 ",
            po_number
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-cell tc-meta tc-meta-tc", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tc-label", children: "TC Number" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tc-value", children: [
            ":\xA0 ",
            tc_number
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "tc-date", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { children: "Date:" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: tc_date })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-cell tc-note", children: note }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-cell tc-items-cell", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-items-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-table-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
              "Sr.",
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
              "No"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: "Item Description" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { children: "Quantity" })
          ] }),
          pageItems.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-sr", children: item.sr }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-desc", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-item-name", children: item.name }),
              item.specs.length ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-specs", children: item.specs.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tc-k", children: s.key }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tc-sep", children: ":" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tc-v", children: s.value })
              ] }, i)) }) : null
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-qty", children: item.qty })
          ] }, `${item.sr}-${itemIndex}-${item.name}`))
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "tc-cell tc-legal", children: legal }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-cell tc-sign", children: [
          "For SHRIRANG AUTOMATION AND CONTROLS PVT. LTD.",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "img",
            {
              className: "tc-stamp-img",
              src: "/sanc-stamp-print.png",
              alt: "SANC stamp"
            }
          ),
          "QUALITY CONTROL"
        ] })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("footer", { className: "tc-footer", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-footer-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-addr", children: [
          "PLOT NO. 733, ROAD NO. 85,",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
          "GIDC-SACHIN, DIST. SURAT - 394 230.",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
          "GUJARAT - INDIA."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "tc-contact", children: [
          "Contact : ",
          certificateSettings.contactNumber,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
          "Website : www.sanc.in",
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("br", {}),
          "E-mail : ",
          certificateSettings.email
        ] })
      ] }) })
    ] }, `tc-page-${pageIndex}`);
  });
};
var TestConformanceCertificate_default = T;

// src/index.css?inline
var src_default = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    /* Prevent text size adjustment on mobile */
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  body {
    @apply bg-canvas font-sans text-ink antialiased;
    /* Prevent pull-to-refresh on mobile */
    overscroll-behavior-y: contain;
    /* Better tap highlighting */
    -webkit-tap-highlight-color: rgba(13, 135, 235, 0.1);
    /* Prevent horizontal overflow */
    overflow-x: hidden;
  }

  /* Prevent horizontal overflow on root elements */
  #root {
    overflow-x: hidden;
    width: 100%;
    max-width: 100vw;
  }

  /* Improve touch targets for mobile */
  button,
  a,
  input,
  select,
  textarea {
    min-height: 44px;
    min-width: 44px;
  }

  /* Prevent zoom on input focus for iOS */
  @media screen and (max-width: 768px) {
    input,
    select,
    textarea {
      font-size: 16px !important;
    }
  }

  /* Slim, soft scrollbars to match the SaaS look */
  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: #d4d8e3;
    border-radius: 9999px;
    border: 2px solid transparent;
    background-clip: content-box;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #b9bfd0;
    background-clip: content-box;
  }

  /* Mobile-specific scrollbar */
  @media (max-width: 768px) {
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
  }
}

@layer components {
  /* Modern gradient text utilities */
  .text-gradient-brand {
    @apply bg-clip-text text-transparent;
    background-image: linear-gradient(95deg, #7c3aed 0%, #b13bd6 45%, #ec4899 100%);
  }

  .text-gradient-ocean {
    @apply bg-clip-text text-transparent;
    background-image: linear-gradient(135deg, #0d87eb 0%, #a855f7 100%);
  }

  /* Glass card effect */
  .glass-card {
    @apply bg-white/70 backdrop-blur-xl border border-slate-200/60 shadow-card;
  }

  /* Modern button styles */
  .btn-primary {
    @apply rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 font-semibold text-white shadow-md transition hover:shadow-lg hover:from-brand-600 hover:to-brand-700 active:scale-95;
  }

  .btn-secondary {
    @apply rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-3 font-semibold text-white shadow-md transition hover:shadow-lg hover:from-purple-600 hover:to-purple-700 active:scale-95;
  }

  /* Table headers */
  .table-head {
    @apply text-left text-xs font-semibold uppercase tracking-wide text-ink-faint;
  }

  .standards-page .table-head {
    @apply text-sm;
  }

  .standards-page table th {
    @apply px-6 py-5;
  }

  .standards-page table td {
    @apply px-6 py-4 text-base;
  }

  /* Shimmer loading effect */
  .shimmer {
    background: linear-gradient(
      90deg,
      #f1f5f9 0%,
      #e2e8f0 20%,
      #f1f5f9 40%,
      #f1f5f9 100%
    );
    background-size: 200% 100%;
    animation: shimmer 1.5s ease-in-out infinite;
  }

  /* Mobile-friendly utilities */
  .touch-manipulation {
    touch-action: manipulation;
  }

  .no-select {
    -webkit-user-select: none;
    user-select: none;
  }

  /* Safe area padding for notched devices */
  .safe-top {
    padding-top: max(env(safe-area-inset-top), 0.5rem);
  }

  .safe-bottom {
    padding-bottom: max(env(safe-area-inset-bottom), 0.5rem);
  }

  .safe-left {
    padding-left: max(env(safe-area-inset-left), 0.5rem);
  }

  .safe-right {
    padding-right: max(env(safe-area-inset-right), 0.5rem);
  }

  /* Mobile card optimizations */
  @media (max-width: 768px) {
    .mobile-card {
      @apply rounded-xl;
      margin-left: -0.5rem;
      margin-right: -0.5rem;
      width: calc(100% + 1rem);
    }

    .mobile-compact {
      @apply text-sm px-3 py-2;
    }

    /* Make all tables scrollable on mobile */
    table {
      display: block;
      overflow-x: auto;
      white-space: nowrap;
      -webkit-overflow-scrolling: touch;
    }

    /* Reduce padding on mobile */
    .container,
    .max-w-7xl {
      padding-left: 1rem;
      padding-right: 1rem;
    }
  }
}

/* Hide native date picker spacing inconsistencies a touch */
input[type='date']::-webkit-calendar-picker-indicator {
  opacity: 0;
  cursor: pointer;
}

/* ===========================================================
   CALIBRATION CERTIFICATE (cc- prefix)
   Print-ready A4 portrait \u2022 Self-contained CSS
   =========================================================== */
.cc-page {
  --cc-navy: #0b6aa5;
  --cc-blue: #176e9f;
  --cc-blue2: #1674ac;
  --cc-cyan: #1ea7e8;
  --cc-cyan2: #0d84cb;
  --cc-footer: #0d7cbc;
  --cc-rose: #d73d63;
  --cc-sky: #e6f1f8;
  --cc-sky2: #f3f8fc;
  --cc-gold: #c9a24a;
  --cc-ink: #1a2332;
  --cc-muted: #5b6778;
  --cc-line: #c6d7e3;
  --cc-line-soft: #e3ecf2;

  --cc-font-display: Georgia, 'Cambria', 'Times New Roman', serif;
  --cc-font-body: 'Segoe UI', 'Helvetica Neue', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
  --cc-font-mono: 'Consolas', 'SFMono-Regular', 'Courier New', monospace;

  width: 210mm;
  height: 297mm;
  min-height: 297mm;
  max-height: 297mm;
  margin: 18px auto;
  background: #fff;
  position: relative;
  padding: 8.5mm 8mm 22mm 8mm;
  box-sizing: border-box;
  box-shadow: 0 10px 40px rgba(11, 46, 94, 0.12);
  overflow: hidden;
  font-family: var(--cc-font-body);
  font-size: 7.4pt;
  line-height: 1.18;
  color: var(--cc-ink);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.cc-page > *:not(.cc-footer-wrap) { position: relative; z-index: 1; }

/* Header */
.cc-letterhead {
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 20px;
  align-items: center;
  padding: 20px 0 16px;
  border-bottom: 2px solid var(--cc-blue);
}
.cc-logo { width: 110px; height: 110px; display: flex; align-items: center; justify-content: center; }
.cc-logo svg { width: 110px; height: 110px; }
.cc-brand { display: flex; flex-direction: column; gap: 4px; }
.cc-co-name { font-size: 16pt; font-weight: 700; color: var(--cc-blue); line-height: 1.1; letter-spacing: 0.2px; text-transform: uppercase; white-space: nowrap; }
.cc-co-sub { font-size: 11pt; color: var(--cc-blue2); font-weight: 600; margin-top: 2px; }
.cc-head-meta { text-align: right; font-size: 6.8pt; color: var(--cc-muted); line-height: 1.25; }
.cc-meta-label { color: var(--cc-blue); font-weight: 700; letter-spacing: 0.3px; text-transform: uppercase; font-size: 6.2pt; }
.cc-meta-value { font-family: var(--cc-font-mono); font-size: 7.2pt; color: var(--cc-ink); font-weight: 600; }

.cc-head-rule {
  height: 2px;
  margin-top: 2px;
  background: linear-gradient(90deg, var(--cc-navy) 0%, var(--cc-blue) 35%, var(--cc-cyan) 70%, var(--cc-blue) 100%);
  border-radius: 2px;
}

/* Title */
.cc-title-block { text-align: center; margin: 2px 0 3px; padding: 1px 0 1px; }
.cc-eyebrow { font-size: 5.8pt; font-weight: 600; letter-spacing: 1.6px; color: var(--cc-blue); text-transform: uppercase; }
.cc-title { font-family: var(--cc-font-display); font-size: 17pt; font-weight: 700; font-style: italic; color: var(--cc-rose); letter-spacing: 0; margin-top: 2px; line-height: 1; }
.cc-title-ornament { display: inline-flex; align-items: center; gap: 5px; margin-top: 2px; color: var(--cc-rose); }
.cc-title-ornament span { display: inline-block; height: 1px; width: 38px; background: var(--cc-rose); opacity: 0.45; }
.cc-diamond { width: 4px; height: 4px; background: var(--cc-rose); transform: rotate(45deg); display: inline-block; }

/* Sections */
.cc-section { margin-top: 7px; page-break-inside: avoid; break-inside: avoid; }
.cc-section-title {
  display: flex; align-items: center; gap: 5px;
  font-size: 6.6pt; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase;
  color: var(--cc-blue); line-height: 1.2; min-height: 10px; margin-bottom: 6px;
}
.cc-section-title::before { content: ""; display: inline-block; width: 2px; height: 8px; background: var(--cc-cyan); border-radius: 2px; }
.cc-section-title::after { content: ""; flex: 1; height: 1px; background: var(--cc-line-soft); }

/* Info grids */
.cc-info-grid { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--cc-line); border-radius: 4px; overflow: hidden; background: #fff; }
.cc-info-grid.cc-cols-3 { grid-template-columns: 1fr 1fr 1fr; }
.cc-info-cell {
  padding: 3.5px 5px; border-right: 1px solid var(--cc-line-soft); border-bottom: 1px solid var(--cc-line-soft);
  display: flex; flex-direction: column; gap: 2px; background: #fff; min-height: 28px;
}
.cc-info-cell:nth-child(2n) { border-right: none; }
.cc-cols-3 .cc-info-cell:nth-child(2n) { border-right: 1px solid var(--cc-line-soft); }
.cc-cols-3 .cc-info-cell:nth-child(3n) { border-right: none; }
.cc-label { display: block; font-size: 5.5pt; line-height: 1.05; text-transform: uppercase; letter-spacing: 0.2px; color: var(--cc-muted); font-weight: 600; }
.cc-value { display: block; font-size: 7pt; line-height: 1.15; color: var(--cc-ink); font-weight: 500; word-break: break-word; }
.cc-status-value { padding-top: 3px; min-height: 12px; }

/* Customer card */
.cc-customer-card {
  display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 4px 6px;
  background: linear-gradient(180deg, var(--cc-sky2) 0%, #fff 100%);
  border: 1px solid var(--cc-line); border-radius: 4px;
}
.cc-block { display: flex; flex-direction: column; gap: 1px; }
.cc-block-h3 { font-size: 6.2pt; text-transform: uppercase; letter-spacing: 0.7px; color: var(--cc-cyan); font-weight: 700; margin-bottom: 1px; }
.cc-name { font-size: 8.2pt; color: var(--cc-blue); font-weight: 700; margin-bottom: 1px; }
.cc-addr { font-size: 7pt; color: var(--cc-ink); line-height: 1.18; }
.cc-meta { margin-top: 1px; font-size: 6.8pt; color: var(--cc-muted); }
.cc-meta strong { color: var(--cc-ink); font-weight: 600; }

/* Tables */
.cc-tbl { width: 100%; border-collapse: separate; border-spacing: 0; font-size: 6.9pt; background: #fff; border: 1px solid var(--cc-line); border-radius: 4px; overflow: hidden; }
.cc-tbl th, .cc-tbl td { padding: 2.5px 4px; text-align: center; border-bottom: 1px solid var(--cc-line-soft); border-right: 1px solid var(--cc-line-soft); vertical-align: middle; line-height: 1.22; }
.cc-tbl th:last-child, .cc-tbl td:last-child { border-right: none; }
.cc-tbl tr:last-child td { border-bottom: none; }
.cc-tbl thead th { background: var(--cc-sky); color: var(--cc-blue); font-weight: 700; font-size: 6pt; text-transform: uppercase; letter-spacing: 0; border-bottom: 1px solid var(--cc-blue); }
.cc-tbl tbody tr:nth-child(even) td { background: var(--cc-sky2); }
.cc-center { text-align: center; }
.cc-num { font-variant-numeric: tabular-nums; font-family: var(--cc-font-mono); text-align: center; font-size: 6.6pt; }

.cc-tbl-compact { table-layout: fixed; font-size: 6.5pt; }
.cc-tbl-compact th, .cc-tbl-compact td { padding: 3px 3px; word-wrap: break-word; overflow-wrap: break-word; text-align: center; }
.cc-tbl-compact thead th { font-size: 5.6pt; letter-spacing: 0; text-transform: none; line-height: 1.25; white-space: normal; }

.cc-readings thead th { text-align: center; vertical-align: middle; }
.cc-readings thead tr:first-child th { padding-top: 4px; padding-bottom: 4px; }
.cc-readings thead tr:nth-child(2) th { padding-top: 3px; padding-bottom: 3px; line-height: 1.15; }
.cc-readings thead small { display: block; margin-top: 1px; font-size: 4.8pt; line-height: 1.05; }
.cc-group-head { background: var(--cc-blue) !important; color: #fff !important; border-bottom-color: var(--cc-blue); }
.cc-reading-stack { display: flex; flex-direction: column; gap: 5px; }
.cc-reading-title { margin-bottom: 2px; font-size: 6.2pt; font-weight: 700; color: var(--cc-blue); text-transform: uppercase; letter-spacing: 0.4px; }
.cc-note-italic { font-size: 6pt; color: var(--cc-muted); margin-top: 2px; font-style: italic; line-height: 1.12; }

/* Remarks */
.cc-remarks { padding: 4px 6px 4px 18px; background: var(--cc-sky2); border: 1px solid var(--cc-line); border-left: 2px solid var(--cc-cyan); border-radius: 4px; font-size: 6.8pt; line-height: 1.12; list-style: decimal; list-style-position: outside; }
.cc-remarks li { margin-bottom: 1px; }
.cc-remarks li:last-child { margin-bottom: 0; }

.cc-sign-grid { display: grid; grid-template-columns: minmax(0, 1fr) 136px minmax(0, 1fr); gap: 8px; margin-top: 3px; page-break-inside: avoid; break-inside: avoid; }
.cc-sign-cell { text-align: center; padding: 3px 5px 2px; border: 1px solid var(--cc-line); border-radius: 4px; background: #fff; }
.cc-role { font-size: 5.8pt; text-transform: uppercase; letter-spacing: 0.6px; font-weight: 700; color: var(--cc-cyan); }
.cc-sign-space { height: 15px; margin: 2px auto 1px; border-bottom: 1px dashed var(--cc-line); width: 68%; }
.cc-sign-img { display: block; width: 100%; max-width: 180px; height: 32px; margin: 4px auto 2px; object-fit: contain; }
.cc-sign-name { font-size: 6.9pt; font-weight: 700; color: var(--cc-blue); margin-top: 1px; }
.cc-sign-desig { font-size: 5.8pt; color: var(--cc-muted); margin-top: 0; }
.cc-stamp-cell { display: flex; align-items: center; justify-content: center; min-height: 96px; }
.cc-stamp-img { display: block; width: 136px; max-height: 96px; object-fit: contain; transform: translateY(12px); }

/* Pill */
.cc-pill { display: inline-block; padding: 1.5px 5px; border-radius: 999px; font-size: 5.8pt; line-height: 1.05; font-weight: 700; letter-spacing: 0.2px; text-transform: uppercase; vertical-align: top; }
.cc-pill-pass { background: #e7f5ee; color: #17754a; border: 1px solid #b6ddc4; }

/* Footer */
.cc-footer-wrap { position: absolute; left: 0; right: 0; bottom: 0; height: 17mm; z-index: 3; color: #fff; }
.cc-footer-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.cc-footer-content { position: absolute; inset: 0; padding: 4mm 8mm 3.5mm; display: flex; justify-content: space-between; align-items: flex-end; color: #fff; font-size: 6pt; line-height: 1.15; }
.cc-f-left, .cc-f-right { z-index: 2; }
.cc-f-right { text-align: right; }
.cc-footer-content strong { font-weight: 600; }
.cc-footer-band { position: absolute; left: 0; right: 0; bottom: 0; padding: 1px 8mm; color: rgba(255,255,255,0.75); font-size: 5.3pt; letter-spacing: 0.2px; display: flex; justify-content: space-between; z-index: 2; }
.cc-page-num { font-family: var(--cc-font-mono); }

/* Dense one-page calibration mode for long certificates such as humidity. */
.cc-page.cc-page-dense {
  padding: 7mm 7mm 16mm 7mm;
  font-size: 6.8pt;
  line-height: 1.1;
}
.cc-page-dense .cc-letterhead {
  grid-template-columns: 78px 1fr auto;
  gap: 14px;
  padding: 8px 0 7px;
}
.cc-page-dense .cc-logo,
.cc-page-dense .cc-logo svg {
  width: 78px;
  height: 78px;
}
.cc-page-dense .cc-co-name { font-size: 14pt; line-height: 1.06; }
.cc-page-dense .cc-co-sub { font-size: 8.6pt; margin-top: 1px; }
.cc-page-dense .cc-head-meta { font-size: 5.9pt; line-height: 1.1; }
.cc-page-dense .cc-meta-label { font-size: 5.4pt; }
.cc-page-dense .cc-meta-value { font-size: 6.3pt; }
.cc-page-dense .cc-head-rule { height: 1.5px; margin-top: 1px; }
.cc-page-dense .cc-title-block { margin: 2px 0 2px; padding: 0; }
.cc-page-dense .cc-title { display: block; font-size: 13.5pt; line-height: 1; margin-top: 1px; }
.cc-page-dense .cc-title-ornament { display: inline-flex; margin-top: 1px; }
.cc-page-dense .cc-title-ornament span { width: 28px; }
.cc-page-dense .cc-section { margin-top: 4px; }
.cc-page-dense .cc-section-title {
  font-size: 5.8pt;
  min-height: 7px;
  margin-bottom: 3px;
  letter-spacing: 0.55px;
}
.cc-page-dense .cc-section-title::before { height: 7px; }
.cc-page-dense .cc-info-cell {
  min-height: 21px;
  padding: 2px 4px;
  gap: 1px;
}
.cc-page-dense .cc-label { font-size: 4.8pt; }
.cc-page-dense .cc-value { font-size: 6.2pt; line-height: 1.05; }
.cc-page-dense .cc-customer-card {
  gap: 5px;
  padding: 3px 5px;
}
.cc-page-dense .cc-block-h3 { font-size: 5.4pt; margin-bottom: 0; }
.cc-page-dense .cc-name { font-size: 7pt; margin-bottom: 0; }
.cc-page-dense .cc-addr { font-size: 6pt; line-height: 1.08; }
.cc-page-dense .cc-meta { font-size: 5.8pt; line-height: 1.08; }
.cc-page-dense .cc-tbl {
  font-size: 6pt;
  border-radius: 3px;
}
.cc-page-dense .cc-tbl th,
.cc-page-dense .cc-tbl td {
  padding: 1.35px 3px;
  line-height: 1.05;
}
.cc-page-dense .cc-tbl thead th { font-size: 5.1pt; }
.cc-page-dense .cc-num { font-size: 5.8pt; }
.cc-page-dense .cc-tbl-compact th,
.cc-page-dense .cc-tbl-compact td { padding: 1.6px 2.5px; }
.cc-page-dense .cc-readings thead tr:first-child th,
.cc-page-dense .cc-readings thead tr:nth-child(2) th {
  padding-top: 1.6px;
  padding-bottom: 1.6px;
  line-height: 1.02;
}
.cc-page-dense .cc-readings thead small {
  font-size: 4.2pt;
  margin-top: 0;
}
.cc-page-dense .cc-reading-stack { gap: 2px; }
.cc-page-dense .cc-reading-title {
  margin-bottom: 1px;
  font-size: 5.5pt;
}
.cc-page-dense .cc-note-italic {
  font-size: 5pt;
  margin-top: 1px;
  line-height: 1.02;
}
.cc-page-dense .cc-remarks {
  padding: 2.5px 5px 2.5px 15px;
  font-size: 5.8pt;
  line-height: 1.02;
}
.cc-page-dense .cc-remarks li { margin-bottom: 0; }
.cc-page-dense .cc-sign-grid {
  grid-template-columns: minmax(0, 1fr) 120px minmax(0, 1fr);
  gap: 9px;
  margin-top: 3mm;
  margin-bottom: 2mm;
  min-height: 30mm;
}
.cc-page-dense .cc-sign-cell {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 30mm;
  padding: 4px 6px 3px;
}
.cc-page-dense .cc-role { font-size: 5.8pt; }
.cc-page-dense .cc-sign-space { height: 9px; margin: 1px auto; }
.cc-page-dense .cc-sign-img { height: 43px; max-width: 190px; margin: 3px auto 1px; }
.cc-page-dense .cc-sign-name { font-size: 6.8pt; }
.cc-page-dense .cc-sign-desig { font-size: 5.8pt; }
.cc-page-dense .cc-stamp-cell { min-height: 30mm; }
.cc-page-dense .cc-stamp-img {
  width: 110px;
  max-height: 78px;
  transform: translateY(0);
}
.cc-page-dense .cc-footer-wrap { height: 13mm; }
.cc-page-dense .cc-footer-content {
  padding: 2.4mm 6mm 2.6mm;
  font-size: 5pt;
  line-height: 1.05;
}
.cc-page-dense .cc-footer-band {
  padding: 0 6mm;
  font-size: 4.5pt;
}

/* CC Print */
@media print {
  @page { size: A4 portrait; margin: 0; }
  html,
  body,
  #root {
    width: 210mm;
    min-height: 297mm;
    margin: 0 !important;
    padding: 0 !important;
    background: #fff !important;
  }

  body * {
    visibility: hidden !important;
  }

  .report-print-area,
  .report-print-area * {
    visibility: visible !important;
  }

  .report-page,
  .report-main-panel,
  .report-card,
  .report-print-area {
    display: block !important;
    width: 210mm !important;
    max-width: 210mm !important;
    min-height: 0 !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible !important;
    box-shadow: none !important;
    border: 0 !important;
    ring-width: 0 !important;
  }

  .report-search-panel,
  .report-toolbar,
  aside,
  nav,
  header:not(.cc-letterhead):not(.tc-letterhead) {
    display: none !important;
  }

  .report-print-area {
    position: absolute !important;
    inset: 0 auto auto 0 !important;
    background: #fff !important;
  }

  .cc-page {
    margin: 0;
    box-shadow: none;
    width: 210mm;
    height: 297mm;
    min-height: 297mm;
    max-height: 297mm;
    page-break-after: auto;
    break-after: auto;
  }
  .cc-section, .cc-sign-grid, .cc-readings, .cc-customer-card, .cc-info-grid, .cc-tbl { page-break-inside: avoid; break-inside: avoid; }
}

@media screen and (max-width: 640px) {
  .report-print-area {
    padding: 0 !important;
    overflow-x: auto !important;
    overflow-y: visible !important;
    -webkit-overflow-scrolling: touch;
    display: flex;
    justify-content: center;
    width: 100%;
  }

  .report-print-area .cc-page,
  .report-print-area .tc-page {
    width: 210mm;
    min-width: 210mm;
    height: auto;
    min-height: 297mm;
    max-height: none;
    margin: 0 auto;
    box-shadow: none;
  }

  .report-print-area .cc-page {
    padding: 8.5mm 8mm 22mm 8mm;
  }
}

/* Alternative: Scale certificate to fit mobile */
@media screen and (max-width: 480px) {
  .report-print-area {
    padding: 4px !important;
    background: #e2e8f0;
    width: 100%;
    overflow: hidden !important;
    display: block;
    max-height: 150mm;
  }

  .report-print-area .cc-page,
  .report-print-area .tc-page {
    width: 210mm !important;
    min-width: 210mm !important;
    height: auto !important;
    min-height: auto !important;
    max-height: none !important;
    transform: scale(0.46);
    transform-origin: top left;
    margin: 0 !important;
  }
}

.pdf-export-mode .report-print-area {
  overflow: visible !important;
}

.certificate-page-stack {
  width: 210mm;
  margin: 0 auto;
}

.certificate-page-stack > .cc-page,
.certificate-page-stack > .tc-page {
  break-after: page;
  page-break-after: always;
}

.certificate-page-stack > .cc-page:last-child,
.certificate-page-stack > .tc-page:last-child {
  break-after: auto;
  page-break-after: auto;
}

.pdf-export-host {
  position: fixed;
  left: -10000px;
  top: 0;
  width: 210mm;
  height: 297mm;
  min-height: 297mm;
  max-height: 297mm;
  overflow: visible;
  background: #fff;
  pointer-events: none;
  z-index: -1;
}

.pdf-export-host > .cc-page,
.pdf-export-host > .tc-page {
  transform: none !important;
  transform-origin: top left !important;
}

.pdf-export-mode .cc-page table,
.pdf-export-mode .tc-page table,
.pdf-export-host table {
  display: table !important;
  width: 100% !important;
  table-layout: auto !important;
  overflow: visible !important;
  white-space: normal !important;
}

.pdf-export-mode .cc-page thead,
.pdf-export-mode .tc-page thead,
.pdf-export-host thead {
  display: table-header-group !important;
}

.pdf-export-mode .cc-page tbody,
.pdf-export-mode .tc-page tbody,
.pdf-export-host tbody {
  display: table-row-group !important;
}

.pdf-export-mode .cc-page tr,
.pdf-export-mode .tc-page tr,
.pdf-export-host tr {
  display: table-row !important;
}

.pdf-export-mode .cc-page th,
.pdf-export-mode .cc-page td,
.pdf-export-mode .tc-page th,
.pdf-export-mode .tc-page td,
.pdf-export-host th,
.pdf-export-host td {
  display: table-cell !important;
  white-space: normal !important;
}

.pdf-export-mode .cc-page {
  width: 210mm !important;
  height: 297mm !important;
  min-height: 297mm !important;
  max-height: 297mm !important;
  margin: 0 !important;
  padding: 8.5mm 8mm 22mm 8mm !important;
  box-shadow: none !important;
}

.pdf-export-mode .certificate-page-stack {
  width: 210mm !important;
  margin: 0 !important;
}

.pdf-export-mode .certificate-page-stack > .cc-page,
.pdf-export-mode .certificate-page-stack > .tc-page {
  margin: 0 !important;
}

.pdf-export-mode .cc-page.cc-page-dense {
  padding: 5.5mm 6mm 15mm 6mm !important;
}

/* ===========================================================
   TEST & CONFORMANCE CERTIFICATE (tc- prefix)
   Print-ready A4 portrait \u2022 Self-contained CSS
   =========================================================== */
.tc-page {
  --tc-ink: #000;
  --tc-line: #000;
  --tc-navy: #1b2a63;
  --tc-red: #d6262c;
  --tc-blue1: #1f6fb8;
  --tc-blue2: #36a7e0;
  --tc-row-bg: #f0f0f0;
  --tc-font: "Helvetica Neue", Helvetica, Arial, "Segoe UI", sans-serif;

  position: relative;
  width: 210mm;
  height: 297mm;
  min-height: 297mm;
  max-height: 297mm;
  margin: 18px auto;
  background: #fff;
  box-sizing: border-box;
  box-shadow: 0 6px 24px rgba(0,0,0,.35);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: var(--tc-font);
  color: var(--tc-ink);
  font-size: 11.4px;
  line-height: 1.24;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.tc-corner-accent {
  position: absolute; top: 0; right: 0;
  width: 220px; height: 108px;
  background: linear-gradient(120deg, var(--tc-blue1), var(--tc-blue2));
  clip-path: polygon(34% 0, 100% 0, 100% 100%);
  z-index: 2;
}

.tc-watermark {
  position: absolute; top: 52%; left: 50%;
  transform: translate(-50%, -50%);
  opacity: .055; pointer-events: none; z-index: 0;
}
.tc-watermark img { width: 210px; height: 210px; object-fit: contain; }

.tc-letterhead {
  position: relative; z-index: 5;
  display: flex; align-items: center; gap: 12px;
  padding: 12px 30px 0;
  max-width: calc(100% - 150px);
}
.tc-logo-svg { width: 56px; height: 56px; flex: 0 0 auto; }
.tc-brand-text { flex: 1; min-width: 0; }
.tc-company { 
  color: var(--tc-navy); 
  font-weight: 800; 
  font-size: 17px;
  letter-spacing: .2px; 
  line-height: 1.08;
  max-width: 100%;
  white-space: nowrap;
}
.tc-iso { color: var(--tc-red); font-weight: 600; font-size: 12px; margin-top: 2px; }

.tc-cert-title {
  position: relative; z-index: 3; text-align: center;
  font-family: "Kaushan Script", cursive;
  color: var(--tc-red); font-size: 30px; line-height: 1.08;
  margin: 0 0 8px;
}

.tc-content { position: relative; z-index: 3; flex: 0 0 auto; min-height: 0; padding: 0 30px 8px; }
.tc-doc { border: 1px solid var(--tc-line); display: block; }
.tc-cell { border-bottom: 1px solid var(--tc-line); padding: 5px 9px; }
.tc-cell:last-child { border-bottom: none; }

.tc-meta { display: grid; grid-template-columns: 190px 1fr; align-items: baseline; }
.tc-meta .tc-label { font-weight: 700; }
.tc-meta-tc { grid-template-columns: 190px minmax(0, 1fr) 150px; column-gap: 8px; }
.tc-date {
  display: inline-grid;
  grid-template-columns: auto 1fr;
  align-items: baseline;
  justify-self: end;
  gap: 4px;
  width: 150px;
  font-size: 11.2px;
  font-weight: 400;
  line-height: 1.2;
  white-space: nowrap;
}
.tc-date b { font-weight: 700; }
.tc-date span { min-width: 0; overflow: hidden; text-overflow: clip; }

.tc-items-grid {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 74px;
  align-items: stretch;
}
.tc-table-head { display: contents; font-weight: 700; }
.tc-table-head > div { box-sizing: border-box; min-width: 0; padding: 5px 6px; background: var(--tc-row-bg); border-bottom: 1px solid var(--tc-line); font-size: 13.5px; line-height: 1.05; }
.tc-table-head > div:first-child,
.tc-sr { border-right: 1px solid var(--tc-line); }
.tc-table-head > div:last-child,
.tc-qty { border-left: 1px solid var(--tc-line); }
.tc-table-head > div:first-child,
.tc-table-head > div:nth-child(2),
.tc-table-head > div:last-child { text-align: center; }
.tc-table-head > div:last-child { padding-left: 4px; padding-right: 4px; white-space: nowrap; }

.tc-sr {
  display: flex;
  justify-content: center;
  padding: 7px 8px;
  font-weight: 700;
}
.tc-qty {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 7px 6px;
  text-align: center;
  font-size: 12.5px;
}
.tc-desc {
  min-width: 0;
  padding: 7px 10px 8px;
  overflow: visible;
  page-break-inside: auto;
  break-inside: auto;
}
.tc-item-name {
  overflow-wrap: anywhere;
  font-weight: 800;
  font-size: 12px;
  line-height: 1.15;
  margin-bottom: 6px;
  text-transform: uppercase;
}

.tc-specs {
  display: grid;
  grid-template-columns: 132px 10px minmax(0, 1fr);
  column-gap: 5px;
  row-gap: 3px;
  align-items: start;
}
.tc-k { font-weight: 800; }
.tc-sep { font-weight: 700; }
.tc-v {
  min-width: 0;
  overflow-wrap: anywhere;
  white-space: normal;
}
.tc-checks { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 10.5px; }
.tc-checks th, .tc-checks td { border: 1px solid var(--tc-line); padding: 4px 6px; text-align: left; vertical-align: top; }
.tc-checks th { background: var(--tc-row-bg); font-weight: 700; }
.tc-result { font-weight: 700; }
.tc-items-cell { padding: 0; }
.tc-note { font-size: 10.8px; }
.tc-legal { font-size: 10px; line-height: 1.28; }

.tc-sign { font-weight: 700; min-height: 36mm; }
.tc-stamp-img {
  display: block;
  width: 120px;
  max-height: 78px;
  object-fit: contain;
  margin: 5px 0 3px;
}

.tc-footer {
  position: relative; z-index: 3; margin-top: auto;
  background: linear-gradient(100deg, var(--tc-blue1), var(--tc-blue2));
  color: #fff; padding: 8px 30px; overflow: hidden;
}
.tc-footer::before {
  content: ""; position: absolute; top: 0; left: 0; bottom: 0; width: 60%;
  background: rgba(255,255,255,.10);
  clip-path: polygon(0 0, 78% 0, 100% 100%, 0 100%);
}
.tc-footer-inner { position: relative; display: flex; justify-content: space-between; gap: 18px; font-weight: 700; font-size: 10.5px; line-height: 1.35; }
.tc-contact { text-align: right; }

@media print {
  @page { size: A4 portrait; margin: 0; }
  .tc-page {
    box-shadow: none;
    width: 210mm;
    height: 297mm;
    min-height: 297mm;
    max-height: 297mm;
    margin: 0;
    overflow: hidden;
    page-break-after: auto;
    break-after: auto;
  }
}

@media screen and (max-width: 640px) {
  .report-print-area .tc-page {
    width: 210mm;
    min-width: 210mm;
    height: 297mm;
    min-height: 297mm;
    max-height: 297mm;
    margin: 0;
    overflow: hidden;
  }
}

.pdf-export-mode .tc-page {
  width: 210mm !important;
  height: 297mm !important;
  min-height: 297mm !important;
  max-height: 297mm !important;
  margin: 0 !important;
  box-shadow: none !important;
  overflow: hidden !important;
}


/* ============================================================
   Simple Calibration Certificate Styles (with original SANC styling)
   ============================================================ */

.cc-simple-page {
  width: 210mm;
  min-height: 297mm;
  margin: 0 auto;
  padding: 20mm 15mm;
  background: white;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 11px;
  line-height: 1.4;
  color: #1e293b;
  position: relative;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.cc-simple-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 3px solid transparent;
  border-image: linear-gradient(90deg, #0d7cbc, #1ea7e8) 1;
}

.cc-simple-logo img {
  width: 70px;
  height: 70px;
  object-fit: contain;
}

.cc-simple-brand {
  flex: 1;
}

.cc-simple-company {
  font-size: 18px;
  font-weight: 800;
  color: #1e3a8a;
  line-height: 1.2;
  letter-spacing: 0.3px;
}

.cc-simple-iso {
  font-size: 11px;
  color: #dc2626;
  font-weight: 600;
  margin-top: 3px;
}

.cc-simple-title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #1e3a8a 0%, #0d7cbc 50%, #1ea7e8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 15px 0 20px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.cc-simple-info-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  margin-bottom: 0;
  border: 1px solid #cbd5e1;
  border-bottom: none;
}

.cc-simple-info-row:last-of-type {
  border-bottom: 1px solid #cbd5e1;
  margin-bottom: 15px;
}

.cc-simple-info-row .cc-simple-full {
  grid-column: 1 / -1;
}

.cc-simple-cell {
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding: 10px 12px;
  background: linear-gradient(to right, #f8fafc 0%, #ffffff 100%);
  border-right: 1px solid #cbd5e1;
  border-bottom: 1px solid #e2e8f0;
}

.cc-simple-cell:last-child {
  border-right: none;
}

.cc-simple-label {
  font-weight: 600;
  white-space: nowrap;
  color: #475569;
}

.cc-simple-value {
  flex: 1;
  font-weight: 500;
  color: #1e293b;
}

.cc-simple-section-title {
  background: linear-gradient(135deg, #1e3a8a 0%, #0d7cbc 100%);
  color: white;
  border: none;
  padding: 10px 15px;
  font-weight: 700;
  text-align: center;
  margin: 20px 0 12px;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(13, 124, 188, 0.2);
}

.cc-simple-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border: 1px solid #cbd5e1;
  border-bottom: none;
  margin-bottom: 15px;
}

.cc-simple-grid-cell {
  display: grid;
  grid-template-columns: 140px 10px 1fr;
  gap: 5px;
  padding: 10px 12px;
  border-bottom: 1px solid #e2e8f0;
  border-right: 1px solid #e2e8f0;
  align-items: baseline;
  background: linear-gradient(to right, #f8fafc 0%, #ffffff 100%);
}

.cc-simple-grid-cell:nth-child(even) {
  border-right: none;
}

.cc-simple-grid-cell .cc-simple-label {
  font-weight: 600;
  color: #475569;
  font-size: 10.5px;
}

.cc-simple-grid-cell .cc-simple-value {
  color: #1e293b;
  font-weight: 500;
}

.cc-simple-table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #cbd5e1;
  margin: 10px 0;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.cc-simple-table th,
.cc-simple-table td {
  border: 1px solid #e2e8f0;
  padding: 8px 10px;
  text-align: center;
}

.cc-simple-table th {
  background: linear-gradient(135deg, #1e3a8a 0%, #0d7cbc 100%);
  color: #fff;
  font-weight: 600;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.cc-simple-table td {
  font-size: 10.5px;
  color: #334155;
  background: white;
}

.cc-simple-table tbody tr:nth-child(even) td {
  background: #f8fafc;
}

.cc-simple-table tbody tr:hover td {
  background: #eff6ff;
}

.cc-simple-env-row {
  display: flex;
  gap: 8px;
  align-items: baseline;
  border: 1px solid #cbd5e1;
  padding: 10px 12px;
  margin: 10px 0;
  background: linear-gradient(to right, #f8fafc 0%, #ffffff 100%);
}

.cc-simple-env-row .cc-simple-label {
  font-weight: 600;
  color: #475569;
}

.cc-simple-readings th {
  font-size: 10px;
  padding: 6px 4px;
}

.cc-simple-readings td {
  font-size: 10px;
  padding: 6px 4px;
}

.cc-simple-remarks {
  margin: 20px 0;
  border: 1px solid #cbd5e1;
  padding: 15px;
  background: linear-gradient(to bottom, #ffffff 0%, #f8fafc 100%);
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.cc-simple-remarks-title {
  font-weight: 700;
  margin-bottom: 10px;
  font-size: 12px;
  color: #1e3a8a;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.cc-simple-remarks ol {
  margin: 0;
  padding-left: 20px;
}

.cc-simple-remarks li {
  margin-bottom: 6px;
  font-size: 10.5px;
  color: #475569;
  line-height: 1.5;
}

.cc-simple-signatures {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  margin: 30px 0 50px;
  text-align: center;
}

.cc-simple-sig-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.cc-simple-sig-cell img {
  height: 50px;
  object-fit: contain;
  margin: 10px 0;
}

.cc-simple-sig-cell .cc-simple-stamp {
  height: 80px;
  margin-top: -10px;
}

.cc-simple-sig-cell div:first-child {
  font-weight: 600;
  font-size: 10px;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.cc-simple-sig-cell div:nth-child(3) {
  font-weight: 600;
  margin-top: 5px;
  color: #1e293b;
  font-size: 11px;
}

.cc-simple-sig-cell div:nth-child(4) {
  font-size: 10px;
  color: #64748b;
}

.cc-simple-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(135deg, #0b6aa5 0%, #0d7cbc 30%, #1ea7e8 100%);
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  line-height: 1.7;
  box-shadow: 0 -2px 10px rgba(13, 124, 188, 0.3);
}

.cc-simple-footer-left,
.cc-simple-footer-right {
  max-width: 45%;
}

.cc-simple-footer strong {
  font-weight: 700;
  color: #fef3c7;
}

@media print {
  .cc-simple-page {
    margin: 0;
    box-shadow: none;
  }
  
  .cc-simple-footer {
    position: fixed;
  }
  
  @page {
    margin: 0;
  }
}
`;

// src/export/reportRenderer.jsx
var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
var parseItems = (value) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "string") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
var matched = (item) => !(item?.missing || item?.matched === false);
var pending = (value) => /^pending\s*:/i.test(String(value || "").trim());
var DEFAULT_TEST_NOTE = "This is to certify that the material has been checked for Visual, Dimensional and Performance tests and found within accuracy.";
var baseNumber = (invoice, report, kind) => {
  if (invoice?.invoiceNumber || report.invoice?.invoiceNumber) {
    return String(invoice?.invoiceNumber || report.invoice.invoiceNumber).trim();
  }
  const raw = String(report[kind === "TC" ? "tcNumber" : "certificateNo"] || report.id || "").trim();
  const match = raw.match(new RegExp(`^SANC/${kind}/(.+)/\\d{4}$`, "i"));
  return match?.[1] || raw.replace(new RegExp(`^SANC/${kind}/`, "i"), "");
};
var certificateNumber = (invoice, report, kind, sequence) => `SANC/${kind}/${baseNumber(invoice, report, kind) || "ERP"}/${String(sequence).padStart(4, "0")}`;
var reportData = (invoice, report, overrides = {}) => {
  const poNumber = report.poNumber || invoice.poNumber || invoice.po_number || "";
  return {
    ...report,
    customer: report.customer || invoice.customer,
    invoice: { invoiceNumber: invoice.invoiceNumber, issueDate: invoice.issueDate },
    customer_name: report.customer?.name || invoice.customer?.name,
    customer_address: report.customer?.address || invoice.customer?.address,
    customer_contact: report.customer?.phone || invoice.customer?.phone,
    poNumber,
    po_number: poNumber,
    tc_number: report.tcNumber,
    tc_date: report.invoice?.issueDate || report.tcDate || invoice.issueDate,
    items: parseItems(report.items),
    note: pending(report.notes) || pending(report.customRemark) ? DEFAULT_TEST_NOTE : report.notes || DEFAULT_TEST_NOTE,
    legal: report.legalDisclaimer,
    ...overrides
  };
};
var getRenderVariants = (report) => {
  if (String(report.type).toLowerCase() !== "test") return [0];
  const items = parseItems(report.items);
  const hasMatchMetadata = items.some((item) => item?.matched !== void 0 || item?.missing !== void 0);
  const available = hasMatchMetadata ? items.filter(matched) : items;
  return available.length ? available.map((_item, index) => index) : [0];
};
var renderComponent = ({ invoice, report, settings, variant = 0 }) => {
  if (String(report.type).toLowerCase() === "test") {
    const items = parseItems(report.items);
    const hasMatchMetadata = items.some((item2) => item2?.matched !== void 0 || item2?.missing !== void 0);
    const available = hasMatchMetadata ? items.filter(matched) : items;
    const item = available[variant];
    const number = certificateNumber(invoice, report, "TC", variant + 1);
    const data2 = reportData(invoice, report, {
      certificateNo: number,
      tcNumber: number,
      tc_number: number,
      items: item ? [{ ...item, sr: 1 }] : []
    });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(TestConformanceCertificate_default, { data: data2, certificateSettings: settings });
  }
  const sequence = Number.isFinite(Number(report.exportSequence)) ? Number(report.exportSequence) : 1;
  const data = reportData(invoice, report, {
    certificateNo: certificateNumber(invoice, report, "CC", sequence),
    ccSerialNumber: sequence
  });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CalibrationCertificate_default, { data, certificateSettings: settings });
};
var renderCertificateHtml = ({ invoice, report, settings, variant = 0, assetBaseUrl = "" }) => {
  const markup = (0, import_server.renderToStaticMarkup)(
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "certificate-page-stack", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_react2.Fragment, { children: renderComponent({ invoice, report, settings, variant }) }) })
  );
  const base = String(assetBaseUrl || "").replace(/\/+$/, "");
  return `<!doctype html><html><head><meta charset="utf-8"><base href="${base}/"><style>${src_default}</style></head><body class="pdf-export-mode"><div class="report-print-area">${markup}</div></body></html>`;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getRenderVariants,
  renderCertificateHtml
});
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

react-dom/cjs/react-dom-server-legacy.node.production.min.js:
  (**
   * @license React
   * react-dom-server-legacy.node.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-server.node.production.min.js:
  (**
   * @license React
   * react-dom-server.node.production.min.js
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
*/
