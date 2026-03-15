"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* ============================================================
   CodeyBee Platform - Complete React SPA
   Brand: AI BizHive (www.aibizhive.com)
   "Build Better Code, Together"
   ============================================================ */

var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useCallback = _React.useCallback,
  useContext = _React.useContext,
  createContext = _React.createContext,
  useRef = _React.useRef,
  useMemo = _React.useMemo;
var _ReactRouterDOM = ReactRouterDOM,
  HashRouter = _ReactRouterDOM.HashRouter,
  Routes = _ReactRouterDOM.Routes,
  Route = _ReactRouterDOM.Route,
  Navigate = _ReactRouterDOM.Navigate,
  useNavigate = _ReactRouterDOM.useNavigate,
  useParams = _ReactRouterDOM.useParams,
  useLocation = _ReactRouterDOM.useLocation,
  Link = _ReactRouterDOM.Link;

// ============================================================
// API Utility
// ============================================================
var API_BASE = '/api';
var api = {
  getToken: function getToken() {
    return localStorage.getItem('codeybee_token');
  },
  setToken: function setToken(t) {
    localStorage.setItem('codeybee_token', t);
  },
  clearToken: function clearToken() {
    localStorage.removeItem('codeybee_token');
  },
  request: function request(method, path, body, isFormData) {
    var _this = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var headers, token, opts, res, data, msg;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            headers = {};
            token = _this.getToken();
            if (token) headers['Authorization'] = 'Bearer ' + token;
            if (!isFormData) headers['Content-Type'] = 'application/json';
            opts = {
              method: method,
              headers: headers
            };
            if (body) opts.body = isFormData ? body : JSON.stringify(body);
            _context.n = 1;
            return fetch(API_BASE + path, opts);
          case 1:
            res = _context.v;
            _context.n = 2;
            return res.json()["catch"](function () {
              return {};
            });
          case 2:
            data = _context.v;
            if (res.ok) {
              _context.n = 3;
              break;
            }
            msg = data.message || data.error || 'Request failed';
            throw new Error(msg);
          case 3:
            return _context.a(2, data);
        }
      }, _callee);
    }))();
  },
  get: function get(p) {
    return this.request('GET', p);
  },
  post: function post(p, b) {
    return this.request('POST', p, b);
  },
  put: function put(p, b) {
    return this.request('PUT', p, b);
  },
  del: function del(p) {
    return this.request('DELETE', p);
  },
  upload: function upload(p, formData) {
    return this.request('POST', p, formData, true);
  }
};

// ============================================================
// Toast Context
// ============================================================
var ToastContext = createContext();
function ToastProvider(_ref) {
  var children = _ref.children;
  var _useState = useState([]),
    _useState2 = _slicedToArray(_useState, 2),
    toasts = _useState2[0],
    setToasts = _useState2[1];
  var idRef = useRef(0);
  var addToast = useCallback(function (message) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
    var id = ++idRef.current;
    setToasts(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        id: id,
        message: message,
        type: type
      }]);
    });
    setTimeout(function () {
      return setToasts(function (prev) {
        return prev.filter(function (t) {
          return t.id !== id;
        });
      });
    }, 4000);
  }, []);
  var removeToast = useCallback(function (id) {
    setToasts(function (prev) {
      return prev.filter(function (t) {
        return t.id !== id;
      });
    });
  }, []);
  return /*#__PURE__*/React.createElement(ToastContext.Provider, {
    value: addToast
  }, children, /*#__PURE__*/React.createElement("div", {
    className: "toast-container"
  }, toasts.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: "toast toast-".concat(t.type)
    }, /*#__PURE__*/React.createElement("span", {
      className: "toast-icon"
    }, t.type === 'success' ? "\u2713" : t.type === 'error' ? "\u2717" : t.type === 'warning' ? "\u26A0" : "\u2139"), /*#__PURE__*/React.createElement("span", {
      className: "toast-message"
    }, t.message), /*#__PURE__*/React.createElement("button", {
      className: "toast-close",
      onClick: function onClick() {
        return removeToast(t.id);
      }
    }, "\xD7"));
  })));
}
function useToast() {
  return useContext(ToastContext);
}

// ============================================================
// Auth Context
// ============================================================
var AuthContext = createContext();
function AuthProvider(_ref2) {
  var children = _ref2.children;
  var _useState3 = useState(null),
    _useState4 = _slicedToArray(_useState3, 2),
    user = _useState4[0],
    setUser = _useState4[1];
  var _useState5 = useState(true),
    _useState6 = _slicedToArray(_useState5, 2),
    loading = _useState6[0],
    setLoading = _useState6[1];
  useEffect(function () {
    var token = api.getToken();
    if (token) {
      api.get('/auth/me').then(function (data) {
        return setUser(data.user || data);
      })["catch"](function () {
        api.clearToken();
      })["finally"](function () {
        return setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);
  var login = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(email, password) {
      var data;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return api.post('/auth/login', {
              email: email,
              password: password
            });
          case 1:
            data = _context2.v;
            api.setToken(data.token);
            setUser(data.user);
            return _context2.a(2, data);
        }
      }, _callee2);
    }));
    return function login(_x, _x2) {
      return _ref3.apply(this, arguments);
    };
  }();
  var register = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(payload) {
      var data;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return api.post('/auth/register', payload);
          case 1:
            data = _context3.v;
            if (data.token) {
              api.setToken(data.token);
              setUser(data.user);
            }
            return _context3.a(2, data);
        }
      }, _callee3);
    }));
    return function register(_x3) {
      return _ref4.apply(this, arguments);
    };
  }();
  var logout = function logout() {
    api.clearToken();
    setUser(null);
  };
  var loginWithGithub = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(github_token) {
      var data;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return api.post('/auth/github/connect', {
              github_token: github_token
            });
          case 1:
            data = _context4.v;
            api.setToken(data.token);
            setUser(data.user);
            return _context4.a(2, data);
        }
      }, _callee4);
    }));
    return function loginWithGithub(_x4) {
      return _ref5.apply(this, arguments);
    };
  }();
  var updateUser = function updateUser(u) {
    return setUser(u);
  };
  if (loading) {
    return /*#__PURE__*/React.createElement("div", {
      className: "loading",
      style: {
        minHeight: '100vh'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "spinner"
    }), /*#__PURE__*/React.createElement("span", {
      className: "loading-text"
    }, "Loading CodeyBee..."));
  }
  return /*#__PURE__*/React.createElement(AuthContext.Provider, {
    value: {
      user: user,
      login: login,
      register: register,
      loginWithGithub: loginWithGithub,
      logout: logout,
      updateUser: updateUser
    }
  }, children);
}
function useAuth() {
  return useContext(AuthContext);
}

// ============================================================
// Helpers
// ============================================================
function formatDate(d) {
  if (!d) return '';
  var dt = new Date(d);
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
function timeAgo(d) {
  if (!d) return '';
  var secs = Math.floor((Date.now() - new Date(d).getTime()) / 1000);
  if (secs < 60) return 'just now';
  if (secs < 3600) return Math.floor(secs / 60) + 'm ago';
  if (secs < 86400) return Math.floor(secs / 3600) + 'h ago';
  if (secs < 604800) return Math.floor(secs / 86400) + 'd ago';
  return formatDate(d);
}
function initials(user) {
  if (!user) return '?';
  var f = (user.first_name || user.name || user.email || '?')[0];
  var l = (user.last_name || '')[0] || '';
  return (f + l).toUpperCase();
}
function userName(user) {
  if (!user) return 'Unknown';
  if (user.first_name) return user.first_name + (user.last_name ? ' ' + user.last_name : '');
  return user.name || user.email || 'Unknown';
}
function statusBadgeClass(status) {
  var map = {
    draft: 'secondary',
    in_review: 'info',
    approved: 'success',
    published: 'success',
    rejected: 'danger',
    active: 'success',
    completed: 'primary',
    archived: 'secondary',
    backlog: 'secondary',
    todo: 'info',
    in_progress: 'warning',
    done: 'success',
    blocked: 'danger',
    scheduled: 'info',
    cancelled: 'secondary'
  };
  return map[status] || 'secondary';
}
function priorityLabel(p) {
  var map = {
    1: 'Low',
    2: 'Medium',
    3: 'High',
    4: 'Urgent',
    5: 'Critical'
  };
  return map[p] || p;
}
var DIVISIONS = ['frontend', 'backend', 'deployment', 'fullstack', 'qa'];
var TASK_STATUSES = ['backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked'];
var STATUS_LABELS = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  in_review: 'In Review',
  done: 'Done',
  blocked: 'Blocked'
};
var KB_CATEGORIES = ['skill', 'rule', 'guideline', 'template', 'reference', 'coaching'];
var ASSESSMENT_TYPES = ['code_quality', 'security', 'performance', 'architecture', 'compliance', 'readiness', 'ai_readiness', 'ai_evaluation', 'automated'];
var ASSESSMENT_LABELS = {
  code_quality: 'Code Quality',
  security: 'Security',
  performance: 'Performance',
  architecture: 'Architecture',
  compliance: 'Compliance',
  readiness: 'Readiness',
  ai_readiness: 'AI Readiness',
  ai_evaluation: 'AI Evaluation',
  automated: 'Auto Quality'
};

// Belt system configuration
var BELT_CONFIG = {
  black: {
    min: 80,
    label: 'Black Belt',
    icon: "\uD83E\uDD4B",
    title: 'Master',
    color: '#e6edf3'
  },
  brown: {
    min: 60,
    label: 'Brown Belt',
    icon: "\uD83D\uDFE4",
    title: 'Expert',
    color: '#a0522d'
  },
  green: {
    min: 40,
    label: 'Green Belt',
    icon: "\uD83D\uDFE2",
    title: 'Practitioner',
    color: '#3fb950'
  },
  yellow: {
    min: 20,
    label: 'Yellow Belt',
    icon: "\uD83D\uDFE1",
    title: 'Apprentice',
    color: '#d29922'
  },
  white: {
    min: 0,
    label: 'White Belt',
    icon: "\u26AA",
    title: 'Beginner',
    color: '#8b949e'
  }
};
function getBeltForScore(score) {
  if (score >= 80) return _objectSpread({
    key: 'black'
  }, BELT_CONFIG.black);
  if (score >= 60) return _objectSpread({
    key: 'brown'
  }, BELT_CONFIG.brown);
  if (score >= 40) return _objectSpread({
    key: 'green'
  }, BELT_CONFIG.green);
  if (score >= 20) return _objectSpread({
    key: 'yellow'
  }, BELT_CONFIG.yellow);
  return _objectSpread({
    key: 'white'
  }, BELT_CONFIG.white);
}

// Simple markdown renderer
function renderMarkdown(text) {
  if (!text) return '';
  var html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>').replace(/^- (.+)$/gm, '<li>$1</li>').replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>').replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br/>');
  html = '<p>' + html + '</p>';
  html = html.replace(/<p>(<h[1-3]>)/g, '$1').replace(/(<\/h[1-3]>)<\/p>/g, '$1');
  html = html.replace(/<p>(<li>)/g, '<ul>$1').replace(/(<\/li>)<\/p>/g, '$1</ul>');
  html = html.replace(/<p><\/p>/g, '');
  return html;
}

// ============================================================
// Reusable Components
// ============================================================

function Loading(_ref6) {
  var text = _ref6.text;
  return /*#__PURE__*/React.createElement("div", {
    className: "loading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "spinner"
  }), /*#__PURE__*/React.createElement("span", {
    className: "loading-text"
  }, text || 'Loading...'));
}
function EmptyState(_ref7) {
  var icon = _ref7.icon,
    title = _ref7.title,
    description = _ref7.description,
    action = _ref7.action;
  return /*#__PURE__*/React.createElement("div", {
    className: "empty-state"
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state-icon"
  }, icon || "\uD83D\uDCED"), /*#__PURE__*/React.createElement("h3", null, title || 'Nothing here yet'), /*#__PURE__*/React.createElement("p", null, description || 'Get started by creating your first item.'), action);
}
function Modal(_ref8) {
  var title = _ref8.title,
    children = _ref8.children,
    onClose = _ref8.onClose,
    size = _ref8.size,
    footer = _ref8.footer;
  useEffect(function () {
    var handler = function handler(e) {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return function () {
      return window.removeEventListener('keydown', handler);
    };
  }, [onClose]);
  return /*#__PURE__*/React.createElement("div", {
    className: "modal-overlay",
    onClick: function onClick(e) {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "modal ".concat(size === 'lg' ? 'modal-lg' : size === 'xl' ? 'modal-xl' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "modal-header"
  }, /*#__PURE__*/React.createElement("h2", null, title), /*#__PURE__*/React.createElement("button", {
    className: "modal-close",
    onClick: onClose
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "modal-body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "modal-footer"
  }, footer)));
}

// ============================================================
// Auth Pages
// ============================================================

function LoginPage() {
  var _useAuth = useAuth(),
    login = _useAuth.login,
    loginWithGithub = _useAuth.loginWithGithub;
  var toast = useToast();
  var navigate = useNavigate();
  var _useState7 = useState(''),
    _useState8 = _slicedToArray(_useState7, 2),
    email = _useState8[0],
    setEmail = _useState8[1];
  var _useState9 = useState(''),
    _useState0 = _slicedToArray(_useState9, 2),
    password = _useState0[0],
    setPassword = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    loading = _useState10[0],
    setLoading = _useState10[1];
  var _useState11 = useState(''),
    _useState12 = _slicedToArray(_useState11, 2),
    ghToken = _useState12[0],
    setGhToken = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    ghLoading = _useState14[0],
    setGhLoading = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    showGithub = _useState16[0],
    setShowGithub = _useState16[1];
  var handleSubmit = /*#__PURE__*/function () {
    var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
      var _t;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            e.preventDefault();
            if (!(!email || !password)) {
              _context5.n = 1;
              break;
            }
            return _context5.a(2, toast('Please fill in all fields', 'warning'));
          case 1:
            setLoading(true);
            _context5.p = 2;
            _context5.n = 3;
            return login(email, password);
          case 3:
            toast('Welcome back!', 'success');
            navigate('/');
            _context5.n = 5;
            break;
          case 4:
            _context5.p = 4;
            _t = _context5.v;
            toast(_t.message, 'error');
          case 5:
            _context5.p = 5;
            setLoading(false);
            return _context5.f(5);
          case 6:
            return _context5.a(2);
        }
      }, _callee5, null, [[2, 4, 5, 6]]);
    }));
    return function handleSubmit(_x5) {
      return _ref9.apply(this, arguments);
    };
  }();
  var handleGithubLogin = /*#__PURE__*/function () {
    var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(e) {
      var _t2;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            e.preventDefault();
            if (ghToken.trim()) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2, toast('Please enter your GitHub Personal Access Token', 'warning'));
          case 1:
            setGhLoading(true);
            _context6.p = 2;
            _context6.n = 3;
            return loginWithGithub(ghToken.trim());
          case 3:
            toast('Signed in with GitHub!', 'success');
            navigate('/');
            _context6.n = 5;
            break;
          case 4:
            _context6.p = 4;
            _t2 = _context6.v;
            toast(_t2.message, 'error');
          case 5:
            _context6.p = 5;
            setGhLoading(false);
            return _context6.f(5);
          case 6:
            return _context6.a(2);
        }
      }, _callee6, null, [[2, 4, 5, 6]]);
    }));
    return function handleGithubLogin(_x6) {
      return _ref0.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("div", {
    className: "auth-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo-icon"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("h1", null, "CODEYBEE"), /*#__PURE__*/React.createElement("p", null, "Build Better Code, Together"), /*#__PURE__*/React.createElement("div", {
    className: "auth-tagline"
  }, "by AI BizHive")), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Email"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "email",
    placeholder: "you@company.com",
    value: email,
    onChange: function onChange(e) {
      return setEmail(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Password"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "Enter your password",
    value: password,
    onChange: function onChange(e) {
      return setPassword(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-block btn-lg",
    type: "submit",
    disabled: loading
  }, loading ? 'Signing in...' : 'Sign In')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      margin: '20px 0',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#3a3b40'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#6b7280',
      fontSize: 13
    }
  }, "or"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#3a3b40'
    }
  })), !showGithub ? /*#__PURE__*/React.createElement("button", {
    className: "btn btn-block btn-lg",
    style: {
      background: '#24292e',
      color: '#fff',
      border: '1px solid #444',
      cursor: 'pointer'
    },
    onClick: function onClick() {
      return setShowGithub(true);
    }
  }, "Sign in with GitHub") : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleGithubLogin
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "GitHub Personal Access Token"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "ghp_xxxxxxxxxxxx",
    value: ghToken,
    onChange: function onChange(e) {
      return setGhToken(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: '#6b7280',
      marginTop: 6
    }
  }, "Generate a token at", ' ', /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/settings/tokens/new",
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: '#f5b301'
    }
  }, "github.com/settings/tokens"), ' ', "with ", /*#__PURE__*/React.createElement("strong", null, "repo"), " and ", /*#__PURE__*/React.createElement("strong", null, "read:user"), " scopes.")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-block btn-lg",
    style: {
      background: '#24292e',
      color: '#fff',
      border: '1px solid #444',
      cursor: 'pointer'
    },
    type: "submit",
    disabled: ghLoading
  }, ghLoading ? 'Connecting...' : 'Connect with GitHub')), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 14,
      color: '#6b7280'
    }
  }, "Don't have an account? ", /*#__PURE__*/React.createElement(Link, {
    to: "/register"
  }, "Create one"))));
}
function RegisterPage() {
  var _useAuth2 = useAuth(),
    register = _useAuth2.register,
    loginWithGithub = _useAuth2.loginWithGithub;
  var toast = useToast();
  var navigate = useNavigate();
  var _useState17 = useState({
      email: '',
      password: '',
      first_name: '',
      last_name: '',
      division: 'fullstack'
    }),
    _useState18 = _slicedToArray(_useState17, 2),
    form = _useState18[0],
    setForm = _useState18[1];
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    loading = _useState20[0],
    setLoading = _useState20[1];
  var _useState21 = useState(''),
    _useState22 = _slicedToArray(_useState21, 2),
    ghToken = _useState22[0],
    setGhToken = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    ghLoading = _useState24[0],
    setGhLoading = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    showGithub = _useState26[0],
    setShowGithub = _useState26[1];
  var set = function set(k, v) {
    return setForm(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, k, v));
    });
  };
  var handleSubmit = /*#__PURE__*/function () {
    var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(e) {
      var _t3;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            e.preventDefault();
            if (!(!form.email || !form.password || !form.first_name)) {
              _context7.n = 1;
              break;
            }
            return _context7.a(2, toast('Please fill required fields', 'warning'));
          case 1:
            setLoading(true);
            _context7.p = 2;
            _context7.n = 3;
            return register(form);
          case 3:
            toast('Account created successfully!', 'success');
            navigate('/');
            _context7.n = 5;
            break;
          case 4:
            _context7.p = 4;
            _t3 = _context7.v;
            toast(_t3.message, 'error');
          case 5:
            _context7.p = 5;
            setLoading(false);
            return _context7.f(5);
          case 6:
            return _context7.a(2);
        }
      }, _callee7, null, [[2, 4, 5, 6]]);
    }));
    return function handleSubmit(_x7) {
      return _ref1.apply(this, arguments);
    };
  }();
  var handleGithubRegister = /*#__PURE__*/function () {
    var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(e) {
      var _t4;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            e.preventDefault();
            if (ghToken.trim()) {
              _context8.n = 1;
              break;
            }
            return _context8.a(2, toast('Please enter your GitHub Personal Access Token', 'warning'));
          case 1:
            setGhLoading(true);
            _context8.p = 2;
            _context8.n = 3;
            return loginWithGithub(ghToken.trim());
          case 3:
            toast('Account created with GitHub!', 'success');
            navigate('/');
            _context8.n = 5;
            break;
          case 4:
            _context8.p = 4;
            _t4 = _context8.v;
            toast(_t4.message, 'error');
          case 5:
            _context8.p = 5;
            setGhLoading(false);
            return _context8.f(5);
          case 6:
            return _context8.a(2);
        }
      }, _callee8, null, [[2, 4, 5, 6]]);
    }));
    return function handleGithubRegister(_x8) {
      return _ref10.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("div", {
    className: "auth-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-card register-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo-icon"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("h1", null, "CODEYBEE"), /*#__PURE__*/React.createElement("p", null, "Create your account")), /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "First Name ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "John",
    value: form.first_name,
    onChange: function onChange(e) {
      return set('first_name', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Last Name"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Doe",
    value: form.last_name,
    onChange: function onChange(e) {
      return set('last_name', e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Email ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "email",
    placeholder: "you@company.com",
    value: form.email,
    onChange: function onChange(e) {
      return set('email', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Password ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "Min 8 characters",
    value: form.password,
    onChange: function onChange(e) {
      return set('password', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Division"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.division,
    onChange: function onChange(e) {
      return set('division', e.target.value);
    }
  }, DIVISIONS.map(function (d) {
    return /*#__PURE__*/React.createElement("option", {
      key: d,
      value: d
    }, d.charAt(0).toUpperCase() + d.slice(1));
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-block btn-lg",
    type: "submit",
    disabled: loading
  }, loading ? 'Creating Account...' : 'Create Account')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      margin: '20px 0',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#3a3b40'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#6b7280',
      fontSize: 13
    }
  }, "or"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: '#3a3b40'
    }
  })), !showGithub ? /*#__PURE__*/React.createElement("button", {
    className: "btn btn-block btn-lg",
    style: {
      background: '#24292e',
      color: '#fff',
      border: '1px solid #444',
      cursor: 'pointer'
    },
    onClick: function onClick() {
      return setShowGithub(true);
    }
  }, "Sign up with GitHub") : /*#__PURE__*/React.createElement("form", {
    onSubmit: handleGithubRegister
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "GitHub Personal Access Token"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "ghp_xxxxxxxxxxxx",
    value: ghToken,
    onChange: function onChange(e) {
      return setGhToken(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: '#6b7280',
      marginTop: 6
    }
  }, "Generate a token at", ' ', /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/settings/tokens/new",
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: '#f5b301'
    }
  }, "github.com/settings/tokens"), ' ', "with ", /*#__PURE__*/React.createElement("strong", null, "repo"), " and ", /*#__PURE__*/React.createElement("strong", null, "read:user"), " scopes.")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-block btn-lg",
    style: {
      background: '#24292e',
      color: '#fff',
      border: '1px solid #444',
      cursor: 'pointer'
    },
    type: "submit",
    disabled: ghLoading
  }, ghLoading ? 'Connecting...' : 'Connect with GitHub')), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 14,
      color: '#6b7280'
    }
  }, "Already have an account? ", /*#__PURE__*/React.createElement(Link, {
    to: "/login"
  }, "Sign in"))));
}

// ============================================================
// Layout Components
// ============================================================

function Sidebar(_ref11) {
  var sidebarOpen = _ref11.sidebarOpen,
    onCloseSidebar = _ref11.onCloseSidebar;
  var _useAuth3 = useAuth(),
    user = _useAuth3.user,
    logout = _useAuth3.logout;
  var location = useLocation();
  var navigate = useNavigate();
  var links = [{
    label: 'Dashboard',
    path: '/',
    icon: "\u2302"
  }, {
    label: 'Projects',
    path: '/projects',
    icon: "\uD83D\uDCC1"
  }, {
    section: 'Management'
  }, {
    label: 'Tasks',
    path: '/tasks',
    icon: "\u2611"
  }, {
    label: 'Knowledge Base',
    path: '/knowledge',
    icon: "\uD83D\uDCDA"
  }, {
    section: 'Quality'
  }, {
    label: 'SRS Documents',
    path: '/srs',
    icon: "\uD83D\uDCDD"
  }, {
    label: 'Assessments',
    path: '/assessments',
    icon: "\uD83D\uDCCA"
  }, {
    section: 'Development'
  }, {
    label: 'Coaching',
    path: '/coaching',
    icon: "\uD83C\uDFAF"
  }, {
    label: 'Git Repos',
    path: '/git',
    icon: "\uD83D\uDD17"
  }, {
    section: 'Account'
  }, {
    label: 'Settings',
    path: '/settings',
    icon: "\u2699"
  }];
  var isActive = function isActive(path) {
    if (path === '/') return location.pathname === '/' || location.pathname === '';
    return location.pathname.startsWith(path);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-overlay ".concat(sidebarOpen ? 'active' : ''),
    onClick: onCloseSidebar
  }), /*#__PURE__*/React.createElement("aside", {
    className: "sidebar ".concat(sidebarOpen ? 'open' : '')
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-brand-icon"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "CODEYBEE"), /*#__PURE__*/React.createElement("small", null, "by AI BizHive")))), /*#__PURE__*/React.createElement("nav", {
    className: "sidebar-nav"
  }, links.map(function (item, i) {
    if (item.section) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        className: "sidebar-section-label"
      }, item.section);
    }
    return /*#__PURE__*/React.createElement("a", {
      key: item.path,
      className: "sidebar-link ".concat(isActive(item.path) ? 'active' : ''),
      onClick: function onClick() {
        navigate(item.path);
        onCloseSidebar();
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "sidebar-link-icon"
    }, item.icon), item.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "sidebar-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-user"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-avatar"
  }, initials(user)), /*#__PURE__*/React.createElement("div", {
    className: "sidebar-user-info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-user-name"
  }, userName(user)), /*#__PURE__*/React.createElement("div", {
    className: "sidebar-user-role"
  }, (user === null || user === void 0 ? void 0 : user.division) || 'Member')), /*#__PURE__*/React.createElement("button", {
    className: "sidebar-logout",
    onClick: logout,
    title: "Logout"
  }, "\u23FB")))));
}
function NotificationBell() {
  var _useState27 = useState([]),
    _useState28 = _slicedToArray(_useState27, 2),
    notifications = _useState28[0],
    setNotifications = _useState28[1];
  var _useState29 = useState(false),
    _useState30 = _slicedToArray(_useState29, 2),
    open = _useState30[0],
    setOpen = _useState30[1];
  var _useState31 = useState(false),
    _useState32 = _slicedToArray(_useState31, 2),
    loaded = _useState32[0],
    setLoaded = _useState32[1];
  var load = function load() {
    api.get('/users/notifications?limit=10').then(function (d) {
      return setNotifications(d.notifications || []);
    })["catch"](function () {})["finally"](function () {
      return setLoaded(true);
    });
  };
  useEffect(function () {
    load();
    var interval = setInterval(load, 60000);
    return function () {
      return clearInterval(interval);
    };
  }, []);
  var actionLabels = {
    project_created: 'created a project',
    project_updated: 'updated a project',
    task_created: 'created a task',
    task_updated: 'updated a task',
    assessment_created: 'created an assessment',
    auto_assessment_created: 'ran auto-assessment',
    github_connected: 'connected GitHub repo',
    github_analyzed: 'analyzed a repo',
    repo_generated: 'generated a repo',
    srs_created: 'created an SRS',
    srs_updated: 'updated an SRS'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setOpen(!open);
      if (!open) load();
    },
    style: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: 18,
      color: '#9ca3af',
      padding: '4px 8px',
      position: 'relative'
    }
  }, "\uD83D\uDD14", notifications.length > 0 && !open && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      right: 2,
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'var(--danger)'
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 0,
      top: '100%',
      marginTop: 8,
      width: 320,
      maxHeight: 400,
      overflowY: 'auto',
      background: 'var(--white)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-lg)',
      zIndex: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px',
      borderBottom: '1px solid var(--border)',
      fontWeight: 600,
      fontSize: 13
    }
  }, "Notifications"), notifications.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 16px',
      textAlign: 'center',
      color: 'var(--text-muted)',
      fontSize: 13
    }
  }, "No recent activity") : notifications.map(function (n, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: n.id || i,
      style: {
        padding: '10px 16px',
        borderBottom: '1px solid var(--border)',
        fontSize: 12
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, n.user_name || 'Someone'), " ", actionLabels[n.action] || n.action), /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'var(--text-muted)',
        marginTop: 2
      }
    }, n.project_name, " \xB7 ", timeAgo(n.created_at)));
  })));
}
function AppLayout() {
  var _useAuth4 = useAuth(),
    user = _useAuth4.user,
    updateUser = _useAuth4.updateUser;
  var _useState33 = useState(false),
    _useState34 = _slicedToArray(_useState33, 2),
    sidebarOpen = _useState34[0],
    setSidebarOpen = _useState34[1];
  var _useState35 = useState(false),
    _useState36 = _slicedToArray(_useState35, 2),
    showOnboarding = _useState36[0],
    setShowOnboarding = _useState36[1];
  useEffect(function () {
    if (user && !user.onboarding_completed) {
      setShowOnboarding(true);
    }
  }, [user]);
  var completeOnboarding = /*#__PURE__*/function () {
    var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
      var _t5;
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            setShowOnboarding(false);
            _context9.p = 1;
            _context9.n = 2;
            return api.post('/auth/onboarding/complete');
          case 2:
            updateUser(_objectSpread(_objectSpread({}, user), {}, {
              onboarding_completed: true
            }));
            _context9.n = 4;
            break;
          case 3:
            _context9.p = 3;
            _t5 = _context9.v;
          case 4:
            return _context9.a(2);
        }
      }, _callee9, null, [[1, 3]]);
    }));
    return function completeOnboarding() {
      return _ref12.apply(this, arguments);
    };
  }();
  if (!user) return /*#__PURE__*/React.createElement(Navigate, {
    to: "/login"
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "app-layout"
  }, showOnboarding && /*#__PURE__*/React.createElement(OnboardingOverlay, {
    onComplete: completeOnboarding
  }), /*#__PURE__*/React.createElement(Sidebar, {
    sidebarOpen: sidebarOpen,
    onCloseSidebar: function onCloseSidebar() {
      return setSidebarOpen(false);
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "main-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "top-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "top-bar-left"
  }, /*#__PURE__*/React.createElement("button", {
    className: "mobile-menu-btn",
    onClick: function onClick() {
      return setSidebarOpen(true);
    }
  }, "\u2630")), /*#__PURE__*/React.createElement("div", {
    className: "top-bar-right",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(NotificationBell, null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: '#9ca3af'
    }
  }, "Build Better Code, Together"))), /*#__PURE__*/React.createElement("div", {
    className: "page-content"
  }, /*#__PURE__*/React.createElement(Routes, null, /*#__PURE__*/React.createElement(Route, {
    path: "/",
    element: /*#__PURE__*/React.createElement(DashboardPage, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/projects",
    element: /*#__PURE__*/React.createElement(ProjectsPage, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/projects/:id/*",
    element: /*#__PURE__*/React.createElement(ProjectDetailPage, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/tasks",
    element: /*#__PURE__*/React.createElement(GlobalTasksRedirect, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/knowledge",
    element: /*#__PURE__*/React.createElement(GlobalKnowledgeRedirect, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/srs",
    element: /*#__PURE__*/React.createElement(GlobalSRSRedirect, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/assessments",
    element: /*#__PURE__*/React.createElement(GlobalAssessmentsRedirect, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/coaching",
    element: /*#__PURE__*/React.createElement(GlobalCoachingRedirect, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/git",
    element: /*#__PURE__*/React.createElement(GlobalGitRedirect, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/settings",
    element: /*#__PURE__*/React.createElement(SettingsPage, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "*",
    element: /*#__PURE__*/React.createElement(Navigate, {
      to: "/"
    })
  })))), /*#__PURE__*/React.createElement(CodeyChat, null));
}

// Redirect components for global nav - show a project selector
function GlobalRedirect(_ref13) {
  var section = _ref13.section;
  var _useState37 = useState([]),
    _useState38 = _slicedToArray(_useState37, 2),
    projects = _useState38[0],
    setProjects = _useState38[1];
  var _useState39 = useState(true),
    _useState40 = _slicedToArray(_useState39, 2),
    loading = _useState40[0],
    setLoading = _useState40[1];
  var navigate = useNavigate();
  useEffect(function () {
    api.get('/projects').then(function (d) {
      return setProjects(d.projects || []);
    })["catch"](function () {})["finally"](function () {
      return setLoading(false);
    });
  }, []);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (projects.length === 0) return /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDCC1",
    title: "No projects yet",
    description: "Create a project first to access this section.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: function onClick() {
        return navigate('/projects');
      }
    }, "Go to Projects")
  });
  if (projects.length === 1) {
    navigate('/projects/' + (projects[0].id || projects[0]._id) + '/' + section);
    return null;
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Select a Project"), /*#__PURE__*/React.createElement("p", null, "Choose a project to view its ", section))), /*#__PURE__*/React.createElement("div", {
    className: "project-grid"
  }, projects.map(function (p) {
    return /*#__PURE__*/React.createElement("div", {
      key: p.id || p._id,
      className: "project-card",
      onClick: function onClick() {
        return navigate('/projects/' + (p.id || p._id) + '/' + section);
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "project-card-name"
    }, p.name), /*#__PURE__*/React.createElement("div", {
      className: "project-card-desc"
    }, p.description || 'No description'));
  })));
}
function GlobalTasksRedirect() {
  return /*#__PURE__*/React.createElement(GlobalRedirect, {
    section: "tasks"
  });
}
function GlobalKnowledgeRedirect() {
  return /*#__PURE__*/React.createElement(GlobalRedirect, {
    section: "knowledge"
  });
}
function GlobalSRSRedirect() {
  return /*#__PURE__*/React.createElement(GlobalRedirect, {
    section: "srs"
  });
}
function GlobalAssessmentsRedirect() {
  return /*#__PURE__*/React.createElement(GlobalRedirect, {
    section: "assessments"
  });
}
function GlobalCoachingRedirect() {
  return /*#__PURE__*/React.createElement(GlobalRedirect, {
    section: "coaching"
  });
}
function GlobalGitRedirect() {
  return /*#__PURE__*/React.createElement(GlobalRedirect, {
    section: "git"
  });
}

// ============================================================
// Dashboard
// ============================================================

function DashboardPage() {
  var _useAuth5 = useAuth(),
    user = _useAuth5.user;
  var _useState41 = useState(null),
    _useState42 = _slicedToArray(_useState41, 2),
    stats = _useState42[0],
    setStats = _useState42[1];
  var _useState43 = useState([]),
    _useState44 = _slicedToArray(_useState43, 2),
    projects = _useState44[0],
    setProjects = _useState44[1];
  var _useState45 = useState(true),
    _useState46 = _slicedToArray(_useState45, 2),
    loading = _useState46[0],
    setLoading = _useState46[1];
  var navigate = useNavigate();
  useEffect(function () {
    Promise.all([api.get('/users/dashboard')["catch"](function () {
      return null;
    }), api.get('/projects')["catch"](function () {
      return {
        projects: []
      };
    })]).then(function (_ref14) {
      var _ref15 = _slicedToArray(_ref14, 2),
        s = _ref15[0],
        p = _ref15[1];
      // Dashboard response has { tasks: [{status,count},...], recentActivity: [...], upcomingCoaching: [...] }
      var dashData = s || {};
      var taskRows = dashData.tasks || [];
      var totalTasks = taskRows.reduce(function (sum, t) {
        return sum + parseInt(t.count || 0);
      }, 0);
      setStats({
        tasks_count: totalTasks,
        recentActivity: dashData.recentActivity || [],
        upcomingCoaching: dashData.upcomingCoaching || []
      });
      setProjects(p.projects || []);
    })["finally"](function () {
      return setLoading(false);
    });
  }, []);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  var s = stats || {};
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Dashboard"), /*#__PURE__*/React.createElement("p", null, "Welcome back, ", userName(user)))), /*#__PURE__*/React.createElement("div", {
    className: "stats-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon primary"
  }, "\uD83D\uDCC1"), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "Projects"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, projects.length || 0))), /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon info"
  }, "\u2611"), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "My Tasks"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, s.tasks_count || 0))), /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon success"
  }, "\uD83C\uDFAF"), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "Coaching"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, (s.upcomingCoaching || []).length))), /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon warning"
  }, "\uD83D\uDCDD"), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "Recent Activity"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, (s.recentActivity || []).length)))), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Recent Projects")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, projects.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDCC1",
    title: "No projects",
    description: "Create your first project to get started.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary btn-sm",
      onClick: function onClick() {
        return navigate('/projects');
      }
    }, "Create Project")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Name"), /*#__PURE__*/React.createElement("th", null, "Tech Stack"), /*#__PURE__*/React.createElement("th", null, "Created"))), /*#__PURE__*/React.createElement("tbody", null, projects.slice(0, 5).map(function (p) {
    return /*#__PURE__*/React.createElement("tr", {
      key: p.id || p._id,
      style: {
        cursor: 'pointer'
      },
      onClick: function onClick() {
        return navigate('/projects/' + (p.id || p._id));
      }
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        fontWeight: 500
      }
    }, p.name), /*#__PURE__*/React.createElement("td", null, (p.tech_stack || []).map(function (t) {
      return /*#__PURE__*/React.createElement("span", {
        key: t,
        className: "tech-tag",
        style: {
          marginRight: 4
        }
      }, t);
    })), /*#__PURE__*/React.createElement("td", {
      className: "text-muted text-sm"
    }, formatDate(p.created_at)));
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Quick Actions")), /*#__PURE__*/React.createElement("div", {
    className: "card-body",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: function onClick() {
      return navigate('/projects');
    }
  }, "\uD83D\uDCC1", " View Projects"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: function onClick() {
      return navigate('/tasks');
    }
  }, "\u2611", " Task Board"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: function onClick() {
      return navigate('/srs');
    }
  }, "\uD83D\uDCDD", " SRS Documents"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: function onClick() {
      return navigate('/assessments');
    }
  }, "\uD83D\uDCCA", " Assessments"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: function onClick() {
      return navigate('/knowledge');
    }
  }, "\uD83D\uDCDA", " Knowledge Base"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: function onClick() {
      return navigate('/coaching');
    }
  }, "\uD83C\uDFAF", " Coaching")))), (s.recentActivity || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Recent Activity")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "activity-list"
  }, (s.recentActivity || []).map(function (a, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "activity-item"
    }, /*#__PURE__*/React.createElement("div", {
      className: "activity-dot"
    }), /*#__PURE__*/React.createElement("div", {
      className: "activity-content"
    }, /*#__PURE__*/React.createElement("div", {
      className: "activity-text"
    }, a.user_name ? a.user_name + ': ' : '', a.action || a.description, a.project_name ? ' in ' + a.project_name : ''), /*#__PURE__*/React.createElement("div", {
      className: "activity-time"
    }, timeAgo(a.created_at || a.timestamp))));
  })))));
}

// ============================================================
// Projects
// ============================================================

function ProjectsPage() {
  var _useState47 = useState([]),
    _useState48 = _slicedToArray(_useState47, 2),
    projects = _useState48[0],
    setProjects = _useState48[1];
  var _useState49 = useState(true),
    _useState50 = _slicedToArray(_useState49, 2),
    loading = _useState50[0],
    setLoading = _useState50[1];
  var _useState51 = useState(false),
    _useState52 = _slicedToArray(_useState51, 2),
    showCreate = _useState52[0],
    setShowCreate = _useState52[1];
  var _useState53 = useState(''),
    _useState54 = _slicedToArray(_useState53, 2),
    clientFilter = _useState54[0],
    setClientFilter = _useState54[1];
  var _useState55 = useState([]),
    _useState56 = _slicedToArray(_useState55, 2),
    clients = _useState56[0],
    setClients = _useState56[1];
  var toast = useToast();
  var navigate = useNavigate();
  var load = function load() {
    setLoading(true);
    api.get('/projects' + (clientFilter ? '?client=' + encodeURIComponent(clientFilter) : '')).then(function (d) {
      return setProjects(d.projects || []);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  };
  var loadClients = function loadClients() {
    api.get('/projects/clients').then(function (d) {
      return setClients(d.clients || []);
    })["catch"](function () {});
  };
  useEffect(load, [clientFilter]);
  useEffect(loadClients, []);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Projects"), /*#__PURE__*/React.createElement("p", null, "Manage your software projects")), /*#__PURE__*/React.createElement("div", {
    className: "page-header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: function onClick() {
      return setShowCreate(true);
    }
  }, "+ New Project"))), clients.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "badge ".concat(!clientFilter ? 'badge-primary' : 'badge-secondary'),
    style: {
      cursor: 'pointer',
      border: 'none',
      padding: '4px 12px',
      borderRadius: 12,
      fontSize: 13
    },
    onClick: function onClick() {
      return setClientFilter('');
    }
  }, "All Projects"), clients.map(function (c) {
    return /*#__PURE__*/React.createElement("button", {
      key: c.client_name,
      className: "badge ".concat(clientFilter === c.client_name ? 'badge-primary' : 'badge-secondary'),
      style: {
        cursor: 'pointer',
        border: 'none',
        padding: '4px 12px',
        borderRadius: 12,
        fontSize: 13
      },
      onClick: function onClick() {
        return setClientFilter(c.client_name);
      }
    }, c.client_name, " (", c.project_count, ")");
  })), loading ? /*#__PURE__*/React.createElement(Loading, null) : projects.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDCC1",
    title: "No projects yet",
    description: "Create your first project to get started with CodeyBee.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: function onClick() {
        return setShowCreate(true);
      }
    }, "Create Project")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "project-grid"
  }, projects.map(function (p) {
    return /*#__PURE__*/React.createElement("div", {
      key: p.id || p._id,
      className: "project-card",
      onClick: function onClick() {
        return navigate('/projects/' + (p.id || p._id));
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "project-card-name"
    }, p.name), p.client_name && /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-muted",
      style: {
        marginBottom: 4
      }
    }, p.client_name), /*#__PURE__*/React.createElement("div", {
      className: "project-card-desc"
    }, p.description || 'No description provided'), /*#__PURE__*/React.createElement("div", {
      className: "project-card-tech"
    }, (p.tech_stack || []).map(function (t) {
      return /*#__PURE__*/React.createElement("span", {
        key: t,
        className: "tech-tag"
      }, t);
    })), /*#__PURE__*/React.createElement("div", {
      className: "project-card-stats"
    }, /*#__PURE__*/React.createElement("div", {
      className: "project-card-stat"
    }, /*#__PURE__*/React.createElement("strong", null, p.member_count || 0), "Members"), /*#__PURE__*/React.createElement("div", {
      className: "project-card-stat"
    }, /*#__PURE__*/React.createElement("strong", null, p.task_count || 0), "Tasks"), /*#__PURE__*/React.createElement("div", {
      className: "project-card-stat"
    }, /*#__PURE__*/React.createElement("strong", null, formatDate(p.created_at)), "Created")));
  })), showCreate && /*#__PURE__*/React.createElement(CreateProjectModal, {
    onClose: function onClose() {
      return setShowCreate(false);
    },
    onCreated: function onCreated() {
      setShowCreate(false);
      load();
      loadClients();
    }
  }));
}
function CreateProjectModal(_ref16) {
  var onClose = _ref16.onClose,
    onCreated = _ref16.onCreated;
  var _useState57 = useState(''),
    _useState58 = _slicedToArray(_useState57, 2),
    name = _useState58[0],
    setName = _useState58[1];
  var _useState59 = useState(''),
    _useState60 = _slicedToArray(_useState59, 2),
    description = _useState60[0],
    setDescription = _useState60[1];
  var _useState61 = useState(''),
    _useState62 = _slicedToArray(_useState61, 2),
    clientName = _useState62[0],
    setClientName = _useState62[1];
  var _useState63 = useState(''),
    _useState64 = _slicedToArray(_useState63, 2),
    techInput = _useState64[0],
    setTechInput = _useState64[1];
  var _useState65 = useState([]),
    _useState66 = _slicedToArray(_useState65, 2),
    techStack = _useState66[0],
    setTechStack = _useState66[1];
  var _useState67 = useState(false),
    _useState68 = _slicedToArray(_useState67, 2),
    saving = _useState68[0],
    setSaving = _useState68[1];
  var toast = useToast();
  var addTech = function addTech() {
    var t = techInput.trim();
    if (t && !techStack.includes(t)) {
      setTechStack(function (prev) {
        return [].concat(_toConsumableArray(prev), [t]);
      });
      setTechInput('');
    }
  };
  var handleSubmit = /*#__PURE__*/function () {
    var _ref17 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(e) {
      var _t6;
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            e.preventDefault();
            if (name) {
              _context0.n = 1;
              break;
            }
            return _context0.a(2, toast('Project name is required', 'warning'));
          case 1:
            setSaving(true);
            _context0.p = 2;
            _context0.n = 3;
            return api.post('/projects', {
              name: name,
              description: description,
              tech_stack: techStack,
              client_name: clientName || undefined
            });
          case 3:
            toast('Project created!', 'success');
            onCreated();
            _context0.n = 5;
            break;
          case 4:
            _context0.p = 4;
            _t6 = _context0.v;
            toast(_t6.message, 'error');
          case 5:
            _context0.p = 5;
            setSaving(false);
            return _context0.f(5);
          case 6:
            return _context0.a(2);
        }
      }, _callee0, null, [[2, 4, 5, 6]]);
    }));
    return function handleSubmit(_x9) {
      return _ref17.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement(Modal, {
    title: "Create New Project",
    onClose: onClose,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleSubmit,
      disabled: saving
    }, saving ? 'Creating...' : 'Create Project'))
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Project Name ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "My Awesome Project",
    value: name,
    onChange: function onChange(e) {
      return setName(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe your project...",
    value: description,
    onChange: function onChange(e) {
      return setDescription(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Client / Engagement"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "e.g. Acme Corp",
    value: clientName,
    onChange: function onChange(e) {
      return setClientName(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "form-hint"
  }, "Optional. Groups projects by consulting engagement.")), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Tech Stack"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "e.g. React, Node.js",
    value: techInput,
    onChange: function onChange(e) {
      return setTechInput(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTech();
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary",
    onClick: addTech
  }, "Add")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 8
    }
  }, techStack.map(function (t) {
    return /*#__PURE__*/React.createElement("span", {
      key: t,
      className: "tech-tag",
      style: {
        cursor: 'pointer'
      },
      onClick: function onClick() {
        return setTechStack(function (prev) {
          return prev.filter(function (x) {
            return x !== t;
          });
        });
      }
    }, t, " \xD7");
  })))));
}

// ============================================================
// Project Detail with Tabs
// ============================================================

function ProjectDetailPage() {
  var _useParams = useParams(),
    id = _useParams.id;
  var _useState69 = useState(null),
    _useState70 = _slicedToArray(_useState69, 2),
    project = _useState70[0],
    setProject = _useState70[1];
  var _useState71 = useState([]),
    _useState72 = _slicedToArray(_useState71, 2),
    projectMembers = _useState72[0],
    setProjectMembers = _useState72[1];
  var _useState73 = useState({}),
    _useState74 = _slicedToArray(_useState73, 2),
    projectStats = _useState74[0],
    setProjectStats = _useState74[1];
  var _useState75 = useState(true),
    _useState76 = _slicedToArray(_useState75, 2),
    loading = _useState76[0],
    setLoading = _useState76[1];
  var _useState77 = useState('overview'),
    _useState78 = _slicedToArray(_useState77, 2),
    activeTab = _useState78[0],
    setActiveTab = _useState78[1];
  var toast = useToast();
  var navigate = useNavigate();
  var location = useLocation();
  useEffect(function () {
    // Check if URL has a tab suffix
    var parts = location.pathname.split('/');
    var lastPart = parts[parts.length - 1];
    if (['overview', 'srs', 'assessments', 'tasks', 'knowledge', 'coaching', 'git'].includes(lastPart)) {
      setActiveTab(lastPart);
    }
  }, [location.pathname]);
  var loadProject = useCallback(function () {
    setLoading(true);
    api.get('/projects/' + id).then(function (d) {
      setProject(d.project || d);
      setProjectMembers(d.members || []);
      setProjectStats(d.stats || {});
    })["catch"](function (e) {
      toast(e.message, 'error');
      navigate('/projects');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [id]);
  useEffect(loadProject, [id]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!project) return null;
  var tabs = [{
    key: 'overview',
    label: 'Overview'
  }, {
    key: 'srs',
    label: 'SRS'
  }, {
    key: 'assessments',
    label: 'Assessments'
  }, {
    key: 'tasks',
    label: 'Tasks'
  }, {
    key: 'knowledge',
    label: 'Knowledge'
  }, {
    key: 'coaching',
    label: 'Coaching'
  }, {
    key: 'git',
    label: 'Git'
  }, {
    key: 'deploy',
    label: 'Deploy'
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: function onClick() {
      return navigate('/projects');
    }
  }, "\u2190 Projects")), /*#__PURE__*/React.createElement("h1", null, project.name), /*#__PURE__*/React.createElement("p", null, project.description || 'No description'))), /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, tabs.map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t.key,
      className: "tab ".concat(activeTab === t.key ? 'active' : ''),
      onClick: function onClick() {
        return setActiveTab(t.key);
      }
    }, t.label);
  })), activeTab === 'overview' && /*#__PURE__*/React.createElement(ProjectOverview, {
    project: project,
    members: projectMembers,
    stats: projectStats,
    onUpdate: loadProject
  }), activeTab === 'srs' && /*#__PURE__*/React.createElement(SRSTab, {
    projectId: id
  }), activeTab === 'assessments' && /*#__PURE__*/React.createElement(AssessmentsTab, {
    projectId: id
  }), activeTab === 'tasks' && /*#__PURE__*/React.createElement(TasksTab, {
    projectId: id
  }), activeTab === 'knowledge' && /*#__PURE__*/React.createElement(KnowledgeTab, {
    projectId: id
  }), activeTab === 'coaching' && /*#__PURE__*/React.createElement(CoachingTab, {
    projectId: id
  }), activeTab === 'git' && /*#__PURE__*/React.createElement(GitTab, {
    projectId: id,
    projectName: project.name
  }), activeTab === 'deploy' && /*#__PURE__*/React.createElement(DeployTab, {
    projectId: id,
    project: project
  }));
}
function ProjectOverview(_ref18) {
  var project = _ref18.project,
    members = _ref18.members,
    stats = _ref18.stats,
    onUpdate = _ref18.onUpdate;
  var _useState79 = useState([]),
    _useState80 = _slicedToArray(_useState79, 2),
    activity = _useState80[0],
    setActivity = _useState80[1];
  var toast = useToast();
  useEffect(function () {
    var pid = project.id || project._id;
    api.get('/projects/' + pid + '/activity').then(function (d) {
      return setActivity(d.activities || d.activity || []);
    })["catch"](function () {});
  }, [project]);
  return /*#__PURE__*/React.createElement("div", {
    className: "dashboard-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Project Info")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Name"), /*#__PURE__*/React.createElement("p", null, project.name)), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description"), /*#__PURE__*/React.createElement("p", null, project.description || 'No description')), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Tech Stack"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, (project.tech_stack || []).map(function (t) {
    return /*#__PURE__*/React.createElement("span", {
      key: t,
      className: "tech-tag"
    }, t);
  }), (!project.tech_stack || project.tech_stack.length === 0) && /*#__PURE__*/React.createElement("span", {
    className: "text-muted text-sm"
  }, "No tech stack defined"))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Created"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-muted"
  }, formatDate(project.created_at))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Activity")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, activity.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No activity yet") : /*#__PURE__*/React.createElement("div", {
    className: "activity-list"
  }, activity.slice(0, 10).map(function (a, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "activity-item"
    }, /*#__PURE__*/React.createElement("div", {
      className: "activity-dot"
    }), /*#__PURE__*/React.createElement("div", {
      className: "activity-content"
    }, /*#__PURE__*/React.createElement("div", {
      className: "activity-text"
    }, a.description || a.action), /*#__PURE__*/React.createElement("div", {
      className: "activity-time"
    }, timeAgo(a.created_at || a.timestamp))));
  }))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Members")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, members.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No members added yet") : members.map(function (m, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '8px 0',
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "sidebar-avatar",
      style: {
        width: 32,
        height: 32,
        fontSize: 12
      }
    }, initials(m)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 500
      }
    }, userName(m)), /*#__PURE__*/React.createElement("div", {
      className: "text-muted text-xs"
    }, m.project_role || m.role || 'member')));
  })))));
}

// ============================================================
// SRS Tab
// ============================================================

function SRSTab(_ref19) {
  var projectId = _ref19.projectId;
  var _useState81 = useState([]),
    _useState82 = _slicedToArray(_useState81, 2),
    srsList = _useState82[0],
    setSrsList = _useState82[1];
  var _useState83 = useState(true),
    _useState84 = _slicedToArray(_useState83, 2),
    loading = _useState84[0],
    setLoading = _useState84[1];
  var _useState85 = useState(false),
    _useState86 = _slicedToArray(_useState85, 2),
    showCreate = _useState86[0],
    setShowCreate = _useState86[1];
  var _useState87 = useState(null),
    _useState88 = _slicedToArray(_useState87, 2),
    viewSrs = _useState88[0],
    setViewSrs = _useState88[1];
  var _useState89 = useState(null),
    _useState90 = _slicedToArray(_useState89, 2),
    editSrs = _useState90[0],
    setEditSrs = _useState90[1];
  var toast = useToast();
  var load = function load() {
    setLoading(true);
    api.get('/srs/project/' + projectId).then(function (d) {
      return setSrsList(d.documents || []);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  };
  useEffect(load, [projectId]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (viewSrs) return /*#__PURE__*/React.createElement(SRSViewer, {
    srsId: viewSrs,
    onBack: function onBack() {
      setViewSrs(null);
      load();
    },
    onEdit: function onEdit(id) {
      setViewSrs(null);
      setEditSrs(id);
    }
  });
  if (editSrs) return /*#__PURE__*/React.createElement(SRSEditor, {
    srsId: editSrs,
    projectId: projectId,
    onBack: function onBack() {
      setEditSrs(null);
      load();
    }
  });
  if (showCreate) return /*#__PURE__*/React.createElement(SRSEditor, {
    projectId: projectId,
    onBack: function onBack() {
      setShowCreate(false);
      load();
    }
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "SRS Documents"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowCreate(true);
    }
  }, "+ New SRS")), srsList.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDCDD",
    title: "No SRS documents",
    description: "Create an IEEE 830 compliant Software Requirements Specification.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: function onClick() {
        return setShowCreate(true);
      }
    }, "Create SRS")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Title"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Version"), /*#__PURE__*/React.createElement("th", null, "Updated"), /*#__PURE__*/React.createElement("th", null, "Actions"))), /*#__PURE__*/React.createElement("tbody", null, srsList.map(function (s) {
    return /*#__PURE__*/React.createElement("tr", {
      key: s.id || s._id
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        fontWeight: 500,
        cursor: 'pointer'
      },
      onClick: function onClick() {
        return setViewSrs(s.id || s._id);
      }
    }, s.title), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
      className: "badge badge-".concat(statusBadgeClass(s.status))
    }, (s.status || 'draft').replace(/_/g, ' '))), /*#__PURE__*/React.createElement("td", null, "v", s.version || 1), /*#__PURE__*/React.createElement("td", {
      className: "text-muted text-sm"
    }, formatDate(s.updated_at)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-ghost btn-sm",
      onClick: function onClick() {
        return setViewSrs(s.id || s._id);
      }
    }, "View"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-ghost btn-sm",
      onClick: function onClick() {
        return setEditSrs(s.id || s._id);
      }
    }, "Edit")));
  })))));
}
function SRSEditor(_ref20) {
  var srsId = _ref20.srsId,
    projectId = _ref20.projectId,
    onBack = _ref20.onBack;
  var toast = useToast();
  var _useState91 = useState(!!srsId),
    _useState92 = _slicedToArray(_useState91, 2),
    loading = _useState92[0],
    setLoading = _useState92[1];
  var _useState93 = useState(false),
    _useState94 = _slicedToArray(_useState93, 2),
    saving = _useState94[0],
    setSaving = _useState94[1];
  var _useState95 = useState({
      title: '',
      project_id: projectId,
      introduction: '',
      purpose: '',
      scope: '',
      definitions: '',
      overall_description: '',
      product_perspective: '',
      product_features: '',
      user_characteristics: '',
      constraints: '',
      assumptions_dependencies: '',
      functional_requirements: [{
        id: 'FR-1',
        title: '',
        description: '',
        priority: 'high'
      }],
      non_functional_requirements: [{
        id: 'NFR-1',
        title: '',
        description: '',
        category: 'performance'
      }],
      external_interfaces: '',
      system_requirements: '',
      acceptance_criteria: [{
        id: 'AC-1',
        description: '',
        condition: ''
      }]
    }),
    _useState96 = _slicedToArray(_useState95, 2),
    form = _useState96[0],
    setForm = _useState96[1];
  useEffect(function () {
    if (srsId) {
      api.get('/srs/' + srsId).then(function (d) {
        var s = d.document || d.srs || d;
        setForm({
          title: s.title || '',
          project_id: s.project_id || projectId,
          introduction: s.introduction || '',
          purpose: s.purpose || '',
          scope: s.scope || '',
          definitions: s.definitions || '',
          overall_description: s.overall_description || '',
          product_perspective: s.product_perspective || '',
          product_features: s.product_features || '',
          user_characteristics: s.user_characteristics || '',
          constraints: s.constraints || '',
          assumptions_dependencies: s.assumptions_dependencies || '',
          functional_requirements: s.functional_requirements && s.functional_requirements.length > 0 ? s.functional_requirements : [{
            id: 'FR-1',
            title: '',
            description: '',
            priority: 'high'
          }],
          non_functional_requirements: s.non_functional_requirements && s.non_functional_requirements.length > 0 ? s.non_functional_requirements : [{
            id: 'NFR-1',
            title: '',
            description: '',
            category: 'performance'
          }],
          external_interfaces: s.external_interfaces || '',
          system_requirements: s.system_requirements || '',
          acceptance_criteria: s.acceptance_criteria && s.acceptance_criteria.length > 0 ? s.acceptance_criteria : [{
            id: 'AC-1',
            description: '',
            condition: ''
          }]
        });
      })["catch"](function (e) {
        return toast(e.message, 'error');
      })["finally"](function () {
        return setLoading(false);
      });
    }
  }, [srsId]);
  var set = function set(k, v) {
    return setForm(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, k, v));
    });
  };
  var addFR = function addFR() {
    var next = form.functional_requirements.length + 1;
    set('functional_requirements', [].concat(_toConsumableArray(form.functional_requirements), [{
      id: 'FR-' + next,
      title: '',
      description: '',
      priority: 'medium'
    }]));
  };
  var removeFR = function removeFR(idx) {
    return set('functional_requirements', form.functional_requirements.filter(function (_, i) {
      return i !== idx;
    }));
  };
  var updateFR = function updateFR(idx, field, val) {
    var updated = _toConsumableArray(form.functional_requirements);
    updated[idx] = _objectSpread(_objectSpread({}, updated[idx]), {}, _defineProperty({}, field, val));
    set('functional_requirements', updated);
  };
  var addNFR = function addNFR() {
    var next = form.non_functional_requirements.length + 1;
    set('non_functional_requirements', [].concat(_toConsumableArray(form.non_functional_requirements), [{
      id: 'NFR-' + next,
      title: '',
      description: '',
      category: 'performance'
    }]));
  };
  var removeNFR = function removeNFR(idx) {
    return set('non_functional_requirements', form.non_functional_requirements.filter(function (_, i) {
      return i !== idx;
    }));
  };
  var updateNFR = function updateNFR(idx, field, val) {
    var updated = _toConsumableArray(form.non_functional_requirements);
    updated[idx] = _objectSpread(_objectSpread({}, updated[idx]), {}, _defineProperty({}, field, val));
    set('non_functional_requirements', updated);
  };
  var addAC = function addAC() {
    var next = form.acceptance_criteria.length + 1;
    set('acceptance_criteria', [].concat(_toConsumableArray(form.acceptance_criteria), [{
      id: 'AC-' + next,
      description: '',
      condition: ''
    }]));
  };
  var removeAC = function removeAC(idx) {
    return set('acceptance_criteria', form.acceptance_criteria.filter(function (_, i) {
      return i !== idx;
    }));
  };
  var updateAC = function updateAC(idx, field, val) {
    var updated = _toConsumableArray(form.acceptance_criteria);
    updated[idx] = _objectSpread(_objectSpread({}, updated[idx]), {}, _defineProperty({}, field, val));
    set('acceptance_criteria', updated);
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref21 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1() {
      var _t7;
      return _regenerator().w(function (_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            if (form.title) {
              _context1.n = 1;
              break;
            }
            return _context1.a(2, toast('Title is required', 'warning'));
          case 1:
            setSaving(true);
            _context1.p = 2;
            if (!srsId) {
              _context1.n = 4;
              break;
            }
            _context1.n = 3;
            return api.put('/srs/' + srsId, form);
          case 3:
            toast('SRS updated!', 'success');
            _context1.n = 6;
            break;
          case 4:
            _context1.n = 5;
            return api.post('/srs', form);
          case 5:
            toast('SRS created!', 'success');
          case 6:
            onBack();
            _context1.n = 8;
            break;
          case 7:
            _context1.p = 7;
            _t7 = _context1.v;
            toast(_t7.message, 'error');
          case 8:
            _context1.p = 8;
            setSaving(false);
            return _context1.f(8);
          case 9:
            return _context1.a(2);
        }
      }, _callee1, null, [[2, 7, 8, 9]]);
    }));
    return function handleSave() {
      return _ref21.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to SRS List"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20
    }
  }, srsId ? 'Edit SRS Document' : 'Create SRS Document')), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'Saving...' : 'Save Document')), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Document Title ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Software Requirements Specification for...",
    value: form.title,
    onChange: function onChange(e) {
      return set('title', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontFamily: 'var(--font-heading)',
      margin: '24px 0 16px',
      paddingBottom: 8,
      borderBottom: '2px solid var(--primary)'
    }
  }, "1. Introduction"), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Introduction"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Overview of the document...",
    value: form.introduction,
    onChange: function onChange(e) {
      return set('introduction', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Purpose"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Purpose of this SRS...",
    value: form.purpose,
    onChange: function onChange(e) {
      return set('purpose', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Scope"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Scope of the software...",
    value: form.scope,
    onChange: function onChange(e) {
      return set('scope', e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Definitions, Acronyms, Abbreviations"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Define key terms...",
    value: form.definitions,
    onChange: function onChange(e) {
      return set('definitions', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontFamily: 'var(--font-heading)',
      margin: '24px 0 16px',
      paddingBottom: 8,
      borderBottom: '2px solid var(--primary)'
    }
  }, "2. Overall Description"), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Overall Description"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "General description of the product...",
    value: form.overall_description,
    onChange: function onChange(e) {
      return set('overall_description', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Product Perspective"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "How the product fits in the larger system...",
    value: form.product_perspective,
    onChange: function onChange(e) {
      return set('product_perspective', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Product Features"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "High-level summary of features...",
    value: form.product_features,
    onChange: function onChange(e) {
      return set('product_features', e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "User Characteristics"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe the target users...",
    value: form.user_characteristics,
    onChange: function onChange(e) {
      return set('user_characteristics', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Constraints"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Limitations and constraints...",
    value: form.constraints,
    onChange: function onChange(e) {
      return set('constraints', e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assumptions & Dependencies"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Assumptions made and external dependencies...",
    value: form.assumptions_dependencies,
    onChange: function onChange(e) {
      return set('assumptions_dependencies', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontFamily: 'var(--font-heading)',
      margin: '24px 0 16px',
      paddingBottom: 8,
      borderBottom: '2px solid var(--primary)'
    }
  }, "3. Functional Requirements"), /*#__PURE__*/React.createElement("div", {
    className: "dynamic-list"
  }, form.functional_requirements.map(function (fr, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "dynamic-list-item",
      style: {
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: 16,
        background: 'var(--light)',
        borderRadius: 8,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("strong", {
      style: {
        fontSize: 13,
        color: 'var(--primary)'
      }
    }, "FR-", idx + 1), form.functional_requirements.length > 1 && /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return removeFR(idx);
      }
    }, "\xD7")), /*#__PURE__*/React.createElement("div", {
      className: "form-row",
      style: {
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      className: "form-input",
      placeholder: "Requirement title",
      value: fr.title,
      onChange: function onChange(e) {
        return updateFR(idx, 'title', e.target.value);
      }
    }), /*#__PURE__*/React.createElement("select", {
      className: "form-select",
      value: fr.priority,
      onChange: function onChange(e) {
        return updateFR(idx, 'priority', e.target.value);
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: "low"
    }, "Low Priority"), /*#__PURE__*/React.createElement("option", {
      value: "medium"
    }, "Medium Priority"), /*#__PURE__*/React.createElement("option", {
      value: "high"
    }, "High Priority"), /*#__PURE__*/React.createElement("option", {
      value: "critical"
    }, "Critical"))), /*#__PURE__*/React.createElement("textarea", {
      className: "form-textarea",
      style: {
        minHeight: 60
      },
      placeholder: "Detailed description of this requirement...",
      value: fr.description,
      onChange: function onChange(e) {
        return updateFR(idx, 'description', e.target.value);
      }
    }));
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn-add-item",
    onClick: addFR
  }, "+ Add Functional Requirement")), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontFamily: 'var(--font-heading)',
      margin: '24px 0 16px',
      paddingBottom: 8,
      borderBottom: '2px solid var(--primary)'
    }
  }, "4. Non-Functional Requirements"), /*#__PURE__*/React.createElement("div", {
    className: "dynamic-list"
  }, form.non_functional_requirements.map(function (nfr, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "dynamic-list-item",
      style: {
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: 16,
        background: 'var(--light)',
        borderRadius: 8,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("strong", {
      style: {
        fontSize: 13,
        color: 'var(--info)'
      }
    }, "NFR-", idx + 1), form.non_functional_requirements.length > 1 && /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return removeNFR(idx);
      }
    }, "\xD7")), /*#__PURE__*/React.createElement("div", {
      className: "form-row",
      style: {
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      className: "form-input",
      placeholder: "Requirement title",
      value: nfr.title,
      onChange: function onChange(e) {
        return updateNFR(idx, 'title', e.target.value);
      }
    }), /*#__PURE__*/React.createElement("select", {
      className: "form-select",
      value: nfr.category,
      onChange: function onChange(e) {
        return updateNFR(idx, 'category', e.target.value);
      }
    }, /*#__PURE__*/React.createElement("option", {
      value: "performance"
    }, "Performance"), /*#__PURE__*/React.createElement("option", {
      value: "security"
    }, "Security"), /*#__PURE__*/React.createElement("option", {
      value: "usability"
    }, "Usability"), /*#__PURE__*/React.createElement("option", {
      value: "reliability"
    }, "Reliability"), /*#__PURE__*/React.createElement("option", {
      value: "scalability"
    }, "Scalability"), /*#__PURE__*/React.createElement("option", {
      value: "maintainability"
    }, "Maintainability"))), /*#__PURE__*/React.createElement("textarea", {
      className: "form-textarea",
      style: {
        minHeight: 60
      },
      placeholder: "Detailed description...",
      value: nfr.description,
      onChange: function onChange(e) {
        return updateNFR(idx, 'description', e.target.value);
      }
    }));
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn-add-item",
    onClick: addNFR
  }, "+ Add Non-Functional Requirement")), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontFamily: 'var(--font-heading)',
      margin: '24px 0 16px',
      paddingBottom: 8,
      borderBottom: '2px solid var(--primary)'
    }
  }, "5. Interface & System Requirements"), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "External Interfaces"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "External interface requirements...",
    value: form.external_interfaces,
    onChange: function onChange(e) {
      return set('external_interfaces', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "System Requirements"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Hardware, software and other system requirements...",
    value: form.system_requirements,
    onChange: function onChange(e) {
      return set('system_requirements', e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 16,
      fontFamily: 'var(--font-heading)',
      margin: '24px 0 16px',
      paddingBottom: 8,
      borderBottom: '2px solid var(--primary)'
    }
  }, "6. Acceptance Criteria"), /*#__PURE__*/React.createElement("div", {
    className: "dynamic-list"
  }, form.acceptance_criteria.map(function (ac, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "dynamic-list-item",
      style: {
        flexDirection: 'column',
        alignItems: 'stretch',
        padding: 16,
        background: 'var(--light)',
        borderRadius: 8,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("strong", {
      style: {
        fontSize: 13,
        color: 'var(--success)'
      }
    }, "AC-", idx + 1), form.acceptance_criteria.length > 1 && /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return removeAC(idx);
      }
    }, "\xD7")), /*#__PURE__*/React.createElement("input", {
      className: "form-input",
      style: {
        marginBottom: 8
      },
      placeholder: "Acceptance criteria description",
      value: ac.description,
      onChange: function onChange(e) {
        return updateAC(idx, 'description', e.target.value);
      }
    }), /*#__PURE__*/React.createElement("input", {
      className: "form-input",
      placeholder: "Pass condition",
      value: ac.condition,
      onChange: function onChange(e) {
        return updateAC(idx, 'condition', e.target.value);
      }
    }));
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn-add-item",
    onClick: addAC
  }, "+ Add Acceptance Criteria")))));
}
function SRSViewer(_ref22) {
  var srsId = _ref22.srsId,
    onBack = _ref22.onBack,
    onEdit = _ref22.onEdit;
  var _useState97 = useState(null),
    _useState98 = _slicedToArray(_useState97, 2),
    srs = _useState98[0],
    setSrs = _useState98[1];
  var _useState99 = useState(true),
    _useState100 = _slicedToArray(_useState99, 2),
    loading = _useState100[0],
    setLoading = _useState100[1];
  var toast = useToast();
  useEffect(function () {
    api.get('/srs/' + srsId).then(function (d) {
      var doc = d.document || d.srs || d;
      if (d.revisions) doc.revisions = d.revisions;
      setSrs(doc);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [srsId]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!srs) return null;
  var exportSrs = function exportSrs() {
    window.open(API_BASE + '/srs/' + srsId + '/export', '_blank');
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to SRS List"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20
    }
  }, srs.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-".concat(statusBadgeClass(srs.status))
  }, (srs.status || 'draft').replace(/_/g, ' ')), /*#__PURE__*/React.createElement("span", {
    className: "badge badge-secondary"
  }, "v", srs.version || 1))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: exportSrs
  }, "Export"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return onEdit(srsId);
    }
  }, "Edit"))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body srs-doc"
  }, srs.introduction && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "1. Introduction"), /*#__PURE__*/React.createElement("p", null, srs.introduction), srs.purpose && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "1.1 Purpose"), /*#__PURE__*/React.createElement("p", null, srs.purpose)), srs.scope && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "1.2 Scope"), /*#__PURE__*/React.createElement("p", null, srs.scope)), srs.definitions && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "1.3 Definitions"), /*#__PURE__*/React.createElement("p", null, srs.definitions))), (srs.overall_description || srs.product_perspective || srs.product_features) && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "2. Overall Description"), srs.overall_description && /*#__PURE__*/React.createElement("p", null, srs.overall_description), srs.product_perspective && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "2.1 Product Perspective"), /*#__PURE__*/React.createElement("p", null, srs.product_perspective)), srs.product_features && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "2.2 Product Features"), /*#__PURE__*/React.createElement("p", null, srs.product_features)), srs.user_characteristics && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "2.3 User Characteristics"), /*#__PURE__*/React.createElement("p", null, srs.user_characteristics)), srs.constraints && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "2.4 Constraints"), /*#__PURE__*/React.createElement("p", null, srs.constraints)), srs.assumptions_dependencies && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "2.5 Assumptions & Dependencies"), /*#__PURE__*/React.createElement("p", null, srs.assumptions_dependencies))), srs.functional_requirements && srs.functional_requirements.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "3. Functional Requirements"), srs.functional_requirements.map(function (fr, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "srs-req-item"
    }, /*#__PURE__*/React.createElement("strong", null, fr.id || 'FR-' + (i + 1), ": ", fr.title, " ", /*#__PURE__*/React.createElement("span", {
      className: "badge badge-sm badge-".concat(fr.priority === 'critical' || fr.priority === 'high' ? 'danger' : fr.priority === 'medium' ? 'warning' : 'info')
    }, fr.priority)), /*#__PURE__*/React.createElement("p", null, fr.description));
  })), srs.non_functional_requirements && srs.non_functional_requirements.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "4. Non-Functional Requirements"), srs.non_functional_requirements.map(function (nfr, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "srs-req-item",
      style: {
        borderLeftColor: 'var(--info)'
      }
    }, /*#__PURE__*/React.createElement("strong", null, nfr.id || 'NFR-' + (i + 1), ": ", nfr.title, " ", /*#__PURE__*/React.createElement("span", {
      className: "badge badge-sm badge-info"
    }, nfr.category)), /*#__PURE__*/React.createElement("p", null, nfr.description));
  })), (srs.external_interfaces || srs.system_requirements) && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "5. Interface & System Requirements"), srs.external_interfaces && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "5.1 External Interfaces"), /*#__PURE__*/React.createElement("p", null, srs.external_interfaces)), srs.system_requirements && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "5.2 System Requirements"), /*#__PURE__*/React.createElement("p", null, srs.system_requirements))), srs.acceptance_criteria && srs.acceptance_criteria.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "6. Acceptance Criteria"), srs.acceptance_criteria.map(function (ac, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "srs-req-item",
      style: {
        borderLeftColor: 'var(--success)'
      }
    }, /*#__PURE__*/React.createElement("strong", null, ac.id || 'AC-' + (i + 1)), /*#__PURE__*/React.createElement("p", null, ac.description, ac.condition ? ' | Condition: ' + ac.condition : ''));
  })), srs.revisions && srs.revisions.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "Revision History"), /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Version"), /*#__PURE__*/React.createElement("th", null, "Date"), /*#__PURE__*/React.createElement("th", null, "Changes"))), /*#__PURE__*/React.createElement("tbody", null, srs.revisions.map(function (r, i) {
    return /*#__PURE__*/React.createElement("tr", {
      key: i
    }, /*#__PURE__*/React.createElement("td", null, "v", r.version), /*#__PURE__*/React.createElement("td", null, formatDate(r.created_at)), /*#__PURE__*/React.createElement("td", null, r.changes || r.description || 'Updated'));
  }))))))));
}

// ============================================================
// Assessments Tab
// ============================================================

function AssessmentComparison(_ref23) {
  var id1 = _ref23.id1,
    id2 = _ref23.id2,
    onBack = _ref23.onBack;
  var _useState101 = useState(null),
    _useState102 = _slicedToArray(_useState101, 2),
    data = _useState102[0],
    setData = _useState102[1];
  var _useState103 = useState(true),
    _useState104 = _slicedToArray(_useState103, 2),
    loading = _useState104[0],
    setLoading = _useState104[1];
  var toast = useToast();
  useEffect(function () {
    api.get('/assessments/compare/' + id1 + '/' + id2).then(function (d) {
      return setData(d.comparison);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [id1, id2]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!data) return null;
  var deltaColor = function deltaColor(d) {
    return d > 0 ? 'var(--success)' : d < 0 ? 'var(--danger)' : 'var(--text-muted)';
  };
  var deltaSign = function deltaSign(d) {
    return d > 0 ? '+' : '';
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to Assessments"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20,
      marginBottom: 20
    }
  }, "Assessment Comparison"), /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 40,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)',
      marginBottom: 4
    }
  }, "BEFORE"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      fontFamily: 'var(--font-heading)',
      fontWeight: 700,
      color: parseFloat(data.before.score) >= 70 ? 'var(--success)' : 'var(--danger)'
    }
  }, Math.round(parseFloat(data.before.score) || 0)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, data.before.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-muted)'
    }
  }, formatDate(data.before.date))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 40,
      fontFamily: 'var(--font-heading)',
      fontWeight: 700,
      color: deltaColor(data.overall_delta)
    }
  }, deltaSign(data.overall_delta), Math.round(data.overall_delta)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, "CHANGE")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)',
      marginBottom: 4
    }
  }, "AFTER"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 32,
      fontFamily: 'var(--font-heading)',
      fontWeight: 700,
      color: parseFloat(data.after.score) >= 70 ? 'var(--success)' : 'var(--danger)'
    }
  }, Math.round(parseFloat(data.after.score) || 0)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-muted)'
    }
  }, data.after.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-muted)'
    }
  }, formatDate(data.after.date))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-success"
  }, data.summary.improved, " improved"), /*#__PURE__*/React.createElement("span", {
    className: "badge badge-danger"
  }, data.summary.declined, " declined"), /*#__PURE__*/React.createElement("span", {
    className: "badge badge-secondary"
  }, data.summary.unchanged, " unchanged")), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Criterion"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: 'center'
    }
  }, "Before"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: 'center'
    }
  }, "After"), /*#__PURE__*/React.createElement("th", {
    style: {
      textAlign: 'center'
    }
  }, "Change"))), /*#__PURE__*/React.createElement("tbody", null, data.criteria.map(function (c, i) {
    return /*#__PURE__*/React.createElement("tr", {
      key: i
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        fontWeight: 500
      }
    }, c.name), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: 'center',
        color: c.before !== null ? c.before >= 70 ? 'var(--success)' : c.before >= 40 ? 'var(--warning)' : 'var(--danger)' : 'var(--text-muted)'
      }
    }, c.before !== null ? c.before + '%' : 'N/A'), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: 'center',
        color: c.after !== null ? c.after >= 70 ? 'var(--success)' : c.after >= 40 ? 'var(--warning)' : 'var(--danger)' : 'var(--text-muted)'
      }
    }, c.after !== null ? c.after + '%' : 'N/A'), /*#__PURE__*/React.createElement("td", {
      style: {
        textAlign: 'center',
        fontWeight: 700,
        color: c.delta !== null ? deltaColor(c.delta) : 'var(--text-muted)'
      }
    }, c.delta !== null ? "".concat(deltaSign(c.delta)).concat(c.delta) : 'N/A'));
  })))))));
}
function AssessmentsTab(_ref24) {
  var projectId = _ref24.projectId;
  var _useState105 = useState([]),
    _useState106 = _slicedToArray(_useState105, 2),
    assessments = _useState106[0],
    setAssessments = _useState106[1];
  var _useState107 = useState(true),
    _useState108 = _slicedToArray(_useState107, 2),
    loading = _useState108[0],
    setLoading = _useState108[1];
  var _useState109 = useState(false),
    _useState110 = _slicedToArray(_useState109, 2),
    showCreate = _useState110[0],
    setShowCreate = _useState110[1];
  var _useState111 = useState(null),
    _useState112 = _slicedToArray(_useState111, 2),
    viewId = _useState112[0],
    setViewId = _useState112[1];
  var _useState113 = useState(null),
    _useState114 = _slicedToArray(_useState113, 2),
    summary = _useState114[0],
    setSummary = _useState114[1];
  var _useState115 = useState(null),
    _useState116 = _slicedToArray(_useState115, 2),
    compareIds = _useState116[0],
    setCompareIds = _useState116[1];
  var _useState117 = useState([]),
    _useState118 = _slicedToArray(_useState117, 2),
    selectedForCompare = _useState118[0],
    setSelectedForCompare = _useState118[1];
  var _useState119 = useState(false),
    _useState120 = _slicedToArray(_useState119, 2),
    autoAnalyzing = _useState120[0],
    setAutoAnalyzing = _useState120[1];
  var _useState121 = useState(null),
    _useState122 = _slicedToArray(_useState121, 2),
    autoResult = _useState122[0],
    setAutoResult = _useState122[1];
  var _useState123 = useState(false),
    _useState124 = _slicedToArray(_useState123, 2),
    showAutoDetail = _useState124[0],
    setShowAutoDetail = _useState124[1];
  var toast = useToast();
  var toggleCompare = function toggleCompare(id) {
    setSelectedForCompare(function (prev) {
      if (prev.includes(id)) return prev.filter(function (x) {
        return x !== id;
      });
      if (prev.length >= 2) return [prev[1], id]; // Replace oldest selection
      return [].concat(_toConsumableArray(prev), [id]);
    });
  };
  var load = function load() {
    setLoading(true);
    api.get('/assessments/project/' + projectId).then(function (d) {
      return setAssessments(d.assessments || []);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
    api.get('/assessments/project/' + projectId + '/summary').then(function (d) {
      return setSummary(d.summary);
    })["catch"](function () {});
    // Load latest auto quality score
    api.get('/quality/project/' + projectId + '/score').then(function (d) {
      if (d.score !== null) setAutoResult(d);
    })["catch"](function () {});
  };
  useEffect(load, [projectId]);
  var runAutoAssess = /*#__PURE__*/function () {
    var _ref25 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
      var data, _t8;
      return _regenerator().w(function (_context10) {
        while (1) switch (_context10.p = _context10.n) {
          case 0:
            setAutoAnalyzing(true);
            _context10.p = 1;
            _context10.n = 2;
            return api.post('/quality/analyze', {
              project_id: projectId
            });
          case 2:
            data = _context10.v;
            setAutoResult({
              score: data.result.score,
              belt: data.result.belt,
              criteria: data.result.checks,
              coachPlan: data.result.coachPlan,
              categories: data.result.categories
            });
            toast('Auto quality assessment complete!', 'success');
            load();
            _context10.n = 4;
            break;
          case 3:
            _context10.p = 3;
            _t8 = _context10.v;
            toast(_t8.message, 'error');
          case 4:
            _context10.p = 4;
            setAutoAnalyzing(false);
            return _context10.f(4);
          case 5:
            return _context10.a(2);
        }
      }, _callee10, null, [[1, 3, 4, 5]]);
    }));
    return function runAutoAssess() {
      return _ref25.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (compareIds) return /*#__PURE__*/React.createElement(AssessmentComparison, {
    id1: compareIds[0],
    id2: compareIds[1],
    onBack: function onBack() {
      setCompareIds(null);
      setSelectedForCompare([]);
    }
  });
  if (viewId) return /*#__PURE__*/React.createElement(AssessmentDetail, {
    assessmentId: viewId,
    onBack: function onBack() {
      setViewId(null);
      load();
    }
  });
  if (showCreate) return /*#__PURE__*/React.createElement(CreateAssessment, {
    projectId: projectId,
    onBack: function onBack() {
      setShowCreate(false);
      load();
    }
  });
  if (showAutoDetail && autoResult) return /*#__PURE__*/React.createElement(AutoQualityDetail, {
    result: autoResult,
    onBack: function onBack() {
      return setShowAutoDetail(false);
    }
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Assessments"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, selectedForCompare.length === 2 && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setCompareIds(selectedForCompare);
    }
  }, "Compare Selected"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-sm",
    style: {
      background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
      color: '#fff',
      border: 'none'
    },
    onClick: runAutoAssess,
    disabled: autoAnalyzing
  }, autoAnalyzing ? 'Analyzing...' : "\u2699 Auto-Assess"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowCreate(true);
    }
  }, "+ New Assessment"))), autoResult && autoResult.belt && /*#__PURE__*/React.createElement("div", {
    className: "card mb-4",
    style: {
      background: 'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.08))',
      border: '1px solid rgba(99,102,241,0.2)',
      cursor: 'pointer'
    },
    onClick: function onClick() {
      return setShowAutoDetail(true);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 32
    }
  }, autoResult.belt.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 18,
      color: autoResult.belt.color
    }
  }, autoResult.belt.label, " \u2014 ", Math.round(autoResult.score), "%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, "Automated Quality Grade \xB7 ", autoResult.belt.title))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'right',
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, autoResult.criteria ? "".concat(autoResult.criteria.filter(function (c) {
    return c.pass;
  }).length, "/").concat(autoResult.criteria.length, " checks passed") : ''), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-muted)',
      fontSize: 18
    }
  }, "\u203A")))), summary && /*#__PURE__*/React.createElement("div", {
    className: "assessment-health-dashboard mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-cards"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-score ".concat(summary.overall_health >= 70 ? 'pass' : summary.overall_health >= 50 ? 'warning' : 'fail')
  }, Math.round(summary.overall_health)), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Overall Health")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, summary.coverage_percent, "%"), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, summary.assessments_completed, "/", summary.assessments_total, " Assessments")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, summary.total_findings), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Total Findings")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric",
    style: {
      color: summary.total_blockers > 0 ? 'var(--danger)' : 'var(--success)'
    }
  }, summary.total_blockers), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Blockers"))), summary.missing_assessments.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "health-missing"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-sm text-muted"
  }, "Missing: "), summary.missing_assessments.map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t,
      className: "badge badge-secondary",
      style: {
        cursor: 'pointer',
        marginRight: 4
      },
      onClick: function onClick() {
        setShowCreate(true);
      }
    }, ASSESSMENT_LABELS[t] || t);
  }))), assessments.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDCCA",
    title: "No assessments",
    description: "Run code quality, security, or other assessments.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: function onClick() {
        return setShowCreate(true);
      }
    }, "Create Assessment")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      width: 30
    }
  }), /*#__PURE__*/React.createElement("th", null, "Title"), /*#__PURE__*/React.createElement("th", null, "Type"), /*#__PURE__*/React.createElement("th", null, "Score"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Date"), /*#__PURE__*/React.createElement("th", null))), /*#__PURE__*/React.createElement("tbody", null, assessments.map(function (a) {
    var score = a.overall_score || a.score || 0;
    var isAuto = a.type === 'automated';
    var belt = isAuto ? getBeltForScore(score) : null;
    return /*#__PURE__*/React.createElement("tr", {
      key: a.id || a._id,
      style: isAuto ? {
        background: 'rgba(99,102,241,0.04)'
      } : undefined
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        width: 30
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: selectedForCompare.includes(a.id),
      onChange: function onChange() {
        return toggleCompare(a.id);
      }
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        fontWeight: 500,
        cursor: 'pointer'
      },
      onClick: function onClick() {
        return setViewId(a.id || a._id);
      }
    }, isAuto && belt ? /*#__PURE__*/React.createElement("span", {
      style: {
        marginRight: 6
      }
    }, belt.icon) : null, a.title), /*#__PURE__*/React.createElement("td", null, isAuto ? /*#__PURE__*/React.createElement("span", {
      className: "badge",
      style: {
        background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
        color: '#fff'
      }
    }, "Auto Quality") : /*#__PURE__*/React.createElement("span", {
      className: "badge badge-info"
    }, ASSESSMENT_LABELS[a.type] || a.type)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        color: score >= 70 ? 'var(--success)' : score >= 50 ? 'var(--warning)' : 'var(--danger)'
      }
    }, score, "%"), isAuto && belt ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        marginLeft: 4,
        color: belt.color
      }
    }, belt.label) : null), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
      className: "badge badge-".concat(statusBadgeClass(a.status))
    }, (a.status || 'draft').replace(/_/g, ' '))), /*#__PURE__*/React.createElement("td", {
      className: "text-muted text-sm"
    }, formatDate(a.created_at)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-ghost btn-sm",
      onClick: function onClick() {
        return setViewId(a.id || a._id);
      }
    }, "View")));
  })))));
}
function AutoQualityDetail(_ref26) {
  var result = _ref26.result,
    onBack = _ref26.onBack;
  var checks = result.criteria || [];
  var categories = {};
  checks.forEach(function (c) {
    if (!categories[c.category]) categories[c.category] = [];
    categories[c.category].push(c);
  });
  var coachPlan = result.coachPlan || {};
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to Assessments"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginTop: 12,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 48
    }
  }, result.belt.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 24,
      margin: 0,
      color: result.belt.color
    }
  }, result.belt.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)'
    }
  }, result.belt.title, " \u2014 ", Math.round(result.score), "% quality score"))), Object.entries(categories).map(function (_ref27) {
    var _ref28 = _slicedToArray(_ref27, 2),
      cat = _ref28[0],
      catChecks = _ref28[1];
    var passed = catChecks.filter(function (c) {
      return c.pass;
    }).length;
    return /*#__PURE__*/React.createElement("div", {
      key: cat,
      className: "card mb-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "card-body"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("h4", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-heading)',
        fontSize: 15
      }
    }, cat), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: passed === catChecks.length ? 'var(--success)' : passed > 0 ? 'var(--warning)' : 'var(--danger)'
      }
    }, passed, "/", catChecks.length, " passed")), catChecks.map(function (c) {
      return /*#__PURE__*/React.createElement("div", {
        key: c.name,
        style: {
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
          padding: '8px 0',
          borderBottom: '1px solid var(--border)'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 16,
          marginTop: 2
        }
      }, c.pass ? "\u2705" : "\u274C"), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontWeight: 500,
          fontSize: 14
        }
      }, c.what || c.name), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: 'var(--text-muted)',
          marginTop: 2
        }
      }, c.detail), !c.pass && c.how && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          color: '#6366f1',
          marginTop: 4,
          fontStyle: 'italic'
        }
      }, "Fix: ", c.how)), /*#__PURE__*/React.createElement("span", {
        className: "badge",
        style: {
          fontSize: 11,
          background: c.pass ? 'var(--success)' : 'var(--border)',
          color: c.pass ? '#fff' : 'var(--text-muted)'
        }
      }, c.weight, "pt"));
    })));
  }), coachPlan && (coachPlan.quickWins || coachPlan.highImpact) && /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 15,
      marginBottom: 12
    }
  }, "Coach Plan"), coachPlan.quickWins && coachPlan.quickWins.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      color: 'var(--success)',
      marginBottom: 8
    }
  }, "Quick Wins"), coachPlan.quickWins.map(function (q, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        fontSize: 13,
        padding: '4px 0',
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--success)'
      }
    }, "\u25B6"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "[", q.category, "]"), " ", q.action));
  })), coachPlan.highImpact && coachPlan.highImpact.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      color: 'var(--warning)',
      marginBottom: 8
    }
  }, "High Impact"), coachPlan.highImpact.map(function (h, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        fontSize: 13,
        padding: '4px 0',
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--warning)'
      }
    }, "\u25B6"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "[", h.category, "]"), " ", h.action, " (", h.impact, "pt)"));
  })), coachPlan.trainingPlan && coachPlan.trainingPlan.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      color: '#6366f1',
      marginBottom: 8
    }
  }, "Training Focus"), coachPlan.trainingPlan.map(function (t, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        fontSize: 13,
        padding: '4px 0'
      }
    }, /*#__PURE__*/React.createElement("strong", null, t.category), " (", t.score, "%) \u2014 Focus on: ", t.focus.join(', '));
  })))));
}
function CreateAssessment(_ref29) {
  var projectId = _ref29.projectId,
    onBack = _ref29.onBack;
  var _useState125 = useState('code_quality'),
    _useState126 = _slicedToArray(_useState125, 2),
    type = _useState126[0],
    setType = _useState126[1];
  var _useState127 = useState(''),
    _useState128 = _slicedToArray(_useState127, 2),
    title = _useState128[0],
    setTitle = _useState128[1];
  var _useState129 = useState(false),
    _useState130 = _slicedToArray(_useState129, 2),
    saving = _useState130[0],
    setSaving = _useState130[1];
  var toast = useToast();
  var handleCreate = /*#__PURE__*/function () {
    var _ref30 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
      var _t9;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            if (title) {
              _context11.n = 1;
              break;
            }
            return _context11.a(2, toast('Title is required', 'warning'));
          case 1:
            setSaving(true);
            _context11.p = 2;
            _context11.n = 3;
            return api.post('/assessments', {
              project_id: projectId,
              type: type,
              title: title,
              use_template: true
            });
          case 3:
            toast('Assessment created!', 'success');
            onBack();
            _context11.n = 5;
            break;
          case 4:
            _context11.p = 4;
            _t9 = _context11.v;
            toast(_t9.message, 'error');
          case 5:
            _context11.p = 5;
            setSaving(false);
            return _context11.f(5);
          case 6:
            return _context11.a(2);
        }
      }, _callee11, null, [[2, 4, 5, 6]]);
    }));
    return function handleCreate() {
      return _ref30.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to Assessments"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20,
      marginBottom: 20
    }
  }, "Create Assessment"), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assessment Title ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "e.g. Sprint 5 Code Quality Review",
    value: title,
    onChange: function onChange(e) {
      return setTitle(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assessment Type"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: type,
    onChange: function onChange(e) {
      return setType(e.target.value);
    }
  }, ASSESSMENT_TYPES.map(function (t) {
    return /*#__PURE__*/React.createElement("option", {
      key: t,
      value: t
    }, ASSESSMENT_LABELS[t]);
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-hint"
  }, "Template criteria will be loaded automatically based on the type.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    onClick: onBack
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: handleCreate,
    disabled: saving
  }, saving ? 'Creating...' : 'Create Assessment')))));
}
function AssessmentDetail(_ref31) {
  var assessmentId = _ref31.assessmentId,
    onBack = _ref31.onBack;
  var _useState131 = useState(null),
    _useState132 = _slicedToArray(_useState131, 2),
    assessment = _useState132[0],
    setAssessment = _useState132[1];
  var _useState133 = useState(true),
    _useState134 = _slicedToArray(_useState133, 2),
    loading = _useState134[0],
    setLoading = _useState134[1];
  var _useState135 = useState(false),
    _useState136 = _slicedToArray(_useState135, 2),
    editing = _useState136[0],
    setEditing = _useState136[1];
  var _useState137 = useState([]),
    _useState138 = _slicedToArray(_useState137, 2),
    criteria = _useState138[0],
    setCriteria = _useState138[1];
  var _useState139 = useState([]),
    _useState140 = _slicedToArray(_useState139, 2),
    findings = _useState140[0],
    setFindings = _useState140[1];
  var _useState141 = useState([]),
    _useState142 = _slicedToArray(_useState141, 2),
    recommendations = _useState142[0],
    setRecommendations = _useState142[1];
  var _useState143 = useState([]),
    _useState144 = _slicedToArray(_useState143, 2),
    blockers = _useState144[0],
    setBlockers = _useState144[1];
  var _useState145 = useState(''),
    _useState146 = _slicedToArray(_useState145, 2),
    newFinding = _useState146[0],
    setNewFinding = _useState146[1];
  var _useState147 = useState('medium'),
    _useState148 = _slicedToArray(_useState147, 2),
    newFindingSeverity = _useState148[0],
    setNewFindingSeverity = _useState148[1];
  var _useState149 = useState(''),
    _useState150 = _slicedToArray(_useState149, 2),
    newRec = _useState150[0],
    setNewRec = _useState150[1];
  var _useState151 = useState(''),
    _useState152 = _slicedToArray(_useState151, 2),
    newBlocker = _useState152[0],
    setNewBlocker = _useState152[1];
  var _useState153 = useState(false),
    _useState154 = _slicedToArray(_useState153, 2),
    saving = _useState154[0],
    setSaving = _useState154[1];
  var toast = useToast();
  useEffect(function () {
    api.get('/assessments/' + assessmentId).then(function (d) {
      var a = d.assessment || d;
      setAssessment(a);
      setCriteria(a.criteria || []);
      setFindings(a.findings || []);
      setRecommendations(a.recommendations || []);
      setBlockers(a.blockers || []);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [assessmentId]);
  var overallScore = useMemo(function () {
    if (criteria.length === 0) return 0;
    var totalWeight = criteria.reduce(function (sum, c) {
      return sum + (c.weight || 0);
    }, 0);
    if (totalWeight === 0) return Math.round(criteria.reduce(function (sum, c) {
      return sum + (c.score || 0);
    }, 0) / criteria.length);
    var weightedScore = criteria.reduce(function (sum, c) {
      return sum + (c.score || 0) * (c.weight || 0) / 100;
    }, 0);
    return Math.round(weightedScore / totalWeight * 100);
  }, [criteria]);
  var updateCriteria = function updateCriteria(idx, field, val) {
    var updated = _toConsumableArray(criteria);
    updated[idx] = _objectSpread(_objectSpread({}, updated[idx]), {}, _defineProperty({}, field, field === 'score' ? Number(val) : val));
    setCriteria(updated);
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref32 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
      var _t0;
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.p = _context12.n) {
          case 0:
            setSaving(true);
            _context12.p = 1;
            _context12.n = 2;
            return api.put('/assessments/' + assessmentId, {
              criteria: criteria,
              findings: findings,
              recommendations: recommendations,
              blockers: blockers
            });
          case 2:
            toast('Assessment saved!', 'success');
            setEditing(false);
            _context12.n = 4;
            break;
          case 3:
            _context12.p = 3;
            _t0 = _context12.v;
            toast(_t0.message, 'error');
          case 4:
            _context12.p = 4;
            setSaving(false);
            return _context12.f(4);
          case 5:
            return _context12.a(2);
        }
      }, _callee12, null, [[1, 3, 4, 5]]);
    }));
    return function handleSave() {
      return _ref32.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!assessment) return null;
  var scoreClass = overallScore >= 70 ? 'pass' : overallScore >= 50 ? 'warning' : 'fail';
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to Assessments"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20
    }
  }, assessment.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-info"
  }, ASSESSMENT_LABELS[assessment.type] || assessment.type), /*#__PURE__*/React.createElement("span", {
    className: "badge badge-".concat(statusBadgeClass(assessment.status))
  }, (assessment.status || 'draft').replace(/_/g, ' ')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, editing ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setEditing(false);
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'Saving...' : 'Save')) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setEditing(true);
    }
  }, "Edit Scores"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
      var res, blob, url, a, _t1;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.p = _context13.n) {
          case 0:
            _context13.p = 0;
            toast('Generating PDF...', 'info');
            _context13.n = 1;
            return fetch('/api/assessments/' + assessmentId + '/export/pdf', {
              headers: {
                'Authorization': 'Bearer ' + api.getToken()
              }
            });
          case 1:
            res = _context13.v;
            if (res.ok) {
              _context13.n = 2;
              break;
            }
            throw new Error('PDF generation failed');
          case 2:
            _context13.n = 3;
            return res.blob();
          case 3:
            blob = _context13.v;
            url = window.URL.createObjectURL(blob);
            a = document.createElement('a');
            a.href = url;
            a.download = (assessment.title || 'assessment').replace(/[^a-zA-Z0-9]/g, '_') + '_report.pdf';
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
            _context13.n = 5;
            break;
          case 4:
            _context13.p = 4;
            _t1 = _context13.v;
            toast(_t1.message, 'error');
          case 5:
            return _context13.a(2);
        }
      }, _callee13, null, [[0, 4]]);
    }))
  }, "Export PDF"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-sm",
    style: {
      color: 'var(--danger)'
    },
    onClick: /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
      var _t10;
      return _regenerator().w(function (_context14) {
        while (1) switch (_context14.p = _context14.n) {
          case 0:
            if (!confirm('Delete this assessment? This cannot be undone.')) {
              _context14.n = 4;
              break;
            }
            _context14.p = 1;
            _context14.n = 2;
            return api.del('/assessments/' + assessmentId);
          case 2:
            toast('Assessment deleted', 'success');
            onBack();
            _context14.n = 4;
            break;
          case 3:
            _context14.p = 3;
            _t10 = _context14.v;
            toast(_t10.message, 'error');
          case 4:
            return _context14.a(2);
        }
      }, _callee14, null, [[1, 3]]);
    }))
  }, "Delete")))), /*#__PURE__*/React.createElement("div", {
    className: "scorecard"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body scorecard-overall"
  }, /*#__PURE__*/React.createElement("div", {
    className: "score-circle score-".concat(scoreClass)
  }, overallScore), /*#__PURE__*/React.createElement("div", {
    className: "score-label"
  }, "Overall Score - ", overallScore >= 70 ? 'PASS' : overallScore >= 50 ? 'NEEDS IMPROVEMENT' : 'FAIL'))), /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Criteria Scores")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, criteria.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No criteria defined for this assessment.") : /*#__PURE__*/React.createElement("div", {
    className: "criteria-list"
  }, criteria.map(function (c, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "criteria-item"
    }, /*#__PURE__*/React.createElement("div", {
      className: "criteria-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "criteria-name"
    }, c.name || c.title || 'Criterion ' + (idx + 1), c.weight != null && /*#__PURE__*/React.createElement("span", {
      className: "criteria-weight"
    }, "Weight: ", c.weight, "%")), c.description && /*#__PURE__*/React.createElement("div", {
      className: "criteria-description"
    }, c.description)), editing ? /*#__PURE__*/React.createElement("div", {
      className: "criteria-input-group"
    }, /*#__PURE__*/React.createElement("input", {
      type: "range",
      className: "criteria-slider",
      min: "0",
      max: "100",
      value: c.score || 0,
      onChange: function onChange(e) {
        return updateCriteria(idx, 'score', e.target.value);
      }
    }), /*#__PURE__*/React.createElement("input", {
      type: "number",
      className: "criteria-score-input",
      min: "0",
      max: "100",
      value: c.score || 0,
      onChange: function onChange(e) {
        return updateCriteria(idx, 'score', e.target.value);
      }
    })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      className: "criteria-bar-wrap"
    }, /*#__PURE__*/React.createElement("div", {
      className: "criteria-bar ".concat((c.score || 0) >= 70 ? 'green' : (c.score || 0) >= 50 ? 'yellow' : 'red'),
      style: {
        width: (c.score || 0) + '%'
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: "criteria-score",
      style: {
        color: (c.score || 0) >= 70 ? 'var(--success)' : (c.score || 0) >= 50 ? 'var(--warning)' : 'var(--danger)'
      }
    }, c.score || 0, "%")), !editing && (c.score || 0) < 70 && c.guidance && c.guidance.length > 0 && /*#__PURE__*/React.createElement("div", {
      className: "criteria-guidance"
    }, /*#__PURE__*/React.createElement("div", {
      className: "criteria-guidance-label"
    }, "How to improve:"), c.guidance.map(function (g, gi) {
      return /*#__PURE__*/React.createElement("div", {
        key: gi,
        className: "criteria-guidance-item"
      }, g);
    })), c.notes && !editing && /*#__PURE__*/React.createElement("div", {
      className: "criteria-notes"
    }, "Note: ", c.notes));
  })), editing && /*#__PURE__*/React.createElement("div", {
    className: "form-group mt-4"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Notes"), criteria.map(function (c, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      style: {
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("label", {
      className: "form-label text-sm"
    }, c.name || 'Criterion ' + (idx + 1)), /*#__PURE__*/React.createElement("input", {
      className: "form-input",
      placeholder: "Notes for this criterion...",
      value: c.notes || '',
      onChange: function onChange(e) {
        return updateCriteria(idx, 'notes', e.target.value);
      }
    }));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-grid-equal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Findings")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "findings-list"
  }, findings.map(function (f, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "finding-item"
    }, /*#__PURE__*/React.createElement("span", {
      className: "badge badge-".concat((f.severity || 'medium') === 'critical' ? 'danger' : (f.severity || 'medium') === 'high' ? 'warning' : (f.severity || 'medium') === 'low' ? 'secondary' : 'info'),
      style: {
        marginRight: 8,
        fontSize: 10
      }
    }, (f.severity || 'medium').toUpperCase()), /*#__PURE__*/React.createElement("p", {
      style: {
        flex: 1
      }
    }, typeof f === 'string' ? f : f.text || f.description), editing && /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return setFindings(function (prev) {
          return prev.filter(function (_, j) {
            return j !== i;
          });
        });
      }
    }, "\xD7"));
  }), findings.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No findings recorded")), editing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    style: {
      width: 120,
      flexShrink: 0
    },
    value: newFindingSeverity || 'medium',
    onChange: function onChange(e) {
      return setNewFindingSeverity(e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "critical"
  }, "Critical"), /*#__PURE__*/React.createElement("option", {
    value: "high"
  }, "High"), /*#__PURE__*/React.createElement("option", {
    value: "medium"
  }, "Medium"), /*#__PURE__*/React.createElement("option", {
    value: "low"
  }, "Low")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Add a finding...",
    value: newFinding,
    onChange: function onChange(e) {
      return setNewFinding(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter' && newFinding.trim()) {
        setFindings(function (prev) {
          return [].concat(_toConsumableArray(prev), [{
            text: newFinding.trim(),
            severity: newFindingSeverity || 'medium'
          }]);
        });
        setNewFinding('');
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      if (newFinding.trim()) {
        setFindings(function (prev) {
          return [].concat(_toConsumableArray(prev), [{
            text: newFinding.trim(),
            severity: newFindingSeverity || 'medium'
          }]);
        });
        setNewFinding('');
      }
    }
  }, "Add")))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Recommendations")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "findings-list"
  }, recommendations.map(function (r, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "finding-item"
    }, /*#__PURE__*/React.createElement("span", {
      className: "finding-item-icon"
    }, "\uD83D\uDCA1"), /*#__PURE__*/React.createElement("p", null, typeof r === 'string' ? r : r.text || r.description), editing && /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return setRecommendations(function (prev) {
          return prev.filter(function (_, j) {
            return j !== i;
          });
        });
      }
    }, "\xD7"));
  }), recommendations.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No recommendations yet")), editing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Add a recommendation...",
    value: newRec,
    onChange: function onChange(e) {
      return setNewRec(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter' && newRec.trim()) {
        setRecommendations(function (prev) {
          return [].concat(_toConsumableArray(prev), [newRec.trim()]);
        });
        setNewRec('');
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      if (newRec.trim()) {
        setRecommendations(function (prev) {
          return [].concat(_toConsumableArray(prev), [newRec.trim()]);
        });
        setNewRec('');
      }
    }
  }, "Add"))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Blockers")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "findings-list"
  }, blockers.map(function (b, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "finding-item",
      style: {
        background: 'var(--danger-bg)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "finding-item-icon"
    }, "\uD83D\uDED1"), /*#__PURE__*/React.createElement("p", null, typeof b === 'string' ? b : b.text || b.description), editing && /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return setBlockers(function (prev) {
          return prev.filter(function (_, j) {
            return j !== i;
          });
        });
      }
    }, "\xD7"));
  }), blockers.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No blockers identified")), editing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Add a blocker...",
    value: newBlocker,
    onChange: function onChange(e) {
      return setNewBlocker(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter' && newBlocker.trim()) {
        setBlockers(function (prev) {
          return [].concat(_toConsumableArray(prev), [newBlocker.trim()]);
        });
        setNewBlocker('');
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-danger btn-sm",
    onClick: function onClick() {
      if (newBlocker.trim()) {
        setBlockers(function (prev) {
          return [].concat(_toConsumableArray(prev), [newBlocker.trim()]);
        });
        setNewBlocker('');
      }
    }
  }, "Add"))))));
}

// ============================================================
// Tasks Tab
// ============================================================

function TasksTab(_ref35) {
  var projectId = _ref35.projectId;
  var _useState155 = useState('board'),
    _useState156 = _slicedToArray(_useState155, 2),
    view = _useState156[0],
    setView = _useState156[1];
  var _useState157 = useState('all'),
    _useState158 = _slicedToArray(_useState157, 2),
    division = _useState158[0],
    setDivision = _useState158[1];
  var _useState159 = useState([]),
    _useState160 = _slicedToArray(_useState159, 2),
    tasks = _useState160[0],
    setTasks = _useState160[1];
  var _useState161 = useState(null),
    _useState162 = _slicedToArray(_useState161, 2),
    boardData = _useState162[0],
    setBoardData = _useState162[1];
  var _useState163 = useState(true),
    _useState164 = _slicedToArray(_useState163, 2),
    loading = _useState164[0],
    setLoading = _useState164[1];
  var _useState165 = useState(false),
    _useState166 = _slicedToArray(_useState165, 2),
    showCreate = _useState166[0],
    setShowCreate = _useState166[1];
  var _useState167 = useState(null),
    _useState168 = _slicedToArray(_useState167, 2),
    viewTask = _useState168[0],
    setViewTask = _useState168[1];
  var _useState169 = useState(''),
    _useState170 = _slicedToArray(_useState169, 2),
    statusFilter = _useState170[0],
    setStatusFilter = _useState170[1];
  var _useState171 = useState([]),
    _useState172 = _slicedToArray(_useState171, 2),
    users = _useState172[0],
    setUsers = _useState172[1];
  var toast = useToast();
  var load = function load() {
    setLoading(true);
    var params = division !== 'all' ? '?division=' + division : '';
    if (view === 'board') {
      api.get('/tasks/project/' + projectId + '/board' + params).then(function (d) {
        return setBoardData(d.board || d);
      })["catch"](function () {
        // fallback to list
        api.get('/tasks/project/' + projectId + params).then(function (d) {
          var list = d.tasks || [];
          var board = {};
          TASK_STATUSES.forEach(function (s) {
            return board[s] = list.filter(function (t) {
              return t.status === s;
            });
          });
          setBoardData(board);
        })["catch"](function (e) {
          return toast(e.message, 'error');
        });
      })["finally"](function () {
        return setLoading(false);
      });
    } else {
      var q = '?';
      if (division !== 'all') q += 'division=' + division + '&';
      if (statusFilter) q += 'status=' + statusFilter;
      api.get('/tasks/project/' + projectId + q).then(function (d) {
        return setTasks(d.tasks || []);
      })["catch"](function (e) {
        return toast(e.message, 'error');
      })["finally"](function () {
        return setLoading(false);
      });
    }
  };
  useEffect(load, [projectId, view, division, statusFilter]);
  useEffect(function () {
    api.get('/users').then(function (d) {
      return setUsers(d.users || []);
    })["catch"](function () {});
  }, []);
  var moveTask = /*#__PURE__*/function () {
    var _ref36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(taskId, newStatus) {
      var _t11;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.p = _context15.n) {
          case 0:
            _context15.p = 0;
            _context15.n = 1;
            return api.put('/tasks/' + taskId, {
              status: newStatus
            });
          case 1:
            load();
            _context15.n = 3;
            break;
          case 2:
            _context15.p = 2;
            _t11 = _context15.v;
            toast(_t11.message, 'error');
          case 3:
            return _context15.a(2);
        }
      }, _callee15, null, [[0, 2]]);
    }));
    return function moveTask(_x0, _x1) {
      return _ref36.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Task Board"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "view-toggle"
  }, /*#__PURE__*/React.createElement("button", {
    className: "view-toggle-btn ".concat(view === 'board' ? 'active' : ''),
    onClick: function onClick() {
      return setView('board');
    }
  }, "\u2593"), /*#__PURE__*/React.createElement("button", {
    className: "view-toggle-btn ".concat(view === 'list' ? 'active' : ''),
    onClick: function onClick() {
      return setView('list');
    }
  }, "\u2630")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowCreate(true);
    }
  }, "+ New Task"))), /*#__PURE__*/React.createElement("div", {
    className: "kanban-divisions"
  }, ['all'].concat(DIVISIONS).map(function (d) {
    return /*#__PURE__*/React.createElement("button", {
      key: d,
      className: "kanban-div-tab ".concat(division === d ? 'active' : ''),
      onClick: function onClick() {
        return setDivision(d);
      }
    }, d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1));
  })), view === 'board' ? /*#__PURE__*/React.createElement("div", {
    className: "kanban-board"
  }, TASK_STATUSES.map(function (status) {
    var columnTasks = boardData ? boardData[status] || [] : [];
    return /*#__PURE__*/React.createElement("div", {
      key: status,
      className: "kanban-column"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kanban-column-header"
    }, /*#__PURE__*/React.createElement("span", {
      className: "kanban-column-title"
    }, STATUS_LABELS[status]), /*#__PURE__*/React.createElement("span", {
      className: "kanban-column-count"
    }, columnTasks.length)), /*#__PURE__*/React.createElement("div", {
      className: "kanban-column-body"
    }, columnTasks.map(function (task) {
      return /*#__PURE__*/React.createElement("div", {
        key: task.id || task._id,
        className: "kanban-card",
        onClick: function onClick() {
          return setViewTask(task.id || task._id);
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "kanban-card-title"
      }, task.title), /*#__PURE__*/React.createElement("div", {
        className: "kanban-card-meta"
      }, /*#__PURE__*/React.createElement("div", {
        className: "kanban-card-meta-left"
      }, /*#__PURE__*/React.createElement("span", {
        className: "priority-dot priority-".concat(task.priority || 1)
      }), /*#__PURE__*/React.createElement("span", {
        className: "badge badge-sm badge-secondary"
      }, task.division || 'general')), task.due_date && /*#__PURE__*/React.createElement("span", {
        className: "kanban-card-date"
      }, formatDate(task.due_date))), task.assigned_to_user && /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 8
        }
      }, /*#__PURE__*/React.createElement("div", {
        className: "kanban-card-assignee"
      }, initials(task.assigned_to_user))));
    }), columnTasks.length === 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: 'center',
        padding: 20,
        fontSize: 12,
        color: 'var(--text-muted)'
      }
    }, "No tasks")));
  })) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "filter-bar"
  }, /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: statusFilter,
    onChange: function onChange(e) {
      return setStatusFilter(e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "All Statuses"), TASK_STATUSES.map(function (s) {
    return /*#__PURE__*/React.createElement("option", {
      key: s,
      value: s
    }, STATUS_LABELS[s]);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Priority"), /*#__PURE__*/React.createElement("th", null, "Title"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Division"), /*#__PURE__*/React.createElement("th", null, "Assignee"), /*#__PURE__*/React.createElement("th", null, "Due Date"))), /*#__PURE__*/React.createElement("tbody", null, tasks.map(function (t) {
    return /*#__PURE__*/React.createElement("tr", {
      key: t.id || t._id,
      style: {
        cursor: 'pointer'
      },
      onClick: function onClick() {
        return setViewTask(t.id || t._id);
      }
    }, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
      className: "priority-dot priority-".concat(t.priority || 1)
    }), " ", priorityLabel(t.priority)), /*#__PURE__*/React.createElement("td", {
      style: {
        fontWeight: 500
      }
    }, t.title), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
      className: "badge badge-".concat(statusBadgeClass(t.status))
    }, STATUS_LABELS[t.status] || t.status)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
      className: "badge badge-secondary"
    }, t.division)), /*#__PURE__*/React.createElement("td", null, t.assigned_to_user ? userName(t.assigned_to_user) : '-'), /*#__PURE__*/React.createElement("td", {
      className: "text-muted text-sm"
    }, formatDate(t.due_date)));
  }), tasks.length === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: "6",
    style: {
      textAlign: 'center',
      padding: 40,
      color: 'var(--text-muted)'
    }
  }, "No tasks found"))))))), showCreate && /*#__PURE__*/React.createElement(CreateTaskModal, {
    projectId: projectId,
    users: users,
    onClose: function onClose() {
      return setShowCreate(false);
    },
    onCreated: function onCreated() {
      setShowCreate(false);
      load();
    }
  }), viewTask && /*#__PURE__*/React.createElement(TaskDetailModal, {
    taskId: viewTask,
    users: users,
    onClose: function onClose() {
      setViewTask(null);
      load();
    }
  }));
}
function CreateTaskModal(_ref37) {
  var projectId = _ref37.projectId,
    users = _ref37.users,
    onClose = _ref37.onClose,
    onCreated = _ref37.onCreated;
  var _useState173 = useState({
      project_id: projectId,
      title: '',
      description: '',
      division: 'fullstack',
      priority: 3,
      assigned_to: '',
      due_date: ''
    }),
    _useState174 = _slicedToArray(_useState173, 2),
    form = _useState174[0],
    setForm = _useState174[1];
  var _useState175 = useState(false),
    _useState176 = _slicedToArray(_useState175, 2),
    saving = _useState176[0],
    setSaving = _useState176[1];
  var toast = useToast();
  var set = function set(k, v) {
    return setForm(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, k, v));
    });
  };
  var handleSubmit = /*#__PURE__*/function () {
    var _ref38 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(e) {
      var payload, _t12;
      return _regenerator().w(function (_context16) {
        while (1) switch (_context16.p = _context16.n) {
          case 0:
            e.preventDefault();
            if (form.title) {
              _context16.n = 1;
              break;
            }
            return _context16.a(2, toast('Title is required', 'warning'));
          case 1:
            setSaving(true);
            _context16.p = 2;
            payload = _objectSpread(_objectSpread({}, form), {}, {
              priority: Number(form.priority)
            });
            if (!payload.assigned_to) delete payload.assigned_to;
            if (!payload.due_date) delete payload.due_date;
            _context16.n = 3;
            return api.post('/tasks', payload);
          case 3:
            toast('Task created!', 'success');
            onCreated();
            _context16.n = 5;
            break;
          case 4:
            _context16.p = 4;
            _t12 = _context16.v;
            toast(_t12.message, 'error');
          case 5:
            _context16.p = 5;
            setSaving(false);
            return _context16.f(5);
          case 6:
            return _context16.a(2);
        }
      }, _callee16, null, [[2, 4, 5, 6]]);
    }));
    return function handleSubmit(_x10) {
      return _ref38.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement(Modal, {
    title: "Create Task",
    onClose: onClose,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleSubmit,
      disabled: saving
    }, saving ? 'Creating...' : 'Create Task'))
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSubmit
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Title ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Task title",
    value: form.title,
    onChange: function onChange(e) {
      return set('title', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe the task...",
    value: form.description,
    onChange: function onChange(e) {
      return set('description', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Division"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.division,
    onChange: function onChange(e) {
      return set('division', e.target.value);
    }
  }, DIVISIONS.map(function (d) {
    return /*#__PURE__*/React.createElement("option", {
      key: d,
      value: d
    }, d.charAt(0).toUpperCase() + d.slice(1));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Priority (1-5)"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.priority,
    onChange: function onChange(e) {
      return set('priority', e.target.value);
    }
  }, [1, 2, 3, 4, 5].map(function (p) {
    return /*#__PURE__*/React.createElement("option", {
      key: p,
      value: p
    }, p, " - ", priorityLabel(p));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assign To"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.assigned_to,
    onChange: function onChange(e) {
      return set('assigned_to', e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Unassigned"), users.map(function (u) {
    return /*#__PURE__*/React.createElement("option", {
      key: u.id || u._id,
      value: u.id || u._id
    }, userName(u));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Due Date"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "date",
    value: form.due_date,
    onChange: function onChange(e) {
      return set('due_date', e.target.value);
    }
  })))));
}
function TaskDetailModal(_ref39) {
  var taskId = _ref39.taskId,
    users = _ref39.users,
    onClose = _ref39.onClose;
  var _useState177 = useState(null),
    _useState178 = _slicedToArray(_useState177, 2),
    task = _useState178[0],
    setTask = _useState178[1];
  var _useState179 = useState([]),
    _useState180 = _slicedToArray(_useState179, 2),
    comments = _useState180[0],
    setComments = _useState180[1];
  var _useState181 = useState(true),
    _useState182 = _slicedToArray(_useState181, 2),
    loading = _useState182[0],
    setLoading = _useState182[1];
  var _useState183 = useState(''),
    _useState184 = _slicedToArray(_useState183, 2),
    newComment = _useState184[0],
    setNewComment = _useState184[1];
  var _useState185 = useState(false),
    _useState186 = _slicedToArray(_useState185, 2),
    posting = _useState186[0],
    setPosting = _useState186[1];
  var _useState187 = useState(false),
    _useState188 = _slicedToArray(_useState187, 2),
    editing = _useState188[0],
    setEditing = _useState188[1];
  var _useState189 = useState({}),
    _useState190 = _slicedToArray(_useState189, 2),
    editForm = _useState190[0],
    setEditForm = _useState190[1];
  var toast = useToast();
  useEffect(function () {
    Promise.all([api.get('/tasks/' + taskId)["catch"](function () {
      return null;
    }), api.get('/tasks/' + taskId + '/comments')["catch"](function () {
      return {
        comments: []
      };
    })]).then(function (_ref40) {
      var _ref41 = _slicedToArray(_ref40, 2),
        t = _ref41[0],
        c = _ref41[1];
      var taskData = (t === null || t === void 0 ? void 0 : t.task) || t;
      setTask(taskData);
      setEditForm({
        status: taskData === null || taskData === void 0 ? void 0 : taskData.status,
        priority: taskData === null || taskData === void 0 ? void 0 : taskData.priority,
        assigned_to: (taskData === null || taskData === void 0 ? void 0 : taskData.assigned_to) || ''
      });
      setComments((c === null || c === void 0 ? void 0 : c.comments) || []);
    })["finally"](function () {
      return setLoading(false);
    });
  }, [taskId]);
  var postComment = /*#__PURE__*/function () {
    var _ref42 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      var c, _t13;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            if (newComment.trim()) {
              _context17.n = 1;
              break;
            }
            return _context17.a(2);
          case 1:
            setPosting(true);
            _context17.p = 2;
            _context17.n = 3;
            return api.post('/tasks/' + taskId + '/comments', {
              content: newComment
            });
          case 3:
            setNewComment('');
            _context17.n = 4;
            return api.get('/tasks/' + taskId + '/comments')["catch"](function () {
              return {
                comments: []
              };
            });
          case 4:
            c = _context17.v;
            setComments(c.comments || []);
            toast('Comment added', 'success');
            _context17.n = 6;
            break;
          case 5:
            _context17.p = 5;
            _t13 = _context17.v;
            toast(_t13.message, 'error');
          case 6:
            _context17.p = 6;
            setPosting(false);
            return _context17.f(6);
          case 7:
            return _context17.a(2);
        }
      }, _callee17, null, [[2, 5, 6, 7]]);
    }));
    return function postComment() {
      return _ref42.apply(this, arguments);
    };
  }();
  var saveEdit = /*#__PURE__*/function () {
    var _ref43 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18() {
      var t, _t14;
      return _regenerator().w(function (_context18) {
        while (1) switch (_context18.p = _context18.n) {
          case 0:
            _context18.p = 0;
            _context18.n = 1;
            return api.put('/tasks/' + taskId, editForm);
          case 1:
            toast('Task updated!', 'success');
            setEditing(false);
            _context18.n = 2;
            return api.get('/tasks/' + taskId)["catch"](function () {
              return null;
            });
          case 2:
            t = _context18.v;
            if (t) setTask(t.task || t);
            _context18.n = 4;
            break;
          case 3:
            _context18.p = 3;
            _t14 = _context18.v;
            toast(_t14.message, 'error');
          case 4:
            return _context18.a(2);
        }
      }, _callee18, null, [[0, 3]]);
    }));
    return function saveEdit() {
      return _ref43.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Modal, {
    title: "Loading...",
    onClose: onClose
  }, /*#__PURE__*/React.createElement(Loading, null));
  if (!task) return null;
  return /*#__PURE__*/React.createElement(Modal, {
    title: task.title,
    onClose: onClose,
    size: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-".concat(statusBadgeClass(task.status))
  }, STATUS_LABELS[task.status] || task.status), /*#__PURE__*/React.createElement("span", {
    className: "badge badge-secondary"
  }, task.division), /*#__PURE__*/React.createElement("span", {
    className: "badge badge-info"
  }, "P", task.priority, " - ", priorityLabel(task.priority))), editing ? /*#__PURE__*/React.createElement("div", {
    className: "mb-4",
    style: {
      padding: 16,
      background: 'var(--light)',
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Status"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: editForm.status,
    onChange: function onChange(e) {
      return setEditForm(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          status: e.target.value
        });
      });
    }
  }, TASK_STATUSES.map(function (s) {
    return /*#__PURE__*/React.createElement("option", {
      key: s,
      value: s
    }, STATUS_LABELS[s]);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Priority"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: editForm.priority,
    onChange: function onChange(e) {
      return setEditForm(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          priority: Number(e.target.value)
        });
      });
    }
  }, [1, 2, 3, 4, 5].map(function (p) {
    return /*#__PURE__*/React.createElement("option", {
      key: p,
      value: p
    }, p, " - ", priorityLabel(p));
  })))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assign To"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: editForm.assigned_to,
    onChange: function onChange(e) {
      return setEditForm(function (p) {
        return _objectSpread(_objectSpread({}, p), {}, {
          assigned_to: e.target.value
        });
      });
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Unassigned"), users.map(function (u) {
    return /*#__PURE__*/React.createElement("option", {
      key: u.id || u._id,
      value: u.id || u._id
    }, userName(u));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: saveEdit
  }, "Save Changes"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setEditing(false);
    }
  }, "Cancel"))) : /*#__PURE__*/React.createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-sm",
    onClick: function onClick() {
      return setEditing(true);
    }
  }, "Edit Task")), task.description && /*#__PURE__*/React.createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.6
    }
  }, task.description)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      marginBottom: 16,
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, task.assigned_to_user && /*#__PURE__*/React.createElement("span", null, "Assigned to: ", /*#__PURE__*/React.createElement("strong", null, userName(task.assigned_to_user))), task.due_date && /*#__PURE__*/React.createElement("span", null, "Due: ", /*#__PURE__*/React.createElement("strong", null, formatDate(task.due_date))), /*#__PURE__*/React.createElement("span", null, "Created: ", formatDate(task.created_at))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border)',
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 14,
      marginBottom: 12
    }
  }, "COMMENTS (", comments.length, ")"), /*#__PURE__*/React.createElement("div", null, comments.map(function (c, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "comment"
    }, /*#__PURE__*/React.createElement("div", {
      className: "comment-avatar"
    }, initials(c.user || c.author || {})), /*#__PURE__*/React.createElement("div", {
      className: "comment-body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "comment-header"
    }, /*#__PURE__*/React.createElement("span", {
      className: "comment-author"
    }, userName(c.user || c.author || {})), /*#__PURE__*/React.createElement("span", {
      className: "comment-date"
    }, timeAgo(c.created_at))), /*#__PURE__*/React.createElement("div", {
      className: "comment-text"
    }, c.content || c.text)));
  }), comments.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No comments yet")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Write a comment...",
    value: newComment,
    onChange: function onChange(e) {
      return setNewComment(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter') postComment();
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: postComment,
    disabled: posting
  }, posting ? '...' : 'Post'))));
}

// ============================================================
// Knowledge Base Tab
// ============================================================

function KnowledgeTab(_ref44) {
  var projectId = _ref44.projectId;
  var _useState191 = useState([]),
    _useState192 = _slicedToArray(_useState191, 2),
    files = _useState192[0],
    setFiles = _useState192[1];
  var _useState193 = useState(true),
    _useState194 = _slicedToArray(_useState193, 2),
    loading = _useState194[0],
    setLoading = _useState194[1];
  var _useState195 = useState(''),
    _useState196 = _slicedToArray(_useState195, 2),
    category = _useState196[0],
    setCategory = _useState196[1];
  var _useState197 = useState(false),
    _useState198 = _slicedToArray(_useState197, 2),
    showUpload = _useState198[0],
    setShowUpload = _useState198[1];
  var _useState199 = useState(false),
    _useState200 = _slicedToArray(_useState199, 2),
    showInline = _useState200[0],
    setShowInline = _useState200[1];
  var _useState201 = useState(null),
    _useState202 = _slicedToArray(_useState201, 2),
    viewFile = _useState202[0],
    setViewFile = _useState202[1];
  var toast = useToast();
  var load = function load() {
    setLoading(true);
    var q = category ? '?category=' + category : '';
    api.get('/knowledge/project/' + projectId + q).then(function (d) {
      return setFiles(d.files || []);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  };
  useEffect(load, [projectId, category]);
  if (viewFile) return /*#__PURE__*/React.createElement(KnowledgeViewer, {
    fileId: viewFile,
    projectId: projectId,
    onBack: function onBack() {
      setViewFile(null);
      load();
    }
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Knowledge Base"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setShowUpload(true);
    }
  }, "Upload File"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowInline(true);
    }
  }, "+ Create Entry"))), /*#__PURE__*/React.createElement("div", {
    className: "category-filters"
  }, /*#__PURE__*/React.createElement("button", {
    className: "category-pill ".concat(category === '' ? 'active' : ''),
    onClick: function onClick() {
      return setCategory('');
    }
  }, "All"), KB_CATEGORIES.map(function (c) {
    return /*#__PURE__*/React.createElement("button", {
      key: c,
      className: "category-pill ".concat(category === c ? 'active' : ''),
      onClick: function onClick() {
        return setCategory(c);
      }
    }, c);
  })), loading ? /*#__PURE__*/React.createElement(Loading, null) : files.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDCDA",
    title: "No knowledge entries",
    description: "Upload files or create inline entries to build your knowledge base."
  }) : /*#__PURE__*/React.createElement("div", {
    className: "kb-grid"
  }, files.map(function (f) {
    return /*#__PURE__*/React.createElement("div", {
      key: f.id || f._id,
      className: "kb-card",
      onClick: function onClick() {
        return setViewFile(f.id || f._id);
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "kb-card-icon"
    }, f.category === 'skill' ? "\uD83C\uDFAF" : f.category === 'rule' ? "\uD83D\uDCCF" : f.category === 'guideline' ? "\uD83D\uDCD6" : f.category === 'template' ? "\uD83D\uDCC4" : f.category === 'reference' ? "\uD83D\uDD16" : "\uD83C\uDFD3"), /*#__PURE__*/React.createElement("div", {
      className: "kb-card-title"
    }, f.original_name || f.name || f.title), /*#__PURE__*/React.createElement("div", {
      className: "kb-card-desc"
    }, f.content ? f.content.substring(0, 120) + '...' : 'No preview available'), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "badge badge-".concat(statusBadgeClass(f.category))
    }, f.category), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-muted"
    }, formatDate(f.updated_at || f.created_at))), f.tags && f.tags.length > 0 && /*#__PURE__*/React.createElement("div", {
      className: "kb-card-tags"
    }, f.tags.map(function (t) {
      return /*#__PURE__*/React.createElement("span", {
        key: t,
        className: "kb-tag"
      }, t);
    })));
  })), showUpload && /*#__PURE__*/React.createElement(UploadFileModal, {
    projectId: projectId,
    onClose: function onClose() {
      return setShowUpload(false);
    },
    onDone: function onDone() {
      setShowUpload(false);
      load();
    }
  }), showInline && /*#__PURE__*/React.createElement(InlineCreateModal, {
    projectId: projectId,
    onClose: function onClose() {
      return setShowInline(false);
    },
    onDone: function onDone() {
      setShowInline(false);
      load();
    }
  }));
}
function UploadFileModal(_ref45) {
  var projectId = _ref45.projectId,
    onClose = _ref45.onClose,
    onDone = _ref45.onDone;
  var _useState203 = useState(null),
    _useState204 = _slicedToArray(_useState203, 2),
    file = _useState204[0],
    setFile = _useState204[1];
  var _useState205 = useState('reference'),
    _useState206 = _slicedToArray(_useState205, 2),
    cat = _useState206[0],
    setCat = _useState206[1];
  var _useState207 = useState(''),
    _useState208 = _slicedToArray(_useState207, 2),
    tags = _useState208[0],
    setTags = _useState208[1];
  var _useState209 = useState(false),
    _useState210 = _slicedToArray(_useState209, 2),
    dragOver = _useState210[0],
    setDragOver = _useState210[1];
  var _useState211 = useState(false),
    _useState212 = _slicedToArray(_useState211, 2),
    uploading = _useState212[0],
    setUploading = _useState212[1];
  var fileRef = useRef();
  var toast = useToast();
  var handleDrop = function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
  };
  var handleUpload = /*#__PURE__*/function () {
    var _ref46 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
      var fd, _t15;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.p = _context19.n) {
          case 0:
            if (file) {
              _context19.n = 1;
              break;
            }
            return _context19.a(2, toast('Please select a file', 'warning'));
          case 1:
            setUploading(true);
            _context19.p = 2;
            fd = new FormData();
            fd.append('file', file);
            fd.append('project_id', projectId);
            fd.append('category', cat);
            fd.append('tags', tags);
            _context19.n = 3;
            return api.upload('/knowledge/upload', fd);
          case 3:
            toast('File uploaded!', 'success');
            onDone();
            _context19.n = 5;
            break;
          case 4:
            _context19.p = 4;
            _t15 = _context19.v;
            toast(_t15.message, 'error');
          case 5:
            _context19.p = 5;
            setUploading(false);
            return _context19.f(5);
          case 6:
            return _context19.a(2);
        }
      }, _callee19, null, [[2, 4, 5, 6]]);
    }));
    return function handleUpload() {
      return _ref46.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement(Modal, {
    title: "Upload Knowledge File",
    onClose: onClose,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleUpload,
      disabled: uploading
    }, uploading ? 'Uploading...' : 'Upload'))
  }, /*#__PURE__*/React.createElement("div", {
    className: "upload-zone ".concat(dragOver ? 'drag-over' : ''),
    onDragOver: function onDragOver(e) {
      e.preventDefault();
      setDragOver(true);
    },
    onDragLeave: function onDragLeave() {
      return setDragOver(false);
    },
    onDrop: handleDrop,
    onClick: function onClick() {
      return fileRef.current.click();
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "upload-zone-icon"
  }, "\uD83D\uDCC2"), /*#__PURE__*/React.createElement("div", {
    className: "upload-zone-text"
  }, file ? file.name : 'Drop file here or click to browse'), /*#__PURE__*/React.createElement("div", {
    className: "upload-zone-hint"
  }, "Supports .md, .txt, and other text files"), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    style: {
      display: 'none'
    },
    onChange: function onChange(e) {
      if (e.target.files[0]) setFile(e.target.files[0]);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row mt-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: cat,
    onChange: function onChange(e) {
      return setCat(e.target.value);
    }
  }, KB_CATEGORIES.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c,
      value: c
    }, c.charAt(0).toUpperCase() + c.slice(1));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Tags (comma-separated)"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "react, best-practices",
    value: tags,
    onChange: function onChange(e) {
      return setTags(e.target.value);
    }
  }))));
}
function InlineCreateModal(_ref47) {
  var projectId = _ref47.projectId,
    onClose = _ref47.onClose,
    onDone = _ref47.onDone;
  var _useState213 = useState(''),
    _useState214 = _slicedToArray(_useState213, 2),
    name = _useState214[0],
    setName = _useState214[1];
  var _useState215 = useState(''),
    _useState216 = _slicedToArray(_useState215, 2),
    content = _useState216[0],
    setContent = _useState216[1];
  var _useState217 = useState('guideline'),
    _useState218 = _slicedToArray(_useState217, 2),
    cat = _useState218[0],
    setCat = _useState218[1];
  var _useState219 = useState(''),
    _useState220 = _slicedToArray(_useState219, 2),
    tags = _useState220[0],
    setTags = _useState220[1];
  var _useState221 = useState(false),
    _useState222 = _slicedToArray(_useState221, 2),
    previewMode = _useState222[0],
    setPreviewMode = _useState222[1];
  var _useState223 = useState(false),
    _useState224 = _slicedToArray(_useState223, 2),
    saving = _useState224[0],
    setSaving = _useState224[1];
  var toast = useToast();
  var handleSave = /*#__PURE__*/function () {
    var _ref48 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20() {
      var tagArr, _t16;
      return _regenerator().w(function (_context20) {
        while (1) switch (_context20.p = _context20.n) {
          case 0:
            if (!(!name || !content)) {
              _context20.n = 1;
              break;
            }
            return _context20.a(2, toast('Name and content are required', 'warning'));
          case 1:
            setSaving(true);
            _context20.p = 2;
            tagArr = tags.split(',').map(function (t) {
              return t.trim();
            }).filter(Boolean);
            _context20.n = 3;
            return api.post('/knowledge', {
              project_id: projectId,
              original_name: name,
              content: content,
              category: cat,
              tags: tagArr
            });
          case 3:
            toast('Knowledge entry created!', 'success');
            onDone();
            _context20.n = 5;
            break;
          case 4:
            _context20.p = 4;
            _t16 = _context20.v;
            toast(_t16.message, 'error');
          case 5:
            _context20.p = 5;
            setSaving(false);
            return _context20.f(5);
          case 6:
            return _context20.a(2);
        }
      }, _callee20, null, [[2, 4, 5, 6]]);
    }));
    return function handleSave() {
      return _ref48.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement(Modal, {
    title: "Create Knowledge Entry",
    onClose: onClose,
    size: "lg",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleSave,
      disabled: saving
    }, saving ? 'Saving...' : 'Create Entry'))
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Name ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Entry name",
    value: name,
    onChange: function onChange(e) {
      return setName(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: cat,
    onChange: function onChange(e) {
      return setCat(e.target.value);
    }
  }, KB_CATEGORIES.map(function (c) {
    return /*#__PURE__*/React.createElement("option", {
      key: c,
      value: c
    }, c.charAt(0).toUpperCase() + c.slice(1));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Tags (comma-separated)"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "react, patterns",
    value: tags,
    onChange: function onChange(e) {
      return setTags(e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Content (Markdown) ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("div", {
    className: "inline-editor"
  }, /*#__PURE__*/React.createElement("div", {
    className: "inline-editor-toolbar"
  }, /*#__PURE__*/React.createElement("button", {
    className: !previewMode ? 'active' : '',
    onClick: function onClick() {
      return setPreviewMode(false);
    }
  }, "Write"), /*#__PURE__*/React.createElement("button", {
    className: previewMode ? 'active' : '',
    onClick: function onClick() {
      return setPreviewMode(true);
    }
  }, "Preview")), previewMode ? /*#__PURE__*/React.createElement("div", {
    className: "md-viewer",
    style: {
      padding: 16,
      minHeight: 200
    },
    dangerouslySetInnerHTML: {
      __html: renderMarkdown(content)
    }
  }) : /*#__PURE__*/React.createElement("textarea", {
    style: {
      width: '100%',
      minHeight: 200,
      padding: 16,
      border: 'none',
      outline: 'none',
      resize: 'vertical',
      fontFamily: '"SF Mono","Fira Code",monospace',
      fontSize: 14
    },
    placeholder: "Write your content in Markdown...",
    value: content,
    onChange: function onChange(e) {
      return setContent(e.target.value);
    }
  }))));
}
function KnowledgeViewer(_ref49) {
  var fileId = _ref49.fileId,
    projectId = _ref49.projectId,
    onBack = _ref49.onBack;
  var _useState225 = useState(null),
    _useState226 = _slicedToArray(_useState225, 2),
    file = _useState226[0],
    setFile = _useState226[1];
  var _useState227 = useState(true),
    _useState228 = _slicedToArray(_useState227, 2),
    loading = _useState228[0],
    setLoading = _useState228[1];
  var _useState229 = useState(false),
    _useState230 = _slicedToArray(_useState229, 2),
    editing = _useState230[0],
    setEditing = _useState230[1];
  var _useState231 = useState(''),
    _useState232 = _slicedToArray(_useState231, 2),
    editContent = _useState232[0],
    setEditContent = _useState232[1];
  var _useState233 = useState(false),
    _useState234 = _slicedToArray(_useState233, 2),
    saving = _useState234[0],
    setSaving = _useState234[1];
  var toast = useToast();
  useEffect(function () {
    api.get('/knowledge/' + fileId).then(function (d) {
      var f = d.file || d.knowledge || d;
      setFile(f);
      setEditContent(f.content || '');
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [fileId]);
  var handleSave = /*#__PURE__*/function () {
    var _ref50 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21() {
      var _t17;
      return _regenerator().w(function (_context21) {
        while (1) switch (_context21.p = _context21.n) {
          case 0:
            setSaving(true);
            _context21.p = 1;
            _context21.n = 2;
            return api.put('/knowledge/' + fileId, {
              content: editContent
            });
          case 2:
            toast('Entry updated!', 'success');
            setFile(function (prev) {
              return _objectSpread(_objectSpread({}, prev), {}, {
                content: editContent
              });
            });
            setEditing(false);
            _context21.n = 4;
            break;
          case 3:
            _context21.p = 3;
            _t17 = _context21.v;
            toast(_t17.message, 'error');
          case 4:
            _context21.p = 4;
            setSaving(false);
            return _context21.f(4);
          case 5:
            return _context21.a(2);
        }
      }, _callee21, null, [[1, 3, 4, 5]]);
    }));
    return function handleSave() {
      return _ref50.apply(this, arguments);
    };
  }();
  var handleDelete = /*#__PURE__*/function () {
    var _ref51 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
      var _t18;
      return _regenerator().w(function (_context22) {
        while (1) switch (_context22.p = _context22.n) {
          case 0:
            if (confirm('Delete this knowledge entry?')) {
              _context22.n = 1;
              break;
            }
            return _context22.a(2);
          case 1:
            _context22.p = 1;
            _context22.n = 2;
            return api.del('/knowledge/' + fileId);
          case 2:
            toast('Entry deleted', 'success');
            onBack();
            _context22.n = 4;
            break;
          case 3:
            _context22.p = 3;
            _t18 = _context22.v;
            toast(_t18.message, 'error');
          case 4:
            return _context22.a(2);
        }
      }, _callee22, null, [[1, 3]]);
    }));
    return function handleDelete() {
      return _ref51.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!file) return null;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to Knowledge Base"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20
    }
  }, file.original_name || file.name || file.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-".concat(statusBadgeClass(file.category))
  }, file.category), (file.tags || []).map(function (t) {
    return /*#__PURE__*/React.createElement("span", {
      key: t,
      className: "kb-tag"
    }, t);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, editing ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setEditing(false);
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'Saving...' : 'Save')) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setEditing(true);
    }
  }, "Edit"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-danger btn-sm",
    onClick: handleDelete
  }, "Delete")))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, editing ? /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    style: {
      minHeight: 400,
      fontFamily: '"SF Mono","Fira Code",monospace',
      fontSize: 14
    },
    value: editContent,
    onChange: function onChange(e) {
      return setEditContent(e.target.value);
    }
  }) : /*#__PURE__*/React.createElement("div", {
    className: "md-viewer",
    dangerouslySetInnerHTML: {
      __html: file.rendered_html || renderMarkdown(file.content || '')
    }
  }))));
}

// ============================================================
// Coaching Tab
// ============================================================

function CoachingTab(_ref52) {
  var projectId = _ref52.projectId;
  var _useState235 = useState([]),
    _useState236 = _slicedToArray(_useState235, 2),
    sessions = _useState236[0],
    setSessions = _useState236[1];
  var _useState237 = useState(true),
    _useState238 = _slicedToArray(_useState237, 2),
    loading = _useState238[0],
    setLoading = _useState238[1];
  var _useState239 = useState(false),
    _useState240 = _slicedToArray(_useState239, 2),
    showCreate = _useState240[0],
    setShowCreate = _useState240[1];
  var _useState241 = useState(null),
    _useState242 = _slicedToArray(_useState241, 2),
    viewSession = _useState242[0],
    setViewSession = _useState242[1];
  var toast = useToast();
  var load = function load() {
    setLoading(true);
    api.get('/coaching/project/' + projectId).then(function (d) {
      return setSessions(d.sessions || []);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  };
  useEffect(load, [projectId]);
  if (viewSession) return /*#__PURE__*/React.createElement(CoachingDetail, {
    sessionId: viewSession,
    onBack: function onBack() {
      setViewSession(null);
      load();
    }
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Coaching Sessions"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowCreate(true);
    }
  }, "+ New Session")), loading ? /*#__PURE__*/React.createElement(Loading, null) : sessions.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83C\uDFAF",
    title: "No coaching sessions",
    description: "Create a coaching session to track team development.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: function onClick() {
        return setShowCreate(true);
      }
    }, "Create Session")
  }) : sessions.map(function (s) {
    return /*#__PURE__*/React.createElement("div", {
      key: s.id || s._id,
      className: "coaching-card",
      onClick: function onClick() {
        return setViewSession(s.id || s._id);
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "coaching-card-header"
    }, /*#__PURE__*/React.createElement("span", {
      className: "coaching-card-title"
    }, s.title || s.topic || 'Coaching Session'), /*#__PURE__*/React.createElement("span", {
      className: "badge badge-".concat(statusBadgeClass(s.status))
    }, (s.status || 'scheduled').replace(/_/g, ' '))), /*#__PURE__*/React.createElement("div", {
      className: "coaching-card-desc"
    }, s.notes || s.description || 'No description'), /*#__PURE__*/React.createElement("div", {
      className: "coaching-meta"
    }, s.coach_name && /*#__PURE__*/React.createElement("span", null, "Coach: ", s.coach_name), s.session_date && /*#__PURE__*/React.createElement("span", null, "Scheduled: ", formatDate(s.session_date)), /*#__PURE__*/React.createElement("span", null, "Created: ", formatDate(s.created_at))));
  }), showCreate && /*#__PURE__*/React.createElement(CreateCoachingModal, {
    projectId: projectId,
    onClose: function onClose() {
      return setShowCreate(false);
    },
    onDone: function onDone() {
      setShowCreate(false);
      load();
    }
  }));
}
function CreateCoachingModal(_ref53) {
  var projectId = _ref53.projectId,
    onClose = _ref53.onClose,
    onDone = _ref53.onDone;
  var _useState243 = useState(''),
    _useState244 = _slicedToArray(_useState243, 2),
    title = _useState244[0],
    setTitle = _useState244[1];
  var _useState245 = useState(''),
    _useState246 = _slicedToArray(_useState245, 2),
    description = _useState246[0],
    setDescription = _useState246[1];
  var _useState247 = useState(false),
    _useState248 = _slicedToArray(_useState247, 2),
    saving = _useState248[0],
    setSaving = _useState248[1];
  var toast = useToast();
  var handleCreate = /*#__PURE__*/function () {
    var _ref54 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
      var _t19;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.p = _context23.n) {
          case 0:
            if (title) {
              _context23.n = 1;
              break;
            }
            return _context23.a(2, toast('Title is required', 'warning'));
          case 1:
            setSaving(true);
            _context23.p = 2;
            _context23.n = 3;
            return api.post('/coaching', {
              project_id: projectId,
              title: title,
              description: description
            });
          case 3:
            toast('Coaching session created!', 'success');
            onDone();
            _context23.n = 5;
            break;
          case 4:
            _context23.p = 4;
            _t19 = _context23.v;
            toast(_t19.message, 'error');
          case 5:
            _context23.p = 5;
            setSaving(false);
            return _context23.f(5);
          case 6:
            return _context23.a(2);
        }
      }, _callee23, null, [[2, 4, 5, 6]]);
    }));
    return function handleCreate() {
      return _ref54.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement(Modal, {
    title: "New Coaching Session",
    onClose: onClose,
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleCreate,
      disabled: saving
    }, saving ? 'Creating...' : 'Create Session'))
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Session Title ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "e.g. Code Review Best Practices",
    value: title,
    onChange: function onChange(e) {
      return setTitle(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description / Agenda"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe the coaching session agenda...",
    value: description,
    onChange: function onChange(e) {
      return setDescription(e.target.value);
    }
  })));
}
function CoachingDetail(_ref55) {
  var sessionId = _ref55.sessionId,
    onBack = _ref55.onBack;
  var _useState249 = useState(null),
    _useState250 = _slicedToArray(_useState249, 2),
    session = _useState250[0],
    setSession = _useState250[1];
  var _useState251 = useState(true),
    _useState252 = _slicedToArray(_useState251, 2),
    loading = _useState252[0],
    setLoading = _useState252[1];
  var _useState253 = useState([]),
    _useState254 = _slicedToArray(_useState253, 2),
    actionItems = _useState254[0],
    setActionItems = _useState254[1];
  var _useState255 = useState(''),
    _useState256 = _slicedToArray(_useState255, 2),
    newAction = _useState256[0],
    setNewAction = _useState256[1];
  var _useState257 = useState(''),
    _useState258 = _slicedToArray(_useState257, 2),
    notes = _useState258[0],
    setNotes = _useState258[1];
  var _useState259 = useState(false),
    _useState260 = _slicedToArray(_useState259, 2),
    saving = _useState260[0],
    setSaving = _useState260[1];
  var toast = useToast();
  useEffect(function () {
    api.get('/coaching/' + sessionId).then(function (d) {
      var s = d.session || d.coaching || d;
      setSession(s);
      setActionItems(s.action_items || []);
      setNotes(s.notes || s.description || '');
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [sessionId]);
  var toggleAction = function toggleAction(idx) {
    var updated = _toConsumableArray(actionItems);
    updated[idx] = _objectSpread(_objectSpread({}, updated[idx]), {}, {
      completed: !updated[idx].completed
    });
    setActionItems(updated);
  };
  var addAction = function addAction() {
    if (!newAction.trim()) return;
    setActionItems(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        text: newAction.trim(),
        completed: false
      }]);
    });
    setNewAction('');
  };
  var removeAction = function removeAction(idx) {
    setActionItems(function (prev) {
      return prev.filter(function (_, i) {
        return i !== idx;
      });
    });
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref56 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
      var _t20;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.p = _context24.n) {
          case 0:
            setSaving(true);
            _context24.p = 1;
            _context24.n = 2;
            return api.put('/coaching/' + sessionId, {
              notes: notes,
              action_items: actionItems
            });
          case 2:
            toast('Session updated!', 'success');
            _context24.n = 4;
            break;
          case 3:
            _context24.p = 3;
            _t20 = _context24.v;
            toast(_t20.message, 'error');
          case 4:
            _context24.p = 4;
            setSaving(false);
            return _context24.f(4);
          case 5:
            return _context24.a(2);
        }
      }, _callee24, null, [[1, 3, 4, 5]]);
    }));
    return function handleSave() {
      return _ref56.apply(this, arguments);
    };
  }();
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!session) return null;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("a", {
    style: {
      color: 'var(--text-muted)',
      cursor: 'pointer',
      fontSize: 14
    },
    onClick: onBack
  }, "\u2190 Back to Coaching"), /*#__PURE__*/React.createElement("h2", {
    style: {
      marginTop: 8,
      fontFamily: 'var(--font-heading)',
      fontSize: 20
    }
  }, session.title || session.topic || 'Coaching Session'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-".concat(statusBadgeClass(session.status))
  }, (session.status || 'scheduled').replace(/_/g, ' ')))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'Saving...' : 'Save Changes')), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Session Notes")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    style: {
      minHeight: 250
    },
    placeholder: "Write session notes...",
    value: notes,
    onChange: function onChange(e) {
      return setNotes(e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Action Items")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, actionItems.map(function (item, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "action-item ".concat(item.completed ? 'completed' : '')
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: item.completed,
      onChange: function onChange() {
        return toggleAction(idx);
      }
    }), /*#__PURE__*/React.createElement("span", null, typeof item === 'string' ? item : item.text), /*#__PURE__*/React.createElement("button", {
      className: "btn-remove",
      onClick: function onClick() {
        return removeAction(idx);
      }
    }, "\xD7"));
  }), actionItems.length === 0 && /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No action items yet"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Add action item...",
    value: newAction,
    onChange: function onChange(e) {
      return setNewAction(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === 'Enter') addAction();
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: addAction
  }, "Add"))))));
}

// ============================================================
// Git Tab
// ============================================================

function GitTab(_ref57) {
  var projectId = _ref57.projectId,
    projectName = _ref57.projectName;
  var _useState261 = useState([]),
    _useState262 = _slicedToArray(_useState261, 2),
    repos = _useState262[0],
    setRepos = _useState262[1];
  var _useState263 = useState(true),
    _useState264 = _slicedToArray(_useState263, 2),
    loading = _useState264[0],
    setLoading = _useState264[1];
  var _useState265 = useState(null),
    _useState266 = _slicedToArray(_useState265, 2),
    project = _useState266[0],
    setProject = _useState266[1];
  var toast = useToast();

  // GitHub connection state
  var _useState267 = useState(false),
    _useState268 = _slicedToArray(_useState267, 2),
    showConnect = _useState268[0],
    setShowConnect = _useState268[1];
  var _useState269 = useState(''),
    _useState270 = _slicedToArray(_useState269, 2),
    repoUrl = _useState270[0],
    setRepoUrl = _useState270[1];
  var _useState271 = useState(''),
    _useState272 = _slicedToArray(_useState271, 2),
    ghToken = _useState272[0],
    setGhToken = _useState272[1];
  var _useState273 = useState(false),
    _useState274 = _slicedToArray(_useState273, 2),
    connecting = _useState274[0],
    setConnecting = _useState274[1];
  var _useState275 = useState(null),
    _useState276 = _slicedToArray(_useState275, 2),
    connected = _useState276[0],
    setConnected = _useState276[1];

  // Analysis state
  var _useState277 = useState(false),
    _useState278 = _slicedToArray(_useState277, 2),
    analyzing = _useState278[0],
    setAnalyzing = _useState278[1];
  var _useState279 = useState(null),
    _useState280 = _slicedToArray(_useState279, 2),
    analysis = _useState280[0],
    setAnalysis = _useState280[1];

  // Auto-assess state
  var _useState281 = useState(false),
    _useState282 = _slicedToArray(_useState281, 2),
    autoAssessing = _useState282[0],
    setAutoAssessing = _useState282[1];

  // Generate state
  var _useState283 = useState(false),
    _useState284 = _slicedToArray(_useState283, 2),
    showGenerate = _useState284[0],
    setShowGenerate = _useState284[1];
  var _useState285 = useState(projectName ? projectName.toLowerCase().replace(/\s+/g, '-') : ''),
    _useState286 = _slicedToArray(_useState285, 2),
    repoName = _useState286[0],
    setRepoName = _useState286[1];
  var _useState287 = useState(false),
    _useState288 = _slicedToArray(_useState287, 2),
    generating = _useState288[0],
    setGenerating = _useState288[1];
  useEffect(function () {
    Promise.all([api.get('/git/project/' + projectId), api.get('/projects/' + projectId)]).then(function (_ref58) {
      var _ref60;
      var _ref59 = _slicedToArray(_ref58, 2),
        gitData = _ref59[0],
        projData = _ref59[1];
      setRepos(gitData.repositories || gitData.repos || []);
      setProject(projData.project || projData);
      if ((_ref60 = projData.project || projData) !== null && _ref60 !== void 0 && _ref60.repository_url) {
        setConnected({
          url: (projData.project || projData).repository_url
        });
      }
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  }, [projectId]);
  var handleConnect = /*#__PURE__*/function () {
    var _ref61 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
      var data, _t21;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.p = _context25.n) {
          case 0:
            if (!(!repoUrl || !ghToken)) {
              _context25.n = 1;
              break;
            }
            return _context25.a(2, toast('Repository URL and GitHub token are required', 'warning'));
          case 1:
            setConnecting(true);
            _context25.p = 2;
            _context25.n = 3;
            return api.post('/github/connect', {
              project_id: projectId,
              repo_url: repoUrl,
              github_token: ghToken
            });
          case 3:
            data = _context25.v;
            setConnected(data.repo);
            setShowConnect(false);
            toast('GitHub repository connected!', 'success');
            _context25.n = 5;
            break;
          case 4:
            _context25.p = 4;
            _t21 = _context25.v;
            toast(_t21.message, 'error');
          case 5:
            _context25.p = 5;
            setConnecting(false);
            return _context25.f(5);
          case 6:
            return _context25.a(2);
        }
      }, _callee25, null, [[2, 4, 5, 6]]);
    }));
    return function handleConnect() {
      return _ref61.apply(this, arguments);
    };
  }();
  var handleAnalyze = /*#__PURE__*/function () {
    var _ref62 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee26() {
      var data, _t22;
      return _regenerator().w(function (_context26) {
        while (1) switch (_context26.p = _context26.n) {
          case 0:
            if (ghToken) {
              _context26.n = 1;
              break;
            }
            return _context26.a(2, toast('Enter your GitHub token to analyze', 'warning'));
          case 1:
            setAnalyzing(true);
            setAnalysis(null);
            _context26.p = 2;
            _context26.n = 3;
            return api.post('/github/analyze', {
              project_id: projectId,
              github_token: ghToken
            });
          case 3:
            data = _context26.v;
            setAnalysis(data.analysis);
            toast('Repository analyzed!', 'success');
            _context26.n = 5;
            break;
          case 4:
            _context26.p = 4;
            _t22 = _context26.v;
            toast(_t22.message, 'error');
          case 5:
            _context26.p = 5;
            setAnalyzing(false);
            return _context26.f(5);
          case 6:
            return _context26.a(2);
        }
      }, _callee26, null, [[2, 4, 5, 6]]);
    }));
    return function handleAnalyze() {
      return _ref62.apply(this, arguments);
    };
  }();
  var handleAutoAssess = /*#__PURE__*/function () {
    var _ref63 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee27() {
      var data, _t23;
      return _regenerator().w(function (_context27) {
        while (1) switch (_context27.p = _context27.n) {
          case 0:
            if (ghToken) {
              _context27.n = 1;
              break;
            }
            return _context27.a(2, toast('GitHub token required', 'warning'));
          case 1:
            setAutoAssessing(true);
            _context27.p = 2;
            _context27.n = 3;
            return api.post('/github/auto-assess', {
              project_id: projectId,
              github_token: ghToken,
              types: ['code_quality', 'security', 'architecture']
            });
          case 3:
            data = _context27.v;
            toast("Created ".concat(data.assessments.length, " auto-assessment(s)! Review them in the Assessments tab."), 'success');
            _context27.n = 5;
            break;
          case 4:
            _context27.p = 4;
            _t23 = _context27.v;
            toast(_t23.message, 'error');
          case 5:
            _context27.p = 5;
            setAutoAssessing(false);
            return _context27.f(5);
          case 6:
            return _context27.a(2);
        }
      }, _callee27, null, [[2, 4, 5, 6]]);
    }));
    return function handleAutoAssess() {
      return _ref63.apply(this, arguments);
    };
  }();
  var handleGenerate = /*#__PURE__*/function () {
    var _ref64 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee28() {
      var data, _t24;
      return _regenerator().w(function (_context28) {
        while (1) switch (_context28.p = _context28.n) {
          case 0:
            if (repoName) {
              _context28.n = 1;
              break;
            }
            return _context28.a(2, toast('Repository name required', 'warning'));
          case 1:
            setGenerating(true);
            _context28.p = 2;
            _context28.n = 3;
            return api.post('/git/generate', {
              project_id: projectId,
              repo_name: repoName
            });
          case 3:
            toast('Repository generated!', 'success');
            setShowGenerate(false);
            setRepoName('');
            _context28.n = 4;
            return api.get('/git/project/' + projectId);
          case 4:
            data = _context28.v;
            setRepos(data.repositories || data.repos || []);
            _context28.n = 6;
            break;
          case 5:
            _context28.p = 5;
            _t24 = _context28.v;
            toast(_t24.message, 'error');
          case 6:
            _context28.p = 6;
            setGenerating(false);
            return _context28.f(6);
          case 7:
            return _context28.a(2);
        }
      }, _callee28, null, [[2, 5, 6, 7]]);
    }));
    return function handleGenerate() {
      return _ref64.apply(this, arguments);
    };
  }();
  var downloadRepo = function downloadRepo(repoId) {
    var token = api.getToken();
    window.open(API_BASE + '/git/' + repoId + '/download?token=' + token, '_blank');
  };
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-between"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "GitHub Integration"), !connected && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowConnect(true);
    }
  }, "Connect Repository"))), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, connected ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex-between mb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 14
    }
  }, connected.name || connected.url), connected.description && /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-muted",
    style: {
      marginTop: 4
    }
  }, connected.description), connected.language && /*#__PURE__*/React.createElement("span", {
    className: "badge badge-info",
    style: {
      marginTop: 6
    }
  }, connected.language)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: function onClick() {
      return setShowConnect(true);
    }
  }, "Change"))), /*#__PURE__*/React.createElement("div", {
    className: "form-group",
    style: {
      maxWidth: 500
    }
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label text-sm"
  }, "GitHub Token ", /*#__PURE__*/React.createElement("span", {
    className: "text-muted"
  }, "(needed for analysis, not stored)")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "ghp_...",
    value: ghToken,
    onChange: function onChange(e) {
      return setGhToken(e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: handleAnalyze,
    disabled: analyzing || !ghToken
  }, analyzing ? 'Analyzing...' : 'Analyze Repository'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    onClick: handleAutoAssess,
    disabled: autoAssessing || !ghToken
  }, autoAssessing ? 'Creating Assessments...' : 'Auto-Assess (Code Quality, Security, Architecture)')), analysis && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 14,
      marginBottom: 12
    }
  }, "Repository Analysis"), /*#__PURE__*/React.createElement("div", {
    className: "health-cards",
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, analysis.repo.total_files), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Files")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, Object.keys(analysis.repo.languages || {}).length), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Languages")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, analysis.repo.open_issues), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Open Issues")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric",
    style: {
      color: analysis.repo.has_branch_protection ? 'var(--success)' : 'var(--danger)'
    }
  }, analysis.repo.has_branch_protection ? 'Yes' : 'No'), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Branch Protection"))), Object.entries(analysis.assessments).map(function (_ref65) {
    var _ref66 = _slicedToArray(_ref65, 2),
      type = _ref66[0],
      criteria = _ref66[1];
    var avg = criteria.reduce(function (s, c) {
      return s + c.score;
    }, 0) / criteria.length;
    return /*#__PURE__*/React.createElement("div", {
      key: type,
      className: "card mb-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "card-body",
      style: {
        padding: '12px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex-between mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 600,
        fontSize: 13
      }
    }, ASSESSMENT_LABELS[type] || type), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700,
        fontSize: 14,
        color: avg >= 70 ? 'var(--success)' : avg >= 40 ? 'var(--warning)' : 'var(--danger)'
      }
    }, Math.round(avg), "%")), criteria.map(function (c, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 4,
          fontSize: 12
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          minWidth: 140,
          color: 'var(--text-secondary)'
        }
      }, c.name), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          height: 6,
          background: 'var(--light)',
          borderRadius: 3,
          overflow: 'hidden'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: c.score + '%',
          height: '100%',
          borderRadius: 3,
          background: c.score >= 70 ? 'var(--success)' : c.score >= 40 ? 'var(--warning)' : 'var(--danger)'
        }
      })), /*#__PURE__*/React.createElement("span", {
        style: {
          minWidth: 30,
          textAlign: 'right',
          fontWeight: 600,
          color: c.auto ? c.score >= 70 ? 'var(--success)' : 'var(--danger)' : 'var(--text-muted)'
        }
      }, c.auto ? c.score + '%' : 'Manual'));
    })));
  }))) : /*#__PURE__*/React.createElement("div", {
    className: "empty-state",
    style: {
      padding: '24px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state-icon",
    style: {
      fontSize: 32
    }
  }, "\uD83D\uDD17"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 15
    }
  }, "No GitHub Repository Connected"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13
    }
  }, "Connect a GitHub repository to auto-analyze code quality, security, and architecture."), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: function onClick() {
      return setShowConnect(true);
    }
  }, "Connect Repository")))), showConnect && /*#__PURE__*/React.createElement(Modal, {
    title: "Connect GitHub Repository",
    onClose: function onClose() {
      return setShowConnect(false);
    },
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: function onClick() {
        return setShowConnect(false);
      }
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleConnect,
      disabled: connecting
    }, connecting ? 'Connecting...' : 'Connect'))
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Repository URL ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "https://github.com/owner/repo",
    value: repoUrl,
    onChange: function onChange(e) {
      return setRepoUrl(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "form-hint"
  }, "Enter the full URL or owner/repo format")), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "GitHub Personal Access Token ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "ghp_...",
    value: ghToken,
    onChange: function onChange(e) {
      return setGhToken(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "form-hint"
  }, "Needs 'repo' scope. Token is used for this session only and not stored permanently."))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-between"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Generated Repositories"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowGenerate(true);
    }
  }, "+ Generate Scaffold"))), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, repos.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "\uD83D\uDD17",
    title: "No generated repositories",
    description: "Generate a project scaffold with SRS docs, CI/CD templates, and quality gates.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: function onClick() {
        return setShowGenerate(true);
      }
    }, "Generate Repository")
  }) : repos.map(function (r) {
    return /*#__PURE__*/React.createElement("div", {
      key: r.id || r._id,
      className: "git-repo-card"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "git-repo-name"
    }, r.repo_name || r.name), /*#__PURE__*/React.createElement("div", {
      className: "git-repo-meta"
    }, "Generated ", formatDate(r.created_at), r.include_srs ? ' | SRS included' : '', r.include_knowledge ? ' | Knowledge included' : '')), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary btn-sm",
      onClick: function onClick() {
        return downloadRepo(r.id || r._id);
      }
    }, "Download ZIP"));
  }))), showGenerate && /*#__PURE__*/React.createElement(Modal, {
    title: "Generate Project Repository",
    onClose: function onClose() {
      return setShowGenerate(false);
    },
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: function onClick() {
        return setShowGenerate(false);
      }
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: handleGenerate,
      disabled: generating
    }, generating ? 'Generating...' : 'Generate'))
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Repository Name ", /*#__PURE__*/React.createElement("span", {
    className: "required"
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "my-project",
    value: repoName,
    onChange: function onChange(e) {
      return setRepoName(e.target.value);
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "form-hint"
  }, "Alphanumeric with hyphens and underscores only"))));
}

// ============================================================
// Deploy Tab
// ============================================================

function DeployTab(_ref67) {
  var projectId = _ref67.projectId,
    project = _ref67.project;
  var _useState289 = useState(null),
    _useState290 = _slicedToArray(_useState289, 2),
    deployStatus = _useState290[0],
    setDeployStatus = _useState290[1];
  var _useState291 = useState(true),
    _useState292 = _slicedToArray(_useState291, 2),
    loading = _useState292[0],
    setLoading = _useState292[1];
  var _useState293 = useState(false),
    _useState294 = _slicedToArray(_useState293, 2),
    deploying = _useState294[0],
    setDeploying = _useState294[1];
  var _useState295 = useState(false),
    _useState296 = _slicedToArray(_useState295, 2),
    pulling = _useState296[0],
    setPulling = _useState296[1];
  var _useState297 = useState(false),
    _useState298 = _slicedToArray(_useState297, 2),
    rollingBack = _useState298[0],
    setRollingBack = _useState298[1];
  var _useState299 = useState(false),
    _useState300 = _slicedToArray(_useState299, 2),
    undeploying = _useState300[0],
    setUndeploying = _useState300[1];
  var _useState301 = useState(null),
    _useState302 = _slicedToArray(_useState301, 2),
    showLog = _useState302[0],
    setShowLog = _useState302[1];
  var _useState303 = useState(false),
    _useState304 = _slicedToArray(_useState303, 2),
    showConfirmUndeploy = _useState304[0],
    setShowConfirmUndeploy = _useState304[1];
  var toast = useToast();
  var loadStatus = function loadStatus() {
    api.get('/deploy/' + projectId + '/status').then(function (d) {
      return setDeployStatus(d);
    })["catch"](function (e) {
      return toast(e.message, 'error');
    })["finally"](function () {
      return setLoading(false);
    });
  };
  useEffect(function () {
    loadStatus();
  }, [projectId]);
  var handleDeploy = /*#__PURE__*/function () {
    var _ref68 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee29() {
      var repoName, result, _t25;
      return _regenerator().w(function (_context29) {
        while (1) switch (_context29.p = _context29.n) {
          case 0:
            if (project.repository_url) {
              _context29.n = 1;
              break;
            }
            return _context29.a(2, toast('Connect a GitHub repository first (Git tab)', 'warning'));
          case 1:
            setDeploying(true);
            _context29.p = 2;
            repoName = project.repository_url.split('/').slice(-2).join('/');
            _context29.n = 3;
            return api.post('/deploy', {
              project_id: projectId,
              repo_url: project.repository_url,
              repo_name: repoName,
              is_private: true
            });
          case 3:
            result = _context29.v;
            if (result.status === 'failed') {
              toast('Deployment failed: ' + (result.error || 'Unknown error'), 'error');
              setShowLog(result.log ? result.log.join('\n') : null);
            } else {
              toast('Deployed successfully!', 'success');
            }
            loadStatus();
            _context29.n = 5;
            break;
          case 4:
            _context29.p = 4;
            _t25 = _context29.v;
            toast(_t25.message, 'error');
          case 5:
            _context29.p = 5;
            setDeploying(false);
            return _context29.f(5);
          case 6:
            return _context29.a(2);
        }
      }, _callee29, null, [[2, 4, 5, 6]]);
    }));
    return function handleDeploy() {
      return _ref68.apply(this, arguments);
    };
  }();
  var handlePull = /*#__PURE__*/function () {
    var _ref69 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee30() {
      var result, _t26;
      return _regenerator().w(function (_context30) {
        while (1) switch (_context30.p = _context30.n) {
          case 0:
            setPulling(true);
            _context30.p = 1;
            _context30.n = 2;
            return api.post('/deploy/' + projectId + '/pull');
          case 2:
            result = _context30.v;
            toast('Pulled latest changes!', 'success');
            if (result.log) setShowLog(result.log.join('\n'));
            loadStatus();
            _context30.n = 4;
            break;
          case 3:
            _context30.p = 3;
            _t26 = _context30.v;
            toast(_t26.message, 'error');
          case 4:
            _context30.p = 4;
            setPulling(false);
            return _context30.f(4);
          case 5:
            return _context30.a(2);
        }
      }, _callee30, null, [[1, 3, 4, 5]]);
    }));
    return function handlePull() {
      return _ref69.apply(this, arguments);
    };
  }();
  var handleRollback = /*#__PURE__*/function () {
    var _ref70 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee31() {
      var result, _t27;
      return _regenerator().w(function (_context31) {
        while (1) switch (_context31.p = _context31.n) {
          case 0:
            setRollingBack(true);
            _context31.p = 1;
            _context31.n = 2;
            return api.post('/deploy/' + projectId + '/rollback');
          case 2:
            result = _context31.v;
            toast('Rolled back successfully!', 'success');
            if (result.log) setShowLog(result.log.join('\n'));
            loadStatus();
            _context31.n = 4;
            break;
          case 3:
            _context31.p = 3;
            _t27 = _context31.v;
            toast(_t27.message, 'error');
          case 4:
            _context31.p = 4;
            setRollingBack(false);
            return _context31.f(4);
          case 5:
            return _context31.a(2);
        }
      }, _callee31, null, [[1, 3, 4, 5]]);
    }));
    return function handleRollback() {
      return _ref70.apply(this, arguments);
    };
  }();
  var handleUndeploy = /*#__PURE__*/function () {
    var _ref71 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee32() {
      var _t28;
      return _regenerator().w(function (_context32) {
        while (1) switch (_context32.p = _context32.n) {
          case 0:
            setUndeploying(true);
            _context32.p = 1;
            _context32.n = 2;
            return api.post('/deploy/' + projectId + '/undeploy');
          case 2:
            toast('Site undeployed', 'success');
            setShowConfirmUndeploy(false);
            loadStatus();
            _context32.n = 4;
            break;
          case 3:
            _context32.p = 3;
            _t28 = _context32.v;
            toast(_t28.message, 'error');
          case 4:
            _context32.p = 4;
            setUndeploying(false);
            return _context32.f(4);
          case 5:
            return _context32.a(2);
        }
      }, _callee32, null, [[1, 3, 4, 5]]);
    }));
    return function handleUndeploy() {
      return _ref71.apply(this, arguments);
    };
  }();
  if (loading) return React.createElement(Loading);
  var statusColors = {
    deployed: 'var(--success)',
    in_progress: 'var(--warning)',
    failed: 'var(--danger)',
    rolled_back: 'var(--warning)',
    undeployed: 'var(--text-muted)',
    not_deployed: 'var(--text-muted)',
    pending: 'var(--info)'
  };
  var isDeployed = deployStatus && deployStatus.deployed;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-between"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Deployment"), /*#__PURE__*/React.createElement("span", {
    className: "badge",
    style: {
      background: statusColors[deployStatus === null || deployStatus === void 0 ? void 0 : deployStatus.status] || 'var(--text-muted)',
      color: '#fff',
      padding: '4px 12px',
      borderRadius: 12,
      fontSize: 12,
      fontWeight: 600,
      textTransform: 'uppercase'
    }
  }, ((deployStatus === null || deployStatus === void 0 ? void 0 : deployStatus.status) || 'not_deployed').replace(/_/g, ' ')))), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, isDeployed ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "health-cards",
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric",
    style: {
      fontSize: 14,
      wordBreak: 'break-all'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: deployStatus.url,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: 'var(--primary)'
    }
  }, deployStatus.url)), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Deploy URL")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, deployStatus.git_branch || '-'), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Branch")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric",
    style: {
      fontSize: 12
    }
  }, deployStatus.git_last_commit || '-'), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Last Commit")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, deployStatus.project_type || '-'), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Type")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, deployStatus.file_count || 0), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Files")), /*#__PURE__*/React.createElement("div", {
    className: "health-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "health-metric"
  }, deployStatus.disk_size || '-'), /*#__PURE__*/React.createElement("div", {
    className: "health-label"
  }, "Disk Size"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: handlePull,
    disabled: pulling
  }, pulling ? 'Pulling...' : 'Pull Latest'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    onClick: handleRollback,
    disabled: rollingBack
  }, rollingBack ? 'Rolling back...' : 'Rollback'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: handleDeploy,
    disabled: deploying
  }, deploying ? 'Redeploying...' : 'Redeploy'), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      background: 'var(--danger)',
      color: '#fff',
      border: 'none'
    },
    onClick: function onClick() {
      return setShowConfirmUndeploy(true);
    },
    disabled: undeploying
  }, "Undeploy"))) : /*#__PURE__*/React.createElement("div", {
    className: "empty-state",
    style: {
      padding: '24px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state-icon",
    style: {
      fontSize: 32
    }
  }, "\uD83D\uDE80"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 15
    }
  }, "Not Deployed"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13
    }
  }, project.repository_url ? 'Click Deploy to clone, build, and publish this project.' : 'Connect a GitHub repository in the Git tab first, then deploy.'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: handleDeploy,
    disabled: deploying || !project.repository_url
  }, deploying ? 'Deploying...' : 'Deploy Now'), deploying && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: 'var(--text-muted)',
      marginTop: 8
    }
  }, "This may take a minute for npm install/build...")))), deployStatus && deployStatus.history && deployStatus.history.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16
    }
  }, "Deploy History")), /*#__PURE__*/React.createElement("div", {
    className: "card-body",
    style: {
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("table", {
    className: "table",
    style: {
      width: '100%',
      borderCollapse: 'collapse'
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '8px 12px',
      textAlign: 'left',
      fontSize: 12,
      fontWeight: 600,
      borderBottom: '1px solid var(--border)'
    }
  }, "Status"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '8px 12px',
      textAlign: 'left',
      fontSize: 12,
      fontWeight: 600,
      borderBottom: '1px solid var(--border)'
    }
  }, "URL"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '8px 12px',
      textAlign: 'left',
      fontSize: 12,
      fontWeight: 600,
      borderBottom: '1px solid var(--border)'
    }
  }, "Created"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '8px 12px',
      textAlign: 'left',
      fontSize: 12,
      fontWeight: 600,
      borderBottom: '1px solid var(--border)'
    }
  }, "Completed"), /*#__PURE__*/React.createElement("th", {
    style: {
      padding: '8px 12px',
      textAlign: 'left',
      fontSize: 12,
      fontWeight: 600,
      borderBottom: '1px solid var(--border)'
    }
  }, "Log"))), /*#__PURE__*/React.createElement("tbody", null, deployStatus.history.map(function (h, i) {
    return /*#__PURE__*/React.createElement("tr", {
      key: h.id || i
    }, /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px 12px',
        fontSize: 12,
        borderBottom: '1px solid var(--border)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: statusColors[h.status] || 'var(--text-muted)',
        fontWeight: 600,
        textTransform: 'uppercase'
      }
    }, h.status)), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px 12px',
        fontSize: 12,
        borderBottom: '1px solid var(--border)'
      }
    }, h.deploy_url ? /*#__PURE__*/React.createElement("a", {
      href: h.deploy_url,
      target: "_blank",
      rel: "noopener noreferrer"
    }, h.deploy_url) : '-'), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px 12px',
        fontSize: 12,
        borderBottom: '1px solid var(--border)'
      }
    }, h.created_at ? new Date(h.created_at).toLocaleString() : '-'), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px 12px',
        fontSize: 12,
        borderBottom: '1px solid var(--border)'
      }
    }, h.completed_at ? new Date(h.completed_at).toLocaleString() : '-'), /*#__PURE__*/React.createElement("td", {
      style: {
        padding: '8px 12px',
        fontSize: 12,
        borderBottom: '1px solid var(--border)'
      }
    }, h.log ? /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary btn-sm",
      onClick: function onClick() {
        return setShowLog(h.log);
      }
    }, "View Log") : '-'));
  }))))), showLog && /*#__PURE__*/React.createElement(Modal, {
    title: "Deploy Log",
    onClose: function onClose() {
      return setShowLog(null);
    },
    footer: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: function onClick() {
        return setShowLog(null);
      }
    }, "Close")
  }, /*#__PURE__*/React.createElement("pre", {
    style: {
      background: 'var(--dark)',
      color: 'var(--light)',
      padding: 16,
      borderRadius: 8,
      fontSize: 12,
      maxHeight: 400,
      overflow: 'auto',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word'
    }
  }, showLog)), showConfirmUndeploy && /*#__PURE__*/React.createElement(Modal, {
    title: "Confirm Undeploy",
    onClose: function onClose() {
      return setShowConfirmUndeploy(false);
    },
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: function onClick() {
        return setShowConfirmUndeploy(false);
      }
    }, "Cancel"), /*#__PURE__*/React.createElement("button", {
      className: "btn",
      style: {
        background: 'var(--danger)',
        color: '#fff',
        border: 'none'
      },
      onClick: handleUndeploy,
      disabled: undeploying
    }, undeploying ? 'Undeploying...' : 'Yes, Undeploy'))
  }, /*#__PURE__*/React.createElement("p", null, "Are you sure you want to undeploy this site? The symlink will be removed and the site will no longer be accessible. The source files will remain on disk.")));
}

// ============================================================
// Settings / Profile Page
// ============================================================

function SettingsPage() {
  var _useAuth6 = useAuth(),
    user = _useAuth6.user,
    updateUser = _useAuth6.updateUser;
  var _useState305 = useState({
      first_name: (user === null || user === void 0 ? void 0 : user.first_name) || '',
      last_name: (user === null || user === void 0 ? void 0 : user.last_name) || '',
      email: (user === null || user === void 0 ? void 0 : user.email) || '',
      division: (user === null || user === void 0 ? void 0 : user.division) || 'fullstack'
    }),
    _useState306 = _slicedToArray(_useState305, 2),
    form = _useState306[0],
    setForm = _useState306[1];
  var _useState307 = useState(false),
    _useState308 = _slicedToArray(_useState307, 2),
    saving = _useState308[0],
    setSaving = _useState308[1];
  var toast = useToast();
  var set = function set(k, v) {
    return setForm(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, k, v));
    });
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref72 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee33(e) {
      var data, _t29;
      return _regenerator().w(function (_context33) {
        while (1) switch (_context33.p = _context33.n) {
          case 0:
            e.preventDefault();
            setSaving(true);
            _context33.p = 1;
            _context33.n = 2;
            return api.put('/auth/profile', form);
          case 2:
            data = _context33.v;
            updateUser(data.user || _objectSpread(_objectSpread({}, user), form));
            toast('Profile updated!', 'success');
            _context33.n = 4;
            break;
          case 3:
            _context33.p = 3;
            _t29 = _context33.v;
            toast(_t29.message, 'error');
          case 4:
            _context33.p = 4;
            setSaving(false);
            return _context33.f(4);
          case 5:
            return _context33.a(2);
        }
      }, _callee33, null, [[1, 3, 4, 5]]);
    }));
    return function handleSave(_x11) {
      return _ref72.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Settings"), /*#__PURE__*/React.createElement("p", null, "Manage your account and preferences"))), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Profile Information")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSave
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "First Name"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    value: form.first_name,
    onChange: function onChange(e) {
      return set('first_name', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Last Name"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    value: form.last_name,
    onChange: function onChange(e) {
      return set('last_name', e.target.value);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Email"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "email",
    value: form.email,
    onChange: function onChange(e) {
      return set('email', e.target.value);
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Division"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.division,
    onChange: function onChange(e) {
      return set('division', e.target.value);
    }
  }, DIVISIONS.map(function (d) {
    return /*#__PURE__*/React.createElement("option", {
      key: d,
      value: d
    }, d.charAt(0).toUpperCase() + d.slice(1));
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    type: "submit",
    disabled: saving
  }, saving ? 'Saving...' : 'Save Changes')))), /*#__PURE__*/React.createElement("div", {
    className: "card mt-6",
    style: {
      maxWidth: 600
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "About CodeyBee")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.7,
      color: 'var(--text-secondary)',
      marginBottom: 12
    }
  }, "CodeyBee is a comprehensive code quality platform built by ", /*#__PURE__*/React.createElement("a", {
    href: "https://www.aibizhive.com",
    target: "_blank",
    rel: "noopener"
  }, "AI BizHive"), ". It helps teams build better software through structured requirements, quality assessments, task management, and team coaching."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, "Build Better Code, Together."))));
}

// ============================================================
// Interactive Onboarding - Codey as Guide
// ============================================================

function OnboardingOverlay(_ref73) {
  var onComplete = _ref73.onComplete;
  var _useAuth7 = useAuth(),
    user = _useAuth7.user;
  var _useState309 = useState(0),
    _useState310 = _slicedToArray(_useState309, 2),
    step = _useState310[0],
    setStep = _useState310[1];
  var _useState311 = useState([]),
    _useState312 = _slicedToArray(_useState311, 2),
    chatMessages = _useState312[0],
    setChatMessages = _useState312[1];
  var _useState313 = useState(''),
    _useState314 = _slicedToArray(_useState313, 2),
    input = _useState314[0],
    setInput = _useState314[1];
  var _useState315 = useState(false),
    _useState316 = _slicedToArray(_useState315, 2),
    typing = _useState316[0],
    setTyping = _useState316[1];
  var messagesEndRef = useRef(null);
  var scrollToBottom = function scrollToBottom() {
    setTimeout(function () {
      var _messagesEndRef$curre;
      return (_messagesEndRef$curre = messagesEndRef.current) === null || _messagesEndRef$curre === void 0 ? void 0 : _messagesEndRef$curre.scrollIntoView({
        behavior: 'smooth'
      });
    }, 50);
  };
  useEffect(function () {
    scrollToBottom();
  }, [chatMessages]);

  // Start conversation on mount
  useEffect(function () {
    var firstName = (user === null || user === void 0 ? void 0 : user.first_name) || 'there';
    addCodeyMessage("Hey ".concat(firstName, "! I'm **Codey**, your AI Code Quality Coach.\n\n") + "Welcome to **CodeyBee** - a platform for building enterprise-grade software with structured quality practices.\n\n" + "Before I show you around, I'd love to understand where you're coming from so I can be most helpful.\n\n" + "**What best describes you?**\n\n" + "**A)** I'm new to software development\n" + "**B)** I'm a developer, but new to enterprise practices\n" + "**C)** I'm experienced - just learning the platform\n" + "**D)** I'm exploring AI in enterprise software\n\n" + "Type a letter, or just tell me what you're working on!");
  }, []);
  function addCodeyMessage(text) {
    setTyping(true);
    setTimeout(function () {
      setChatMessages(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          role: 'assistant',
          content: text
        }]);
      });
      setTyping(false);
    }, 600);
  }
  function handleSend() {
    var msg = input.trim();
    if (!msg) return;
    setInput('');
    setChatMessages(function (prev) {
      return [].concat(_toConsumableArray(prev), [{
        role: 'user',
        content: msg
      }]);
    });

    // Process via the Codey chat API for intelligent adaptive responses
    setTyping(true);
    api.post('/codey/chat', {
      message: msg
    }).then(function (data) {
      setChatMessages(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          role: 'assistant',
          content: data.response
        }]);
      });
      setTyping(false);
      // After first exchange, show the platform tour option
      if (step === 0) setStep(1);
    })["catch"](function () {
      setChatMessages(function (prev) {
        return [].concat(_toConsumableArray(prev), [{
          role: 'assistant',
          content: "Let me show you around the platform instead! Click **Start Tour** below."
        }]);
      });
      setTyping(false);
      setStep(1);
    });
  }
  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }
  var tourSteps = [{
    icon: "\uD83D\uDCC1",
    title: 'Projects',
    desc: 'Everything starts here. Create a project to organize your SRS, tasks, assessments, and code.'
  }, {
    icon: "\uD83D\uDCDD",
    title: 'SRS Documents',
    desc: 'Write clear requirements using the IEEE 830 standard. Testable, traceable, and version-controlled.'
  }, {
    icon: "\u2611",
    title: 'Tasks',
    desc: 'Break work into division-based tasks (Frontend, Backend, QA, Deployment, Fullstack). Async collaboration via comments.'
  }, {
    icon: "\uD83D\uDCCA",
    title: 'Assessments',
    desc: '8 quality gates including AI Readiness and AI Evaluation. Score your project against enterprise standards.'
  }, {
    icon: "\uD83D\uDCDA",
    title: 'Knowledge Base',
    desc: 'Store your team\'s rules, guidelines, templates, and standards. Your single source of truth.'
  }, {
    icon: "\uD83C\uDFAF",
    title: 'Coaching',
    desc: 'Schedule development sessions using proven frameworks (GROW, SBI). Track action items and growth.'
  }, {
    icon: "\uD83D\uDD17",
    title: 'Git Repos',
    desc: 'Generate a complete project scaffold with SRS docs, knowledge base, CI/CD templates, and assessment records.'
  }, {
    icon: "\uD83D\uDC1D",
    title: 'Codey (Me!)',
    desc: 'I\'m always here in the bottom-right corner. Ask me anything about code quality, security, architecture, AI, or how to use the platform.'
  }];
  var renderMarkdown = function renderMarkdown(text) {
    return text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/^- (.+)$/gm, "<span style=\"display:block;padding-left:12px\">\u2022 $1</span>").replace(/^(\d+)\. (.+)$/gm, '<span style="display:block;padding-left:12px">$1. $2</span>').replace(/\n/g, '<br/>');
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "onboarding-overlay"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-logo"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("h1", null, "Welcome to CodeyBee"), /*#__PURE__*/React.createElement("p", null, "Build Better Code, Together")), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-chat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-messages"
  }, chatMessages.map(function (msg, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "onboarding-msg ".concat(msg.role)
    }, /*#__PURE__*/React.createElement("div", {
      className: "onboarding-msg-avatar"
    }, msg.role === 'assistant' ? "\uD83D\uDC1D" : "\uD83D\uDC64"), /*#__PURE__*/React.createElement("div", {
      className: "onboarding-msg-bubble",
      dangerouslySetInnerHTML: {
        __html: msg.role === 'assistant' ? renderMarkdown(msg.content) : msg.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      }
    }));
  }), typing && /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg assistant"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg-avatar"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg-bubble"
  }, /*#__PURE__*/React.createElement("em", null, "Codey is typing..."))), /*#__PURE__*/React.createElement("div", {
    ref: messagesEndRef
  })), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-input-area"
  }, /*#__PURE__*/React.createElement("textarea", {
    value: input,
    onChange: function onChange(e) {
      return setInput(e.target.value);
    },
    onKeyDown: handleKeyDown,
    placeholder: "Chat with Codey...",
    rows: 1,
    disabled: typing
  }), /*#__PURE__*/React.createElement("button", {
    onClick: handleSend,
    disabled: !input.trim() || typing,
    className: "btn btn-primary btn-sm"
  }, "Send"))), step >= 1 && /*#__PURE__*/React.createElement("div", {
    className: "onboarding-tour"
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-heading)',
      fontSize: 16,
      marginBottom: 12
    }
  }, "Platform Overview"), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-tour-grid"
  }, tourSteps.map(function (s, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "onboarding-tour-card"
    }, /*#__PURE__*/React.createElement("span", {
      className: "onboarding-tour-icon"
    }, s.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, s.title), /*#__PURE__*/React.createElement("p", null, s.desc)));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-footer"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    onClick: onComplete
  }, "Skip for now"), step >= 1 && /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-lg",
    onClick: onComplete
  }, "Let's Get Started!"))));
}

// ============================================================
// Codey - AI Chat Bot (Claude-Powered)
// ============================================================

function CodeyChat() {
  var _useState317 = useState(false),
    _useState318 = _slicedToArray(_useState317, 2),
    open = _useState318[0],
    setOpen = _useState318[1];
  var _useState319 = useState([]),
    _useState320 = _slicedToArray(_useState319, 2),
    messages = _useState320[0],
    setMessages = _useState320[1];
  var _useState321 = useState(''),
    _useState322 = _slicedToArray(_useState321, 2),
    input = _useState322[0],
    setInput = _useState322[1];
  var _useState323 = useState(false),
    _useState324 = _slicedToArray(_useState323, 2),
    loading = _useState324[0],
    setLoading = _useState324[1];
  var _useState325 = useState(null),
    _useState326 = _slicedToArray(_useState325, 2),
    conversationId = _useState326[0],
    setConversationId = _useState326[1];
  var _useState327 = useState('checking'),
    _useState328 = _slicedToArray(_useState327, 2),
    codeyMode = _useState328[0],
    setCodeyMode = _useState328[1];
  var _useState329 = useState(false),
    _useState330 = _slicedToArray(_useState329, 2),
    hasApiKey = _useState330[0],
    setHasApiKey = _useState330[1];
  var _useState331 = useState(false),
    _useState332 = _slicedToArray(_useState331, 2),
    showSettings = _useState332[0],
    setShowSettings = _useState332[1];
  var _useState333 = useState(''),
    _useState334 = _slicedToArray(_useState333, 2),
    apiKeyInput = _useState334[0],
    setApiKeyInput = _useState334[1];
  var _useState335 = useState(false),
    _useState336 = _slicedToArray(_useState335, 2),
    savingKey = _useState336[0],
    setSavingKey = _useState336[1];
  var _useState337 = useState([]),
    _useState338 = _slicedToArray(_useState337, 2),
    conversations = _useState338[0],
    setConversations = _useState338[1];
  var _useState339 = useState(false),
    _useState340 = _slicedToArray(_useState339, 2),
    showHistory = _useState340[0],
    setShowHistory = _useState340[1];
  var messagesEndRef = useRef(null);
  var textareaRef = useRef(null);
  var location = useLocation();

  // Extract project ID from URL if we're in a project
  var projectId = useMemo(function () {
    var match = location.pathname.match(/\/projects\/([a-f0-9-]+)/);
    return match ? match[1] : null;
  }, [location.pathname]);
  var scrollToBottom = useCallback(function () {
    setTimeout(function () {
      var _messagesEndRef$curre2;
      (_messagesEndRef$curre2 = messagesEndRef.current) === null || _messagesEndRef$curre2 === void 0 || _messagesEndRef$curre2.scrollIntoView({
        behavior: 'smooth'
      });
    }, 50);
  }, []);
  useEffect(function () {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Check API key status on mount
  useEffect(function () {
    api.get('/codey/settings').then(function (d) {
      setHasApiKey(d.has_api_key);
      setCodeyMode(d.has_api_key ? 'ai' : 'setup-required');
    })["catch"](function () {
      return setCodeyMode('setup-required');
    });
  }, []);

  // Load conversation history
  var loadConversations = useCallback(function () {
    api.get('/codey/conversations').then(function (d) {
      return setConversations(d.conversations || []);
    })["catch"](function () {});
  }, []);
  useEffect(function () {
    if (open) loadConversations();
  }, [open, loadConversations]);

  // Load a specific conversation
  var loadConversation = /*#__PURE__*/function () {
    var _ref74 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee34(conv) {
      var data, _t30;
      return _regenerator().w(function (_context34) {
        while (1) switch (_context34.p = _context34.n) {
          case 0:
            setConversationId(conv.id);
            setShowHistory(false);
            setLoading(true);
            _context34.p = 1;
            _context34.n = 2;
            return api.get('/codey/conversations/' + conv.id + '/messages');
          case 2:
            data = _context34.v;
            setMessages((data.messages || []).map(function (m) {
              return {
                role: m.role,
                content: m.content
              };
            }));
            _context34.n = 4;
            break;
          case 3:
            _context34.p = 3;
            _t30 = _context34.v;
            setMessages([]);
          case 4:
            _context34.p = 4;
            setLoading(false);
            return _context34.f(4);
          case 5:
            return _context34.a(2);
        }
      }, _callee34, null, [[1, 3, 4, 5]]);
    }));
    return function loadConversation(_x12) {
      return _ref74.apply(this, arguments);
    };
  }();

  // Delete a conversation
  var deleteConversation = /*#__PURE__*/function () {
    var _ref75 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee35(convId, e) {
      var _t31;
      return _regenerator().w(function (_context35) {
        while (1) switch (_context35.p = _context35.n) {
          case 0:
            e.stopPropagation();
            _context35.p = 1;
            _context35.n = 2;
            return api.del('/codey/conversations/' + convId);
          case 2:
            setConversations(function (prev) {
              return prev.filter(function (c) {
                return c.id !== convId;
              });
            });
            if (conversationId === convId) {
              newConversation();
            }
            _context35.n = 4;
            break;
          case 3:
            _context35.p = 3;
            _t31 = _context35.v;
          case 4:
            return _context35.a(2);
        }
      }, _callee35, null, [[1, 3]]);
    }));
    return function deleteConversation(_x13, _x14) {
      return _ref75.apply(this, arguments);
    };
  }();

  // Save API key
  var saveApiKey = /*#__PURE__*/function () {
    var _ref76 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee36() {
      var _t32;
      return _regenerator().w(function (_context36) {
        while (1) switch (_context36.p = _context36.n) {
          case 0:
            if (apiKeyInput.trim()) {
              _context36.n = 1;
              break;
            }
            return _context36.a(2);
          case 1:
            setSavingKey(true);
            _context36.p = 2;
            _context36.n = 3;
            return api.post('/codey/settings', {
              anthropic_api_key: apiKeyInput.trim()
            });
          case 3:
            setHasApiKey(true);
            setCodeyMode('ai');
            setShowSettings(false);
            setApiKeyInput('');
            _context36.n = 5;
            break;
          case 4:
            _context36.p = 4;
            _t32 = _context36.v;
            alert('Failed to save API key: ' + _t32.message);
          case 5:
            _context36.p = 5;
            setSavingKey(false);
            return _context36.f(5);
          case 6:
            return _context36.a(2);
        }
      }, _callee36, null, [[2, 4, 5, 6]]);
    }));
    return function saveApiKey() {
      return _ref76.apply(this, arguments);
    };
  }();
  var sendMessage = /*#__PURE__*/function () {
    var _ref77 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee37(text) {
      var msg, data, _t33;
      return _regenerator().w(function (_context37) {
        while (1) switch (_context37.p = _context37.n) {
          case 0:
            msg = (text || input).trim();
            if (!(!msg || loading)) {
              _context37.n = 1;
              break;
            }
            return _context37.a(2);
          case 1:
            setInput('');
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [{
                role: 'user',
                content: msg
              }]);
            });
            setLoading(true);
            _context37.p = 2;
            _context37.n = 3;
            return api.post('/codey/chat', {
              message: msg,
              conversation_id: conversationId,
              project_id: projectId
            });
          case 3:
            data = _context37.v;
            setConversationId(data.conversation_id);
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [{
                role: 'assistant',
                content: data.response
              }]);
            });
            if (data.needs_setup) {
              setCodeyMode('setup-required');
              setHasApiKey(false);
            }
            _context37.n = 5;
            break;
          case 4:
            _context37.p = 4;
            _t33 = _context37.v;
            setMessages(function (prev) {
              return [].concat(_toConsumableArray(prev), [{
                role: 'assistant',
                content: "Sorry, I hit a snag. Could you try again? If the problem persists, check your API key in the settings (gear icon)."
              }]);
            });
          case 5:
            _context37.p = 5;
            setLoading(false);
            return _context37.f(5);
          case 6:
            return _context37.a(2);
        }
      }, _callee37, null, [[2, 4, 5, 6]]);
    }));
    return function sendMessage(_x15) {
      return _ref77.apply(this, arguments);
    };
  }();
  var handleKeyDown = function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  var newConversation = function newConversation() {
    setMessages([]);
    setConversationId(null);
    setShowHistory(false);
    setShowSettings(false);
  };
  var renderMarkdown = function renderMarkdown(text) {
    return text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/^- (.+)$/gm, "<span style=\"display:block;padding-left:12px\">\u2022 $1</span>").replace(/^(\d+)\. (.+)$/gm, '<span style="display:block;padding-left:12px">$1. $2</span>').replace(/\n/g, '<br/>');
  };
  var suggestions = ['Help me write an SRS', 'Code quality tips', 'Security best practices', 'How to run assessments', 'Async workflow tips', 'My project status'];
  if (!open) {
    return /*#__PURE__*/React.createElement("button", {
      className: "codey-fab",
      onClick: function onClick() {
        return setOpen(true);
      },
      title: "Chat with Codey"
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "#222429",
      strokeWidth: "2.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M12 3c-4.97 0-9 3.13-9 7 0 2.38 1.41 4.5 3.6 5.85L5 21l4.5-2.5c.8.17 1.64.25 2.5.25 4.97 0 9-3.13 9-7s-4.03-7-9-7z"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "8.5",
      cy: "10",
      r: "0.8",
      fill: "#222429"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "12",
      cy: "10",
      r: "0.8",
      fill: "#222429"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: "15.5",
      cy: "10",
      r: "0.8",
      fill: "#222429"
    })));
  }

  // Settings panel
  if (showSettings) {
    return /*#__PURE__*/React.createElement("div", {
      className: "codey-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "codey-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "codey-avatar"
    }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-info"
    }, /*#__PURE__*/React.createElement("h3", null, "Codey Settings"), /*#__PURE__*/React.createElement("span", null, "Configure AI")), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-actions"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setShowSettings(false);
      },
      title: "Back to chat"
    }, "\u2190"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setOpen(false);
      },
      title: "Close"
    }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 20,
        flex: 1,
        overflow: 'auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 20
      }
    }, /*#__PURE__*/React.createElement("h4", {
      style: {
        margin: '0 0 8px',
        fontFamily: 'var(--font-heading)',
        fontSize: 14
      }
    }, "Anthropic API Key"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12,
        color: 'var(--text-muted)',
        margin: '0 0 12px'
      }
    }, "Codey uses Claude to power intelligent conversations about code quality, architecture, and more. Get your API key at ", /*#__PURE__*/React.createElement("a", {
      href: "https://console.anthropic.com",
      target: "_blank",
      rel: "noopener",
      style: {
        color: 'var(--primary)'
      }
    }, "console.anthropic.com")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "password",
      value: apiKeyInput,
      onChange: function onChange(e) {
        return setApiKeyInput(e.target.value);
      },
      placeholder: hasApiKey ? 'Key configured (enter new to replace)' : 'sk-ant-...',
      style: {
        flex: 1,
        padding: '8px 12px',
        borderRadius: 8,
        border: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
        color: 'var(--text-primary)',
        fontSize: 13
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: saveApiKey,
      disabled: !apiKeyInput.trim() || savingKey,
      className: "btn btn-primary btn-sm",
      style: {
        whiteSpace: 'nowrap'
      }
    }, savingKey ? 'Saving...' : 'Save Key')), hasApiKey && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        fontSize: 12,
        color: 'var(--text-success, #22c55e)'
      }
    }, "\u2713", " API key is configured. Codey is AI-powered!")), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: '1px solid var(--border)',
        paddingTop: 16
      }
    }, /*#__PURE__*/React.createElement("h4", {
      style: {
        margin: '0 0 8px',
        fontFamily: 'var(--font-heading)',
        fontSize: 14
      }
    }, "About Codey"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 12,
        color: 'var(--text-muted)',
        margin: 0,
        lineHeight: 1.6
      }
    }, "Codey is your AI Code Quality Coach, powered by Claude. He can help with SRS documents, code reviews, security practices, architecture decisions, testing strategies, and more. All conversations are saved so you can pick up where you left off."))));
  }

  // Conversation history panel
  if (showHistory) {
    return /*#__PURE__*/React.createElement("div", {
      className: "codey-panel"
    }, /*#__PURE__*/React.createElement("div", {
      className: "codey-header"
    }, /*#__PURE__*/React.createElement("div", {
      className: "codey-avatar"
    }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-info"
    }, /*#__PURE__*/React.createElement("h3", null, "Conversations"), /*#__PURE__*/React.createElement("span", null, conversations.length, " conversation(s)")), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-actions"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setShowHistory(false);
      },
      title: "Back to chat"
    }, "\u2190"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setOpen(false);
      },
      title: "Close"
    }, "\u2715"))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflow: 'auto',
        padding: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        newConversation();
      },
      style: {
        width: '100%',
        padding: '10px 12px',
        marginBottom: 8,
        borderRadius: 8,
        border: '1px dashed var(--border)',
        background: 'transparent',
        color: 'var(--primary)',
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: 600,
        textAlign: 'left'
      }
    }, "\u2795", " New Conversation"), conversations.length === 0 ? /*#__PURE__*/React.createElement("p", {
      style: {
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: 12,
        padding: 20
      }
    }, "No conversations yet. Start chatting with Codey!") : conversations.map(function (conv) {
      return /*#__PURE__*/React.createElement("div", {
        key: conv.id,
        onClick: function onClick() {
          return loadConversation(conv);
        },
        style: {
          padding: '10px 12px',
          marginBottom: 4,
          borderRadius: 8,
          cursor: 'pointer',
          background: conv.id === conversationId ? 'var(--bg-tertiary, rgba(255,193,7,0.1))' : 'transparent',
          border: '1px solid ' + (conv.id === conversationId ? 'var(--primary)' : 'transparent'),
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          fontWeight: 500,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          color: 'var(--text-primary)'
        }
      }, conv.title || 'New conversation'), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 11,
          color: 'var(--text-muted)',
          marginTop: 2
        }
      }, new Date(conv.updated_at).toLocaleDateString())), /*#__PURE__*/React.createElement("button", {
        onClick: function onClick(e) {
          return deleteConversation(conv.id, e);
        },
        title: "Delete conversation",
        style: {
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          fontSize: 14,
          padding: '2px 6px',
          borderRadius: 4,
          flexShrink: 0
        }
      }, "\uD83D\uDDD1"));
    })));
  }

  // Setup prompt when no API key
  var showSetupPrompt = !hasApiKey && codeyMode === 'setup-required' && messages.length === 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "codey-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-avatar"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("div", {
    className: "codey-header-info"
  }, /*#__PURE__*/React.createElement("h3", null, "Codey"), /*#__PURE__*/React.createElement("span", null, "AI Code Quality Coach", codeyMode === 'ai' ? " \u2022 AI-Powered" : '')), /*#__PURE__*/React.createElement("div", {
    className: "codey-header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      loadConversations();
      setShowHistory(true);
    },
    title: "Conversation history"
  }, "\uD83D\uDCCB"), /*#__PURE__*/React.createElement("button", {
    onClick: newConversation,
    title: "New conversation"
  }, "\u2795"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setShowSettings(true);
    },
    title: "Settings"
  }, "\u2699"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setOpen(false);
    },
    title: "Close"
  }, "\u2715"))), showSetupPrompt ? /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome-avatar"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("h3", null, "Hey, I'm Codey!"), /*#__PURE__*/React.createElement("p", null, "Your AI Code Quality Coach. To unlock my full AI-powered capabilities, I need a Claude API key."), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '16px 0',
      padding: 16,
      borderRadius: 12,
      background: 'var(--bg-secondary)',
      textAlign: 'left',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("strong", null, "Quick setup:"), /*#__PURE__*/React.createElement("ol", {
    style: {
      margin: '8px 0 0',
      paddingLeft: 20,
      lineHeight: 1.8
    }
  }, /*#__PURE__*/React.createElement("li", null, "Go to ", /*#__PURE__*/React.createElement("a", {
    href: "https://console.anthropic.com",
    target: "_blank",
    rel: "noopener",
    style: {
      color: 'var(--primary)'
    }
  }, "console.anthropic.com")), /*#__PURE__*/React.createElement("li", null, "Create an API key"), /*#__PURE__*/React.createElement("li", null, "Click the gear icon above and paste it"))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: function onClick() {
      return setShowSettings(true);
    },
    style: {
      marginTop: 8
    }
  }, "\u2699", " Configure API Key")) : messages.length === 0 && !loading ? /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome-avatar"
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("h3", null, "Hey, I'm Codey!"), /*#__PURE__*/React.createElement("p", null, "Your AI Code Quality Coach, powered by Claude. I can help with SRS documents, code reviews, security practices, architecture, assessments, and more."), /*#__PURE__*/React.createElement("div", {
    className: "codey-suggestions"
  }, suggestions.map(function (s, i) {
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      className: "codey-suggestion",
      onClick: function onClick() {
        return sendMessage(s);
      }
    }, s);
  }))) : /*#__PURE__*/React.createElement("div", {
    className: "codey-messages"
  }, messages.map(function (msg, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "codey-msg ".concat(msg.role)
    }, /*#__PURE__*/React.createElement("div", {
      className: "codey-msg-avatar"
    }, msg.role === 'assistant' ? "\uD83D\uDC1D" : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11
      }
    }, "\uD83D\uDC64")), /*#__PURE__*/React.createElement("div", {
      className: "codey-msg-bubble",
      dangerouslySetInnerHTML: {
        __html: msg.role === 'assistant' ? renderMarkdown(msg.content) : msg.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
      }
    }));
  }), loading && /*#__PURE__*/React.createElement("div", {
    className: "codey-typing"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-msg-avatar",
    style: {
      width: 30,
      height: 30,
      borderRadius: '50%',
      background: 'linear-gradient(135deg, var(--primary), #e0a800)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 14
    }
  }, "\uD83D\uDC1D"), /*#__PURE__*/React.createElement("div", {
    className: "codey-typing-dots"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null))), /*#__PURE__*/React.createElement("div", {
    ref: messagesEndRef
  })), messages.length > 0 && messages.length < 3 && !loading && /*#__PURE__*/React.createElement("div", {
    className: "codey-suggestions"
  }, suggestions.slice(0, 4).map(function (s, i) {
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      className: "codey-suggestion",
      onClick: function onClick() {
        return sendMessage(s);
      }
    }, s);
  })), /*#__PURE__*/React.createElement("div", {
    className: "codey-input-area"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-input-row"
  }, /*#__PURE__*/React.createElement("textarea", {
    ref: textareaRef,
    value: input,
    onChange: function onChange(e) {
      return setInput(e.target.value);
    },
    onKeyDown: handleKeyDown,
    placeholder: "Ask Codey anything...",
    rows: 1,
    disabled: loading
  }), /*#__PURE__*/React.createElement("button", {
    className: "codey-send-btn",
    onClick: function onClick() {
      return sendMessage();
    },
    disabled: !input.trim() || loading
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#222429",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "2",
    x2: "11",
    y2: "13"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "22 2 15 22 11 13 2 9 22 2"
  }))))));
}

// ============================================================
// App Root
// ============================================================

function App() {
  return /*#__PURE__*/React.createElement(HashRouter, null, /*#__PURE__*/React.createElement(ToastProvider, null, /*#__PURE__*/React.createElement(AuthProvider, null, /*#__PURE__*/React.createElement(Routes, null, /*#__PURE__*/React.createElement(Route, {
    path: "/login",
    element: /*#__PURE__*/React.createElement(LoginPage, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/register",
    element: /*#__PURE__*/React.createElement(RegisterPage, null)
  }), /*#__PURE__*/React.createElement(Route, {
    path: "/*",
    element: /*#__PURE__*/React.createElement(AppLayout, null)
  })))));
}

// Mount
var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));
