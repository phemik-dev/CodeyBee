/* ============================================================
   CodeyBee Platform - Complete React SPA
   Brand: AI BizHive (www.aibizhive.com)
   "Build Better Code, Together"
   ============================================================ */

const {
  useState,
  useEffect,
  useCallback,
  useContext,
  createContext,
  useRef,
  useMemo
} = React;
const {
  HashRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams,
  useLocation,
  Link
} = ReactRouterDOM;

// ============================================================
// API Utility
// ============================================================
const API_BASE = '/api';
const api = {
  getToken() {
    return localStorage.getItem('codeybee_token');
  },
  setToken(t) {
    localStorage.setItem('codeybee_token', t);
  },
  clearToken() {
    localStorage.removeItem('codeybee_token');
  },
  async request(method, path, body, isFormData) {
    const headers = {};
    const token = this.getToken();
    if (token) headers['Authorization'] = 'Bearer ' + token;
    if (!isFormData) headers['Content-Type'] = 'application/json';
    const opts = {
      method,
      headers
    };
    if (body) opts.body = isFormData ? body : JSON.stringify(body);
    const res = await fetch(API_BASE + path, opts);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data.message || data.error || 'Request failed';
      throw new Error(msg);
    }
    return data;
  },
  get(p) {
    return this.request('GET', p);
  },
  post(p, b) {
    return this.request('POST', p, b);
  },
  put(p, b) {
    return this.request('PUT', p, b);
  },
  del(p) {
    return this.request('DELETE', p);
  },
  upload(p, formData) {
    return this.request('POST', p, formData, true);
  }
};

// ============================================================
// Toast Context
// ============================================================
const ToastContext = createContext();
function ToastProvider({
  children
}) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);
  const addToast = useCallback((message, type = 'info') => {
    const id = ++idRef.current;
    setToasts(prev => [...prev, {
      id,
      message,
      type
    }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);
  const removeToast = useCallback(id => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);
  return /*#__PURE__*/React.createElement(ToastContext.Provider, {
    value: addToast
  }, children, /*#__PURE__*/React.createElement("div", {
    className: "toast-container"
  }, toasts.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    className: `toast toast-${t.type}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "toast-icon"
  }, t.type === 'success' ? '\u2713' : t.type === 'error' ? '\u2717' : t.type === 'warning' ? '\u26A0' : '\u2139'), /*#__PURE__*/React.createElement("span", {
    className: "toast-message"
  }, t.message), /*#__PURE__*/React.createElement("button", {
    className: "toast-close",
    onClick: () => removeToast(t.id)
  }, "\xD7")))));
}
function useToast() {
  return useContext(ToastContext);
}

// ============================================================
// Auth Context
// ============================================================
const AuthContext = createContext();
function AuthProvider({
  children
}) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = api.getToken();
    if (token) {
      api.get('/auth/me').then(data => setUser(data.user || data)).catch(() => {
        api.clearToken();
      }).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  const login = async (email, password) => {
    const data = await api.post('/auth/login', {
      email,
      password
    });
    api.setToken(data.token);
    setUser(data.user);
    return data;
  };
  const register = async payload => {
    const data = await api.post('/auth/register', payload);
    if (data.token) {
      api.setToken(data.token);
      setUser(data.user);
    }
    return data;
  };
  const logout = () => {
    api.clearToken();
    setUser(null);
  };
  const loginWithGithub = async github_token => {
    const data = await api.post('/auth/github/connect', {
      github_token
    });
    api.setToken(data.token);
    setUser(data.user);
    return data;
  };
  const updateUser = u => setUser(u);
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
      user,
      login,
      register,
      loginWithGithub,
      logout,
      updateUser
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
  const dt = new Date(d);
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
function timeAgo(d) {
  if (!d) return '';
  const secs = Math.floor((Date.now() - new Date(d).getTime()) / 1000);
  if (secs < 60) return 'just now';
  if (secs < 3600) return Math.floor(secs / 60) + 'm ago';
  if (secs < 86400) return Math.floor(secs / 3600) + 'h ago';
  if (secs < 604800) return Math.floor(secs / 86400) + 'd ago';
  return formatDate(d);
}
function initials(user) {
  if (!user) return '?';
  const f = (user.first_name || user.name || user.email || '?')[0];
  const l = (user.last_name || '')[0] || '';
  return (f + l).toUpperCase();
}
function userName(user) {
  if (!user) return 'Unknown';
  if (user.first_name) return user.first_name + (user.last_name ? ' ' + user.last_name : '');
  return user.name || user.email || 'Unknown';
}
function statusBadgeClass(status) {
  const map = {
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
  const map = {
    1: 'Low',
    2: 'Medium',
    3: 'High',
    4: 'Urgent',
    5: 'Critical'
  };
  return map[p] || p;
}
const DIVISIONS = ['frontend', 'backend', 'deployment', 'fullstack', 'qa'];
const TASK_STATUSES = ['backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked'];
const STATUS_LABELS = {
  backlog: 'Backlog',
  todo: 'To Do',
  in_progress: 'In Progress',
  in_review: 'In Review',
  done: 'Done',
  blocked: 'Blocked'
};
const KB_CATEGORIES = ['skill', 'rule', 'guideline', 'template', 'reference', 'coaching'];
const ASSESSMENT_TYPES = ['code_quality', 'security', 'performance', 'architecture', 'compliance', 'readiness', 'ai_readiness', 'ai_evaluation', 'automated'];
const ASSESSMENT_LABELS = {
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
const BELT_CONFIG = {
  black: {
    min: 80,
    label: 'Black Belt',
    icon: '\uD83E\uDD4B',
    title: 'Master',
    color: '#e6edf3'
  },
  brown: {
    min: 60,
    label: 'Brown Belt',
    icon: '\uD83D\uDFE4',
    title: 'Expert',
    color: '#a0522d'
  },
  green: {
    min: 40,
    label: 'Green Belt',
    icon: '\uD83D\uDFE2',
    title: 'Practitioner',
    color: '#3fb950'
  },
  yellow: {
    min: 20,
    label: 'Yellow Belt',
    icon: '\uD83D\uDFE1',
    title: 'Apprentice',
    color: '#d29922'
  },
  white: {
    min: 0,
    label: 'White Belt',
    icon: '\u26AA',
    title: 'Beginner',
    color: '#8b949e'
  }
};
function getBeltForScore(score) {
  if (score >= 80) return {
    key: 'black',
    ...BELT_CONFIG.black
  };
  if (score >= 60) return {
    key: 'brown',
    ...BELT_CONFIG.brown
  };
  if (score >= 40) return {
    key: 'green',
    ...BELT_CONFIG.green
  };
  if (score >= 20) return {
    key: 'yellow',
    ...BELT_CONFIG.yellow
  };
  return {
    key: 'white',
    ...BELT_CONFIG.white
  };
}

// Simple markdown renderer
function renderMarkdown(text) {
  if (!text) return '';
  let html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>').replace(/^- (.+)$/gm, '<li>$1</li>').replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>').replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br/>');
  html = '<p>' + html + '</p>';
  html = html.replace(/<p>(<h[1-3]>)/g, '$1').replace(/(<\/h[1-3]>)<\/p>/g, '$1');
  html = html.replace(/<p>(<li>)/g, '<ul>$1').replace(/(<\/li>)<\/p>/g, '$1</ul>');
  html = html.replace(/<p><\/p>/g, '');
  return html;
}

// ============================================================
// Reusable Components
// ============================================================

function Loading({
  text
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "loading"
  }, /*#__PURE__*/React.createElement("div", {
    className: "spinner"
  }), /*#__PURE__*/React.createElement("span", {
    className: "loading-text"
  }, text || 'Loading...'));
}
function EmptyState({
  icon,
  title,
  description,
  action
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "empty-state"
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state-icon"
  }, icon || '\uD83D\uDCED'), /*#__PURE__*/React.createElement("h3", null, title || 'Nothing here yet'), /*#__PURE__*/React.createElement("p", null, description || 'Get started by creating your first item.'), action);
}
function Modal({
  title,
  children,
  onClose,
  size,
  footer
}) {
  useEffect(() => {
    const handler = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);
  return /*#__PURE__*/React.createElement("div", {
    className: "modal-overlay",
    onClick: e => {
      if (e.target === e.currentTarget) onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `modal ${size === 'lg' ? 'modal-lg' : size === 'xl' ? 'modal-xl' : ''}`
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
  const {
    login,
    loginWithGithub
  } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [ghToken, setGhToken] = useState('');
  const [ghLoading, setGhLoading] = useState(false);
  const [showGithub, setShowGithub] = useState(false);
  const handleSubmit = async e => {
    e.preventDefault();
    if (!email || !password) return toast('Please fill in all fields', 'warning');
    setLoading(true);
    try {
      await login(email, password);
      toast('Welcome back!', 'success');
      navigate('/');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };
  const handleGithubLogin = async e => {
    e.preventDefault();
    if (!ghToken.trim()) return toast('Please enter your GitHub Personal Access Token', 'warning');
    setGhLoading(true);
    try {
      await loginWithGithub(ghToken.trim());
      toast('Signed in with GitHub!', 'success');
      navigate('/');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setGhLoading(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "auth-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo-icon"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("h1", null, "CODEYBEE"), /*#__PURE__*/React.createElement("p", null, "Build Better Code, Together"), /*#__PURE__*/React.createElement("div", {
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
    onChange: e => setEmail(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Password"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "password",
    placeholder: "Enter your password",
    value: password,
    onChange: e => setPassword(e.target.value)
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
    onClick: () => setShowGithub(true)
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
    onChange: e => setGhToken(e.target.value)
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
  const {
    register,
    loginWithGithub
  } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    division: 'fullstack'
  });
  const [loading, setLoading] = useState(false);
  const [ghToken, setGhToken] = useState('');
  const [ghLoading, setGhLoading] = useState(false);
  const [showGithub, setShowGithub] = useState(false);
  const set = (k, v) => setForm(prev => ({
    ...prev,
    [k]: v
  }));
  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.email || !form.password || !form.first_name) return toast('Please fill required fields', 'warning');
    setLoading(true);
    try {
      await register(form);
      toast('Account created successfully!', 'success');
      navigate('/');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };
  const handleGithubRegister = async e => {
    e.preventDefault();
    if (!ghToken.trim()) return toast('Please enter your GitHub Personal Access Token', 'warning');
    setGhLoading(true);
    try {
      await loginWithGithub(ghToken.trim());
      toast('Account created with GitHub!', 'success');
      navigate('/');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setGhLoading(false);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "auth-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-card register-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo"
  }, /*#__PURE__*/React.createElement("div", {
    className: "auth-logo-icon"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("h1", null, "CODEYBEE"), /*#__PURE__*/React.createElement("p", null, "Create your account")), /*#__PURE__*/React.createElement("form", {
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
    onChange: e => set('first_name', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Last Name"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Doe",
    value: form.last_name,
    onChange: e => set('last_name', e.target.value)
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
    onChange: e => set('email', e.target.value)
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
    onChange: e => set('password', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Division"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.division,
    onChange: e => set('division', e.target.value)
  }, DIVISIONS.map(d => /*#__PURE__*/React.createElement("option", {
    key: d,
    value: d
  }, d.charAt(0).toUpperCase() + d.slice(1))))), /*#__PURE__*/React.createElement("button", {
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
    onClick: () => setShowGithub(true)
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
    onChange: e => setGhToken(e.target.value)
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

function Sidebar({
  sidebarOpen,
  onCloseSidebar
}) {
  const {
    user,
    logout
  } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const links = [{
    label: 'Dashboard',
    path: '/',
    icon: '\u2302'
  }, {
    label: 'Projects',
    path: '/projects',
    icon: '\uD83D\uDCC1'
  }, {
    section: 'Management'
  }, {
    label: 'Tasks',
    path: '/tasks',
    icon: '\u2611'
  }, {
    label: 'Knowledge Base',
    path: '/knowledge',
    icon: '\uD83D\uDCDA'
  }, {
    section: 'Quality'
  }, {
    label: 'SRS Documents',
    path: '/srs',
    icon: '\uD83D\uDCDD'
  }, {
    label: 'Assessments',
    path: '/assessments',
    icon: '\uD83D\uDCCA'
  }, {
    section: 'Development'
  }, {
    label: 'Coaching',
    path: '/coaching',
    icon: '\uD83C\uDFAF'
  }, {
    label: 'Git Repos',
    path: '/git',
    icon: '\uD83D\uDD17'
  }, {
    section: 'Account'
  }, {
    label: 'Settings',
    path: '/settings',
    icon: '\u2699'
  }];
  const isActive = path => {
    if (path === '/') return location.pathname === '/' || location.pathname === '';
    return location.pathname.startsWith(path);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: `sidebar-overlay ${sidebarOpen ? 'active' : ''}`,
    onClick: onCloseSidebar
  }), /*#__PURE__*/React.createElement("aside", {
    className: `sidebar ${sidebarOpen ? 'open' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sidebar-brand-icon"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, "CODEYBEE"), /*#__PURE__*/React.createElement("small", null, "by AI BizHive")))), /*#__PURE__*/React.createElement("nav", {
    className: "sidebar-nav"
  }, links.map((item, i) => {
    if (item.section) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        className: "sidebar-section-label"
      }, item.section);
    }
    return /*#__PURE__*/React.createElement("a", {
      key: item.path,
      className: `sidebar-link ${isActive(item.path) ? 'active' : ''}`,
      onClick: () => {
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
  }, user?.division || 'Member')), /*#__PURE__*/React.createElement("button", {
    className: "sidebar-logout",
    onClick: logout,
    title: "Logout"
  }, '\u23FB')))));
}
function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const load = () => {
    api.get('/users/notifications?limit=10').then(d => setNotifications(d.notifications || [])).catch(() => {}).finally(() => setLoaded(true));
  };
  useEffect(() => {
    load();
    const interval = setInterval(load, 60000);
    return () => clearInterval(interval);
  }, []);
  const actionLabels = {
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
    onClick: () => {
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
  }, '\uD83D\uDD14', notifications.length > 0 && !open && /*#__PURE__*/React.createElement("span", {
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
  }, "No recent activity") : notifications.map((n, i) => /*#__PURE__*/React.createElement("div", {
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
  }, n.project_name, " \xB7 ", timeAgo(n.created_at))))));
}
function AppLayout() {
  const {
    user,
    updateUser
  } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  useEffect(() => {
    if (user && !user.onboarding_completed) {
      setShowOnboarding(true);
    }
  }, [user]);
  const completeOnboarding = async () => {
    setShowOnboarding(false);
    try {
      await api.post('/auth/onboarding/complete');
      updateUser({
        ...user,
        onboarding_completed: true
      });
    } catch (e) {}
  };
  if (!user) return /*#__PURE__*/React.createElement(Navigate, {
    to: "/login"
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "app-layout"
  }, showOnboarding && /*#__PURE__*/React.createElement(OnboardingOverlay, {
    onComplete: completeOnboarding
  }), /*#__PURE__*/React.createElement(Sidebar, {
    sidebarOpen: sidebarOpen,
    onCloseSidebar: () => setSidebarOpen(false)
  }), /*#__PURE__*/React.createElement("div", {
    className: "main-content"
  }, /*#__PURE__*/React.createElement("div", {
    className: "top-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "top-bar-left"
  }, /*#__PURE__*/React.createElement("button", {
    className: "mobile-menu-btn",
    onClick: () => setSidebarOpen(true)
  }, '\u2630')), /*#__PURE__*/React.createElement("div", {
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
function GlobalRedirect({
  section
}) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    api.get('/projects').then(d => setProjects(d.projects || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (projects.length === 0) return /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83D\uDCC1',
    title: "No projects yet",
    description: "Create a project first to access this section.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => navigate('/projects')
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
  }, projects.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id || p._id,
    className: "project-card",
    onClick: () => navigate('/projects/' + (p.id || p._id) + '/' + section)
  }, /*#__PURE__*/React.createElement("div", {
    className: "project-card-name"
  }, p.name), /*#__PURE__*/React.createElement("div", {
    className: "project-card-desc"
  }, p.description || 'No description')))));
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
  const {
    user
  } = useAuth();
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    Promise.all([api.get('/users/dashboard').catch(() => null), api.get('/projects').catch(() => ({
      projects: []
    }))]).then(([s, p]) => {
      // Dashboard response has { tasks: [{status,count},...], recentActivity: [...], upcomingCoaching: [...] }
      const dashData = s || {};
      const taskRows = dashData.tasks || [];
      const totalTasks = taskRows.reduce((sum, t) => sum + parseInt(t.count || 0), 0);
      setStats({
        tasks_count: totalTasks,
        recentActivity: dashData.recentActivity || [],
        upcomingCoaching: dashData.upcomingCoaching || []
      });
      setProjects(p.projects || []);
    }).finally(() => setLoading(false));
  }, []);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  const s = stats || {};
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Dashboard"), /*#__PURE__*/React.createElement("p", null, "Welcome back, ", userName(user)))), /*#__PURE__*/React.createElement("div", {
    className: "stats-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon primary"
  }, '\uD83D\uDCC1'), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "Projects"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, projects.length || 0))), /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon info"
  }, '\u2611'), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "My Tasks"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, s.tasks_count || 0))), /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon success"
  }, '\uD83C\uDFAF'), /*#__PURE__*/React.createElement("div", {
    className: "stat-info"
  }, /*#__PURE__*/React.createElement("h4", null, "Coaching"), /*#__PURE__*/React.createElement("div", {
    className: "stat-value"
  }, (s.upcomingCoaching || []).length))), /*#__PURE__*/React.createElement("div", {
    className: "stat-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat-icon warning"
  }, '\uD83D\uDCDD'), /*#__PURE__*/React.createElement("div", {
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
    icon: '\uD83D\uDCC1',
    title: "No projects",
    description: "Create your first project to get started.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary btn-sm",
      onClick: () => navigate('/projects')
    }, "Create Project")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Name"), /*#__PURE__*/React.createElement("th", null, "Tech Stack"), /*#__PURE__*/React.createElement("th", null, "Created"))), /*#__PURE__*/React.createElement("tbody", null, projects.slice(0, 5).map(p => /*#__PURE__*/React.createElement("tr", {
    key: p.id || p._id,
    style: {
      cursor: 'pointer'
    },
    onClick: () => navigate('/projects/' + (p.id || p._id))
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      fontWeight: 500
    }
  }, p.name), /*#__PURE__*/React.createElement("td", null, (p.tech_stack || []).map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "tech-tag",
    style: {
      marginRight: 4
    }
  }, t))), /*#__PURE__*/React.createElement("td", {
    className: "text-muted text-sm"
  }, formatDate(p.created_at))))))))), /*#__PURE__*/React.createElement("div", {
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
    onClick: () => navigate('/projects')
  }, '\uD83D\uDCC1', " View Projects"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: () => navigate('/tasks')
  }, '\u2611', " Task Board"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: () => navigate('/srs')
  }, '\uD83D\uDCDD', " SRS Documents"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: () => navigate('/assessments')
  }, '\uD83D\uDCCA', " Assessments"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: () => navigate('/knowledge')
  }, '\uD83D\uDCDA', " Knowledge Base"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-block",
    onClick: () => navigate('/coaching')
  }, '\uD83C\uDFAF', " Coaching")))), (s.recentActivity || []).length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Recent Activity")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "activity-list"
  }, (s.recentActivity || []).map((a, i) => /*#__PURE__*/React.createElement("div", {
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
  }, timeAgo(a.created_at || a.timestamp)))))))));
}

// ============================================================
// Projects
// ============================================================

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [clientFilter, setClientFilter] = useState('');
  const [clients, setClients] = useState([]);
  const toast = useToast();
  const navigate = useNavigate();
  const load = () => {
    setLoading(true);
    api.get('/projects' + (clientFilter ? '?client=' + encodeURIComponent(clientFilter) : '')).then(d => setProjects(d.projects || [])).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  };
  const loadClients = () => {
    api.get('/projects/clients').then(d => setClients(d.clients || [])).catch(() => {});
  };
  useEffect(load, [clientFilter]);
  useEffect(loadClients, []);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "page-header"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", null, "Projects"), /*#__PURE__*/React.createElement("p", null, "Manage your software projects")), /*#__PURE__*/React.createElement("div", {
    className: "page-header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    onClick: () => setShowCreate(true)
  }, "+ New Project"))), clients.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: `badge ${!clientFilter ? 'badge-primary' : 'badge-secondary'}`,
    style: {
      cursor: 'pointer',
      border: 'none',
      padding: '4px 12px',
      borderRadius: 12,
      fontSize: 13
    },
    onClick: () => setClientFilter('')
  }, "All Projects"), clients.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.client_name,
    className: `badge ${clientFilter === c.client_name ? 'badge-primary' : 'badge-secondary'}`,
    style: {
      cursor: 'pointer',
      border: 'none',
      padding: '4px 12px',
      borderRadius: 12,
      fontSize: 13
    },
    onClick: () => setClientFilter(c.client_name)
  }, c.client_name, " (", c.project_count, ")"))), loading ? /*#__PURE__*/React.createElement(Loading, null) : projects.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83D\uDCC1',
    title: "No projects yet",
    description: "Create your first project to get started with CodeyBee.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => setShowCreate(true)
    }, "Create Project")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "project-grid"
  }, projects.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id || p._id,
    className: "project-card",
    onClick: () => navigate('/projects/' + (p.id || p._id))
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
  }, (p.tech_stack || []).map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "tech-tag"
  }, t))), /*#__PURE__*/React.createElement("div", {
    className: "project-card-stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "project-card-stat"
  }, /*#__PURE__*/React.createElement("strong", null, p.member_count || 0), "Members"), /*#__PURE__*/React.createElement("div", {
    className: "project-card-stat"
  }, /*#__PURE__*/React.createElement("strong", null, p.task_count || 0), "Tasks"), /*#__PURE__*/React.createElement("div", {
    className: "project-card-stat"
  }, /*#__PURE__*/React.createElement("strong", null, formatDate(p.created_at)), "Created"))))), showCreate && /*#__PURE__*/React.createElement(CreateProjectModal, {
    onClose: () => setShowCreate(false),
    onCreated: () => {
      setShowCreate(false);
      load();
      loadClients();
    }
  }));
}
function CreateProjectModal({
  onClose,
  onCreated
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [clientName, setClientName] = useState('');
  const [techInput, setTechInput] = useState('');
  const [techStack, setTechStack] = useState([]);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const addTech = () => {
    const t = techInput.trim();
    if (t && !techStack.includes(t)) {
      setTechStack(prev => [...prev, t]);
      setTechInput('');
    }
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!name) return toast('Project name is required', 'warning');
    setSaving(true);
    try {
      await api.post('/projects', {
        name,
        description,
        tech_stack: techStack,
        client_name: clientName || undefined
      });
      toast('Project created!', 'success');
      onCreated();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    onChange: e => setName(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe your project...",
    value: description,
    onChange: e => setDescription(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Client / Engagement"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "e.g. Acme Corp",
    value: clientName,
    onChange: e => setClientName(e.target.value)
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
    onChange: e => setTechInput(e.target.value),
    onKeyDown: e => {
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
  }, techStack.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "tech-tag",
    style: {
      cursor: 'pointer'
    },
    onClick: () => setTechStack(prev => prev.filter(x => x !== t))
  }, t, " \xD7"))))));
}

// ============================================================
// Project Detail with Tabs
// ============================================================

function ProjectDetailPage() {
  const {
    id
  } = useParams();
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState([]);
  const [projectStats, setProjectStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    // Check if URL has a tab suffix
    const parts = location.pathname.split('/');
    const lastPart = parts[parts.length - 1];
    if (['overview', 'srs', 'assessments', 'tasks', 'knowledge', 'coaching', 'git'].includes(lastPart)) {
      setActiveTab(lastPart);
    }
  }, [location.pathname]);
  const loadProject = useCallback(() => {
    setLoading(true);
    api.get('/projects/' + id).then(d => {
      setProject(d.project || d);
      setProjectMembers(d.members || []);
      setProjectStats(d.stats || {});
    }).catch(e => {
      toast(e.message, 'error');
      navigate('/projects');
    }).finally(() => setLoading(false));
  }, [id]);
  useEffect(loadProject, [id]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!project) return null;
  const tabs = [{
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
    onClick: () => navigate('/projects')
  }, "\u2190 Projects")), /*#__PURE__*/React.createElement("h1", null, project.name), /*#__PURE__*/React.createElement("p", null, project.description || 'No description'))), /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.key,
    className: `tab ${activeTab === t.key ? 'active' : ''}`,
    onClick: () => setActiveTab(t.key)
  }, t.label))), activeTab === 'overview' && /*#__PURE__*/React.createElement(ProjectOverview, {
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
function ProjectOverview({
  project,
  members,
  stats,
  onUpdate
}) {
  const [activity, setActivity] = useState([]);
  const toast = useToast();
  useEffect(() => {
    const pid = project.id || project._id;
    api.get('/projects/' + pid + '/activity').then(d => setActivity(d.activities || d.activity || [])).catch(() => {});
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
  }, (project.tech_stack || []).map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "tech-tag"
  }, t)), (!project.tech_stack || project.tech_stack.length === 0) && /*#__PURE__*/React.createElement("span", {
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
  }, activity.slice(0, 10).map((a, i) => /*#__PURE__*/React.createElement("div", {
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
  }, timeAgo(a.created_at || a.timestamp))))))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Members")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, members.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "text-muted text-sm"
  }, "No members added yet") : members.map((m, i) => /*#__PURE__*/React.createElement("div", {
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
  }, m.project_role || m.role || 'member'))))))));
}

// ============================================================
// SRS Tab
// ============================================================

function SRSTab({
  projectId
}) {
  const [srsList, setSrsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [viewSrs, setViewSrs] = useState(null);
  const [editSrs, setEditSrs] = useState(null);
  const toast = useToast();
  const load = () => {
    setLoading(true);
    api.get('/srs/project/' + projectId).then(d => setSrsList(d.documents || [])).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  };
  useEffect(load, [projectId]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (viewSrs) return /*#__PURE__*/React.createElement(SRSViewer, {
    srsId: viewSrs,
    onBack: () => {
      setViewSrs(null);
      load();
    },
    onEdit: id => {
      setViewSrs(null);
      setEditSrs(id);
    }
  });
  if (editSrs) return /*#__PURE__*/React.createElement(SRSEditor, {
    srsId: editSrs,
    projectId: projectId,
    onBack: () => {
      setEditSrs(null);
      load();
    }
  });
  if (showCreate) return /*#__PURE__*/React.createElement(SRSEditor, {
    projectId: projectId,
    onBack: () => {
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
    onClick: () => setShowCreate(true)
  }, "+ New SRS")), srsList.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83D\uDCDD',
    title: "No SRS documents",
    description: "Create an IEEE 830 compliant Software Requirements Specification.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => setShowCreate(true)
    }, "Create SRS")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Title"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Version"), /*#__PURE__*/React.createElement("th", null, "Updated"), /*#__PURE__*/React.createElement("th", null, "Actions"))), /*#__PURE__*/React.createElement("tbody", null, srsList.map(s => /*#__PURE__*/React.createElement("tr", {
    key: s.id || s._id
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      fontWeight: 500,
      cursor: 'pointer'
    },
    onClick: () => setViewSrs(s.id || s._id)
  }, s.title), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `badge badge-${statusBadgeClass(s.status)}`
  }, (s.status || 'draft').replace(/_/g, ' '))), /*#__PURE__*/React.createElement("td", null, "v", s.version || 1), /*#__PURE__*/React.createElement("td", {
    className: "text-muted text-sm"
  }, formatDate(s.updated_at)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-sm",
    onClick: () => setViewSrs(s.id || s._id)
  }, "View"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-sm",
    onClick: () => setEditSrs(s.id || s._id)
  }, "Edit"))))))));
}
function SRSEditor({
  srsId,
  projectId,
  onBack
}) {
  const toast = useToast();
  const [loading, setLoading] = useState(!!srsId);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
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
  });
  useEffect(() => {
    if (srsId) {
      api.get('/srs/' + srsId).then(d => {
        const s = d.document || d.srs || d;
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
      }).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
    }
  }, [srsId]);
  const set = (k, v) => setForm(prev => ({
    ...prev,
    [k]: v
  }));
  const addFR = () => {
    const next = form.functional_requirements.length + 1;
    set('functional_requirements', [...form.functional_requirements, {
      id: 'FR-' + next,
      title: '',
      description: '',
      priority: 'medium'
    }]);
  };
  const removeFR = idx => set('functional_requirements', form.functional_requirements.filter((_, i) => i !== idx));
  const updateFR = (idx, field, val) => {
    const updated = [...form.functional_requirements];
    updated[idx] = {
      ...updated[idx],
      [field]: val
    };
    set('functional_requirements', updated);
  };
  const addNFR = () => {
    const next = form.non_functional_requirements.length + 1;
    set('non_functional_requirements', [...form.non_functional_requirements, {
      id: 'NFR-' + next,
      title: '',
      description: '',
      category: 'performance'
    }]);
  };
  const removeNFR = idx => set('non_functional_requirements', form.non_functional_requirements.filter((_, i) => i !== idx));
  const updateNFR = (idx, field, val) => {
    const updated = [...form.non_functional_requirements];
    updated[idx] = {
      ...updated[idx],
      [field]: val
    };
    set('non_functional_requirements', updated);
  };
  const addAC = () => {
    const next = form.acceptance_criteria.length + 1;
    set('acceptance_criteria', [...form.acceptance_criteria, {
      id: 'AC-' + next,
      description: '',
      condition: ''
    }]);
  };
  const removeAC = idx => set('acceptance_criteria', form.acceptance_criteria.filter((_, i) => i !== idx));
  const updateAC = (idx, field, val) => {
    const updated = [...form.acceptance_criteria];
    updated[idx] = {
      ...updated[idx],
      [field]: val
    };
    set('acceptance_criteria', updated);
  };
  const handleSave = async () => {
    if (!form.title) return toast('Title is required', 'warning');
    setSaving(true);
    try {
      if (srsId) {
        await api.put('/srs/' + srsId, form);
        toast('SRS updated!', 'success');
      } else {
        await api.post('/srs', form);
        toast('SRS created!', 'success');
      }
      onBack();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    onChange: e => set('title', e.target.value)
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
    onChange: e => set('introduction', e.target.value)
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
    onChange: e => set('purpose', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Scope"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Scope of the software...",
    value: form.scope,
    onChange: e => set('scope', e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Definitions, Acronyms, Abbreviations"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Define key terms...",
    value: form.definitions,
    onChange: e => set('definitions', e.target.value)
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
    onChange: e => set('overall_description', e.target.value)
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
    onChange: e => set('product_perspective', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Product Features"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "High-level summary of features...",
    value: form.product_features,
    onChange: e => set('product_features', e.target.value)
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
    onChange: e => set('user_characteristics', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Constraints"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Limitations and constraints...",
    value: form.constraints,
    onChange: e => set('constraints', e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assumptions & Dependencies"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Assumptions made and external dependencies...",
    value: form.assumptions_dependencies,
    onChange: e => set('assumptions_dependencies', e.target.value)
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
  }, form.functional_requirements.map((fr, idx) => /*#__PURE__*/React.createElement("div", {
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
    onClick: () => removeFR(idx)
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "form-row",
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Requirement title",
    value: fr.title,
    onChange: e => updateFR(idx, 'title', e.target.value)
  }), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: fr.priority,
    onChange: e => updateFR(idx, 'priority', e.target.value)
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
    onChange: e => updateFR(idx, 'description', e.target.value)
  }))), /*#__PURE__*/React.createElement("button", {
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
  }, form.non_functional_requirements.map((nfr, idx) => /*#__PURE__*/React.createElement("div", {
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
    onClick: () => removeNFR(idx)
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "form-row",
    style: {
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Requirement title",
    value: nfr.title,
    onChange: e => updateNFR(idx, 'title', e.target.value)
  }), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: nfr.category,
    onChange: e => updateNFR(idx, 'category', e.target.value)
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
    onChange: e => updateNFR(idx, 'description', e.target.value)
  }))), /*#__PURE__*/React.createElement("button", {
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
    onChange: e => set('external_interfaces', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "System Requirements"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Hardware, software and other system requirements...",
    value: form.system_requirements,
    onChange: e => set('system_requirements', e.target.value)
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
  }, form.acceptance_criteria.map((ac, idx) => /*#__PURE__*/React.createElement("div", {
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
    onClick: () => removeAC(idx)
  }, "\xD7")), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    style: {
      marginBottom: 8
    },
    placeholder: "Acceptance criteria description",
    value: ac.description,
    onChange: e => updateAC(idx, 'description', e.target.value)
  }), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "Pass condition",
    value: ac.condition,
    onChange: e => updateAC(idx, 'condition', e.target.value)
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn-add-item",
    onClick: addAC
  }, "+ Add Acceptance Criteria")))));
}
function SRSViewer({
  srsId,
  onBack,
  onEdit
}) {
  const [srs, setSrs] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  useEffect(() => {
    api.get('/srs/' + srsId).then(d => {
      const doc = d.document || d.srs || d;
      if (d.revisions) doc.revisions = d.revisions;
      setSrs(doc);
    }).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  }, [srsId]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!srs) return null;
  const exportSrs = () => {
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
    className: `badge badge-${statusBadgeClass(srs.status)}`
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
    onClick: () => onEdit(srsId)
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
  }, /*#__PURE__*/React.createElement("h3", null, "3. Functional Requirements"), srs.functional_requirements.map((fr, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "srs-req-item"
  }, /*#__PURE__*/React.createElement("strong", null, fr.id || 'FR-' + (i + 1), ": ", fr.title, " ", /*#__PURE__*/React.createElement("span", {
    className: `badge badge-sm badge-${fr.priority === 'critical' || fr.priority === 'high' ? 'danger' : fr.priority === 'medium' ? 'warning' : 'info'}`
  }, fr.priority)), /*#__PURE__*/React.createElement("p", null, fr.description)))), srs.non_functional_requirements && srs.non_functional_requirements.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "4. Non-Functional Requirements"), srs.non_functional_requirements.map((nfr, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "srs-req-item",
    style: {
      borderLeftColor: 'var(--info)'
    }
  }, /*#__PURE__*/React.createElement("strong", null, nfr.id || 'NFR-' + (i + 1), ": ", nfr.title, " ", /*#__PURE__*/React.createElement("span", {
    className: "badge badge-sm badge-info"
  }, nfr.category)), /*#__PURE__*/React.createElement("p", null, nfr.description)))), (srs.external_interfaces || srs.system_requirements) && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "5. Interface & System Requirements"), srs.external_interfaces && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "5.1 External Interfaces"), /*#__PURE__*/React.createElement("p", null, srs.external_interfaces)), srs.system_requirements && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", null, "5.2 System Requirements"), /*#__PURE__*/React.createElement("p", null, srs.system_requirements))), srs.acceptance_criteria && srs.acceptance_criteria.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "6. Acceptance Criteria"), srs.acceptance_criteria.map((ac, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "srs-req-item",
    style: {
      borderLeftColor: 'var(--success)'
    }
  }, /*#__PURE__*/React.createElement("strong", null, ac.id || 'AC-' + (i + 1)), /*#__PURE__*/React.createElement("p", null, ac.description, ac.condition ? ' | Condition: ' + ac.condition : '')))), srs.revisions && srs.revisions.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "srs-section"
  }, /*#__PURE__*/React.createElement("h3", null, "Revision History"), /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Version"), /*#__PURE__*/React.createElement("th", null, "Date"), /*#__PURE__*/React.createElement("th", null, "Changes"))), /*#__PURE__*/React.createElement("tbody", null, srs.revisions.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, /*#__PURE__*/React.createElement("td", null, "v", r.version), /*#__PURE__*/React.createElement("td", null, formatDate(r.created_at)), /*#__PURE__*/React.createElement("td", null, r.changes || r.description || 'Updated'))))))))));
}

// ============================================================
// Assessments Tab
// ============================================================

function AssessmentComparison({
  id1,
  id2,
  onBack
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  useEffect(() => {
    api.get('/assessments/compare/' + id1 + '/' + id2).then(d => setData(d.comparison)).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  }, [id1, id2]);
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!data) return null;
  const deltaColor = d => d > 0 ? 'var(--success)' : d < 0 ? 'var(--danger)' : 'var(--text-muted)';
  const deltaSign = d => d > 0 ? '+' : '';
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
  }, "Change"))), /*#__PURE__*/React.createElement("tbody", null, data.criteria.map((c, i) => /*#__PURE__*/React.createElement("tr", {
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
  }, c.delta !== null ? `${deltaSign(c.delta)}${c.delta}` : 'N/A')))))))));
}
function AssessmentsTab({
  projectId
}) {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [viewId, setViewId] = useState(null);
  const [summary, setSummary] = useState(null);
  const [compareIds, setCompareIds] = useState(null);
  const [selectedForCompare, setSelectedForCompare] = useState([]);
  const [autoAnalyzing, setAutoAnalyzing] = useState(false);
  const [autoResult, setAutoResult] = useState(null);
  const [showAutoDetail, setShowAutoDetail] = useState(false);
  const toast = useToast();
  const toggleCompare = id => {
    setSelectedForCompare(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 2) return [prev[1], id]; // Replace oldest selection
      return [...prev, id];
    });
  };
  const load = () => {
    setLoading(true);
    api.get('/assessments/project/' + projectId).then(d => setAssessments(d.assessments || [])).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
    api.get('/assessments/project/' + projectId + '/summary').then(d => setSummary(d.summary)).catch(() => {});
    // Load latest auto quality score
    api.get('/quality/project/' + projectId + '/score').then(d => {
      if (d.score !== null) setAutoResult(d);
    }).catch(() => {});
  };
  useEffect(load, [projectId]);
  const runAutoAssess = async () => {
    setAutoAnalyzing(true);
    try {
      const data = await api.post('/quality/analyze', {
        project_id: projectId
      });
      setAutoResult({
        score: data.result.score,
        belt: data.result.belt,
        criteria: data.result.checks,
        coachPlan: data.result.coachPlan,
        categories: data.result.categories
      });
      toast('Auto quality assessment complete!', 'success');
      load();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setAutoAnalyzing(false);
    }
  };
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (compareIds) return /*#__PURE__*/React.createElement(AssessmentComparison, {
    id1: compareIds[0],
    id2: compareIds[1],
    onBack: () => {
      setCompareIds(null);
      setSelectedForCompare([]);
    }
  });
  if (viewId) return /*#__PURE__*/React.createElement(AssessmentDetail, {
    assessmentId: viewId,
    onBack: () => {
      setViewId(null);
      load();
    }
  });
  if (showCreate) return /*#__PURE__*/React.createElement(CreateAssessment, {
    projectId: projectId,
    onBack: () => {
      setShowCreate(false);
      load();
    }
  });
  if (showAutoDetail && autoResult) return /*#__PURE__*/React.createElement(AutoQualityDetail, {
    result: autoResult,
    onBack: () => setShowAutoDetail(false)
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
    onClick: () => setCompareIds(selectedForCompare)
  }, "Compare Selected"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-sm",
    style: {
      background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
      color: '#fff',
      border: 'none'
    },
    onClick: runAutoAssess,
    disabled: autoAnalyzing
  }, autoAnalyzing ? 'Analyzing...' : '\u2699 Auto-Assess'), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: () => setShowCreate(true)
  }, "+ New Assessment"))), autoResult && autoResult.belt && /*#__PURE__*/React.createElement("div", {
    className: "card mb-4",
    style: {
      background: 'linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.08))',
      border: '1px solid rgba(99,102,241,0.2)',
      cursor: 'pointer'
    },
    onClick: () => setShowAutoDetail(true)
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
  }, autoResult.criteria ? `${autoResult.criteria.filter(c => c.pass).length}/${autoResult.criteria.length} checks passed` : ''), /*#__PURE__*/React.createElement("span", {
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
    className: `health-score ${summary.overall_health >= 70 ? 'pass' : summary.overall_health >= 50 ? 'warning' : 'fail'}`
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
  }, "Missing: "), summary.missing_assessments.map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    className: "badge badge-secondary",
    style: {
      cursor: 'pointer',
      marginRight: 4
    },
    onClick: () => {
      setShowCreate(true);
    }
  }, ASSESSMENT_LABELS[t] || t)))), assessments.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83D\uDCCA',
    title: "No assessments",
    description: "Run code quality, security, or other assessments.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => setShowCreate(true)
    }, "Create Assessment")
  }) : /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      width: 30
    }
  }), /*#__PURE__*/React.createElement("th", null, "Title"), /*#__PURE__*/React.createElement("th", null, "Type"), /*#__PURE__*/React.createElement("th", null, "Score"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Date"), /*#__PURE__*/React.createElement("th", null))), /*#__PURE__*/React.createElement("tbody", null, assessments.map(a => {
    const score = a.overall_score || a.score || 0;
    const isAuto = a.type === 'automated';
    const belt = isAuto ? getBeltForScore(score) : null;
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
      onChange: () => toggleCompare(a.id)
    })), /*#__PURE__*/React.createElement("td", {
      style: {
        fontWeight: 500,
        cursor: 'pointer'
      },
      onClick: () => setViewId(a.id || a._id)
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
      className: `badge badge-${statusBadgeClass(a.status)}`
    }, (a.status || 'draft').replace(/_/g, ' '))), /*#__PURE__*/React.createElement("td", {
      className: "text-muted text-sm"
    }, formatDate(a.created_at)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-ghost btn-sm",
      onClick: () => setViewId(a.id || a._id)
    }, "View")));
  })))));
}
function AutoQualityDetail({
  result,
  onBack
}) {
  const checks = result.criteria || [];
  const categories = {};
  checks.forEach(c => {
    if (!categories[c.category]) categories[c.category] = [];
    categories[c.category].push(c);
  });
  const coachPlan = result.coachPlan || {};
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
  }, result.belt.title, " \u2014 ", Math.round(result.score), "% quality score"))), Object.entries(categories).map(([cat, catChecks]) => {
    const passed = catChecks.filter(c => c.pass).length;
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
    }, passed, "/", catChecks.length, " passed")), catChecks.map(c => /*#__PURE__*/React.createElement("div", {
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
    }, c.pass ? '\u2705' : '\u274C'), /*#__PURE__*/React.createElement("div", {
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
    }, c.weight, "pt")))));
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
  }, "Quick Wins"), coachPlan.quickWins.map((q, i) => /*#__PURE__*/React.createElement("div", {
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
  }, "\u25B6"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "[", q.category, "]"), " ", q.action)))), coachPlan.highImpact && coachPlan.highImpact.length > 0 && /*#__PURE__*/React.createElement("div", {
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
  }, "High Impact"), coachPlan.highImpact.map((h, i) => /*#__PURE__*/React.createElement("div", {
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
  }, "\u25B6"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, "[", h.category, "]"), " ", h.action, " (", h.impact, "pt)")))), coachPlan.trainingPlan && coachPlan.trainingPlan.length > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      fontSize: 13,
      color: '#6366f1',
      marginBottom: 8
    }
  }, "Training Focus"), coachPlan.trainingPlan.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      fontSize: 13,
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("strong", null, t.category), " (", t.score, "%) \u2014 Focus on: ", t.focus.join(', ')))))));
}
function CreateAssessment({
  projectId,
  onBack
}) {
  const [type, setType] = useState('code_quality');
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const handleCreate = async () => {
    if (!title) return toast('Title is required', 'warning');
    setSaving(true);
    try {
      await api.post('/assessments', {
        project_id: projectId,
        type,
        title,
        use_template: true
      });
      toast('Assessment created!', 'success');
      onBack();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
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
    onChange: e => setTitle(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assessment Type"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: type,
    onChange: e => setType(e.target.value)
  }, ASSESSMENT_TYPES.map(t => /*#__PURE__*/React.createElement("option", {
    key: t,
    value: t
  }, ASSESSMENT_LABELS[t]))), /*#__PURE__*/React.createElement("div", {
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
function AssessmentDetail({
  assessmentId,
  onBack
}) {
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [criteria, setCriteria] = useState([]);
  const [findings, setFindings] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [blockers, setBlockers] = useState([]);
  const [newFinding, setNewFinding] = useState('');
  const [newFindingSeverity, setNewFindingSeverity] = useState('medium');
  const [newRec, setNewRec] = useState('');
  const [newBlocker, setNewBlocker] = useState('');
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  useEffect(() => {
    api.get('/assessments/' + assessmentId).then(d => {
      const a = d.assessment || d;
      setAssessment(a);
      setCriteria(a.criteria || []);
      setFindings(a.findings || []);
      setRecommendations(a.recommendations || []);
      setBlockers(a.blockers || []);
    }).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  }, [assessmentId]);
  const overallScore = useMemo(() => {
    if (criteria.length === 0) return 0;
    const totalWeight = criteria.reduce((sum, c) => sum + (c.weight || 0), 0);
    if (totalWeight === 0) return Math.round(criteria.reduce((sum, c) => sum + (c.score || 0), 0) / criteria.length);
    const weightedScore = criteria.reduce((sum, c) => sum + (c.score || 0) * (c.weight || 0) / 100, 0);
    return Math.round(weightedScore / totalWeight * 100);
  }, [criteria]);
  const updateCriteria = (idx, field, val) => {
    const updated = [...criteria];
    updated[idx] = {
      ...updated[idx],
      [field]: field === 'score' ? Number(val) : val
    };
    setCriteria(updated);
  };
  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/assessments/' + assessmentId, {
        criteria,
        findings,
        recommendations,
        blockers
      });
      toast('Assessment saved!', 'success');
      setEditing(false);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
  if (loading) return /*#__PURE__*/React.createElement(Loading, null);
  if (!assessment) return null;
  const scoreClass = overallScore >= 70 ? 'pass' : overallScore >= 50 ? 'warning' : 'fail';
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
    className: `badge badge-${statusBadgeClass(assessment.status)}`
  }, (assessment.status || 'draft').replace(/_/g, ' ')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, editing ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => setEditing(false)
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'Saving...' : 'Save')) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: () => setEditing(true)
  }, "Edit Scores"), /*#__PURE__*/React.createElement("a", {
    href: '/api/assessments/' + assessmentId + '/export/pdf',
    className: "btn btn-secondary btn-sm",
    target: "_blank",
    style: {
      textDecoration: 'none'
    }
  }, "Export PDF"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-sm",
    style: {
      color: 'var(--danger)'
    },
    onClick: async () => {
      if (confirm('Delete this assessment? This cannot be undone.')) {
        try {
          await api.del('/assessments/' + assessmentId);
          toast('Assessment deleted', 'success');
          onBack();
        } catch (err) {
          toast(err.message, 'error');
        }
      }
    }
  }, "Delete")))), /*#__PURE__*/React.createElement("div", {
    className: "scorecard"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-body scorecard-overall"
  }, /*#__PURE__*/React.createElement("div", {
    className: `score-circle score-${scoreClass}`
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
  }, criteria.map((c, idx) => /*#__PURE__*/React.createElement("div", {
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
    onChange: e => updateCriteria(idx, 'score', e.target.value)
  }), /*#__PURE__*/React.createElement("input", {
    type: "number",
    className: "criteria-score-input",
    min: "0",
    max: "100",
    value: c.score || 0,
    onChange: e => updateCriteria(idx, 'score', e.target.value)
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "criteria-bar-wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: `criteria-bar ${(c.score || 0) >= 70 ? 'green' : (c.score || 0) >= 50 ? 'yellow' : 'red'}`,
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
  }, "How to improve:"), c.guidance.map((g, gi) => /*#__PURE__*/React.createElement("div", {
    key: gi,
    className: "criteria-guidance-item"
  }, g))), c.notes && !editing && /*#__PURE__*/React.createElement("div", {
    className: "criteria-notes"
  }, "Note: ", c.notes)))), editing && /*#__PURE__*/React.createElement("div", {
    className: "form-group mt-4"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Notes"), criteria.map((c, idx) => /*#__PURE__*/React.createElement("div", {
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
    onChange: e => updateCriteria(idx, 'notes', e.target.value)
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "dashboard-grid-equal"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Findings")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "findings-list"
  }, findings.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "finding-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: `badge badge-${(f.severity || 'medium') === 'critical' ? 'danger' : (f.severity || 'medium') === 'high' ? 'warning' : (f.severity || 'medium') === 'low' ? 'secondary' : 'info'}`,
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
    onClick: () => setFindings(prev => prev.filter((_, j) => j !== i))
  }, "\xD7"))), findings.length === 0 && /*#__PURE__*/React.createElement("p", {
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
    onChange: e => setNewFindingSeverity(e.target.value)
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
    onChange: e => setNewFinding(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter' && newFinding.trim()) {
        setFindings(prev => [...prev, {
          text: newFinding.trim(),
          severity: newFindingSeverity || 'medium'
        }]);
        setNewFinding('');
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => {
      if (newFinding.trim()) {
        setFindings(prev => [...prev, {
          text: newFinding.trim(),
          severity: newFindingSeverity || 'medium'
        }]);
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
  }, recommendations.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "finding-item"
  }, /*#__PURE__*/React.createElement("span", {
    className: "finding-item-icon"
  }, '\uD83D\uDCA1'), /*#__PURE__*/React.createElement("p", null, typeof r === 'string' ? r : r.text || r.description), editing && /*#__PURE__*/React.createElement("button", {
    className: "btn-remove",
    onClick: () => setRecommendations(prev => prev.filter((_, j) => j !== i))
  }, "\xD7"))), recommendations.length === 0 && /*#__PURE__*/React.createElement("p", {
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
    onChange: e => setNewRec(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter' && newRec.trim()) {
        setRecommendations(prev => [...prev, newRec.trim()]);
        setNewRec('');
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => {
      if (newRec.trim()) {
        setRecommendations(prev => [...prev, newRec.trim()]);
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
  }, blockers.map((b, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "finding-item",
    style: {
      background: 'var(--danger-bg)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "finding-item-icon"
  }, '\uD83D\uDED1'), /*#__PURE__*/React.createElement("p", null, typeof b === 'string' ? b : b.text || b.description), editing && /*#__PURE__*/React.createElement("button", {
    className: "btn-remove",
    onClick: () => setBlockers(prev => prev.filter((_, j) => j !== i))
  }, "\xD7"))), blockers.length === 0 && /*#__PURE__*/React.createElement("p", {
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
    onChange: e => setNewBlocker(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter' && newBlocker.trim()) {
        setBlockers(prev => [...prev, newBlocker.trim()]);
        setNewBlocker('');
      }
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-danger btn-sm",
    onClick: () => {
      if (newBlocker.trim()) {
        setBlockers(prev => [...prev, newBlocker.trim()]);
        setNewBlocker('');
      }
    }
  }, "Add"))))));
}

// ============================================================
// Tasks Tab
// ============================================================

function TasksTab({
  projectId
}) {
  const [view, setView] = useState('board');
  const [division, setDivision] = useState('all');
  const [tasks, setTasks] = useState([]);
  const [boardData, setBoardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [viewTask, setViewTask] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [users, setUsers] = useState([]);
  const toast = useToast();
  const load = () => {
    setLoading(true);
    const params = division !== 'all' ? '?division=' + division : '';
    if (view === 'board') {
      api.get('/tasks/project/' + projectId + '/board' + params).then(d => setBoardData(d.board || d)).catch(() => {
        // fallback to list
        api.get('/tasks/project/' + projectId + params).then(d => {
          const list = d.tasks || [];
          const board = {};
          TASK_STATUSES.forEach(s => board[s] = list.filter(t => t.status === s));
          setBoardData(board);
        }).catch(e => toast(e.message, 'error'));
      }).finally(() => setLoading(false));
    } else {
      let q = '?';
      if (division !== 'all') q += 'division=' + division + '&';
      if (statusFilter) q += 'status=' + statusFilter;
      api.get('/tasks/project/' + projectId + q).then(d => setTasks(d.tasks || [])).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
    }
  };
  useEffect(load, [projectId, view, division, statusFilter]);
  useEffect(() => {
    api.get('/users').then(d => setUsers(d.users || [])).catch(() => {});
  }, []);
  const moveTask = async (taskId, newStatus) => {
    try {
      await api.put('/tasks/' + taskId, {
        status: newStatus
      });
      load();
    } catch (err) {
      toast(err.message, 'error');
    }
  };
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
    className: `view-toggle-btn ${view === 'board' ? 'active' : ''}`,
    onClick: () => setView('board')
  }, '\u2593'), /*#__PURE__*/React.createElement("button", {
    className: `view-toggle-btn ${view === 'list' ? 'active' : ''}`,
    onClick: () => setView('list')
  }, '\u2630')), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: () => setShowCreate(true)
  }, "+ New Task"))), /*#__PURE__*/React.createElement("div", {
    className: "kanban-divisions"
  }, ['all', ...DIVISIONS].map(d => /*#__PURE__*/React.createElement("button", {
    key: d,
    className: `kanban-div-tab ${division === d ? 'active' : ''}`,
    onClick: () => setDivision(d)
  }, d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)))), view === 'board' ? /*#__PURE__*/React.createElement("div", {
    className: "kanban-board"
  }, TASK_STATUSES.map(status => {
    const columnTasks = boardData ? boardData[status] || [] : [];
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
    }, columnTasks.map(task => /*#__PURE__*/React.createElement("div", {
      key: task.id || task._id,
      className: "kanban-card",
      onClick: () => setViewTask(task.id || task._id)
    }, /*#__PURE__*/React.createElement("div", {
      className: "kanban-card-title"
    }, task.title), /*#__PURE__*/React.createElement("div", {
      className: "kanban-card-meta"
    }, /*#__PURE__*/React.createElement("div", {
      className: "kanban-card-meta-left"
    }, /*#__PURE__*/React.createElement("span", {
      className: `priority-dot priority-${task.priority || 1}`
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
    }, initials(task.assigned_to_user))))), columnTasks.length === 0 && /*#__PURE__*/React.createElement("div", {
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
    onChange: e => setStatusFilter(e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "All Statuses"), TASK_STATUSES.map(s => /*#__PURE__*/React.createElement("option", {
    key: s,
    value: s
  }, STATUS_LABELS[s])))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "table-wrap"
  }, /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Priority"), /*#__PURE__*/React.createElement("th", null, "Title"), /*#__PURE__*/React.createElement("th", null, "Status"), /*#__PURE__*/React.createElement("th", null, "Division"), /*#__PURE__*/React.createElement("th", null, "Assignee"), /*#__PURE__*/React.createElement("th", null, "Due Date"))), /*#__PURE__*/React.createElement("tbody", null, tasks.map(t => /*#__PURE__*/React.createElement("tr", {
    key: t.id || t._id,
    style: {
      cursor: 'pointer'
    },
    onClick: () => setViewTask(t.id || t._id)
  }, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `priority-dot priority-${t.priority || 1}`
  }), " ", priorityLabel(t.priority)), /*#__PURE__*/React.createElement("td", {
    style: {
      fontWeight: 500
    }
  }, t.title), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `badge badge-${statusBadgeClass(t.status)}`
  }, STATUS_LABELS[t.status] || t.status)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "badge badge-secondary"
  }, t.division)), /*#__PURE__*/React.createElement("td", null, t.assigned_to_user ? userName(t.assigned_to_user) : '-'), /*#__PURE__*/React.createElement("td", {
    className: "text-muted text-sm"
  }, formatDate(t.due_date)))), tasks.length === 0 && /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: "6",
    style: {
      textAlign: 'center',
      padding: 40,
      color: 'var(--text-muted)'
    }
  }, "No tasks found"))))))), showCreate && /*#__PURE__*/React.createElement(CreateTaskModal, {
    projectId: projectId,
    users: users,
    onClose: () => setShowCreate(false),
    onCreated: () => {
      setShowCreate(false);
      load();
    }
  }), viewTask && /*#__PURE__*/React.createElement(TaskDetailModal, {
    taskId: viewTask,
    users: users,
    onClose: () => {
      setViewTask(null);
      load();
    }
  }));
}
function CreateTaskModal({
  projectId,
  users,
  onClose,
  onCreated
}) {
  const [form, setForm] = useState({
    project_id: projectId,
    title: '',
    description: '',
    division: 'fullstack',
    priority: 3,
    assigned_to: '',
    due_date: ''
  });
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const set = (k, v) => setForm(prev => ({
    ...prev,
    [k]: v
  }));
  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.title) return toast('Title is required', 'warning');
    setSaving(true);
    try {
      const payload = {
        ...form,
        priority: Number(form.priority)
      };
      if (!payload.assigned_to) delete payload.assigned_to;
      if (!payload.due_date) delete payload.due_date;
      await api.post('/tasks', payload);
      toast('Task created!', 'success');
      onCreated();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    onChange: e => set('title', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe the task...",
    value: form.description,
    onChange: e => set('description', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Division"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.division,
    onChange: e => set('division', e.target.value)
  }, DIVISIONS.map(d => /*#__PURE__*/React.createElement("option", {
    key: d,
    value: d
  }, d.charAt(0).toUpperCase() + d.slice(1))))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Priority (1-5)"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.priority,
    onChange: e => set('priority', e.target.value)
  }, [1, 2, 3, 4, 5].map(p => /*#__PURE__*/React.createElement("option", {
    key: p,
    value: p
  }, p, " - ", priorityLabel(p)))))), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assign To"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.assigned_to,
    onChange: e => set('assigned_to', e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Unassigned"), users.map(u => /*#__PURE__*/React.createElement("option", {
    key: u.id || u._id,
    value: u.id || u._id
  }, userName(u))))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Due Date"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "date",
    value: form.due_date,
    onChange: e => set('due_date', e.target.value)
  })))));
}
function TaskDetailModal({
  taskId,
  users,
  onClose
}) {
  const [task, setTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [posting, setPosting] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const toast = useToast();
  useEffect(() => {
    Promise.all([api.get('/tasks/' + taskId).catch(() => null), api.get('/tasks/' + taskId + '/comments').catch(() => ({
      comments: []
    }))]).then(([t, c]) => {
      const taskData = t?.task || t;
      setTask(taskData);
      setEditForm({
        status: taskData?.status,
        priority: taskData?.priority,
        assigned_to: taskData?.assigned_to || ''
      });
      setComments(c?.comments || []);
    }).finally(() => setLoading(false));
  }, [taskId]);
  const postComment = async () => {
    if (!newComment.trim()) return;
    setPosting(true);
    try {
      await api.post('/tasks/' + taskId + '/comments', {
        content: newComment
      });
      setNewComment('');
      const c = await api.get('/tasks/' + taskId + '/comments').catch(() => ({
        comments: []
      }));
      setComments(c.comments || []);
      toast('Comment added', 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setPosting(false);
    }
  };
  const saveEdit = async () => {
    try {
      await api.put('/tasks/' + taskId, editForm);
      toast('Task updated!', 'success');
      setEditing(false);
      const t = await api.get('/tasks/' + taskId).catch(() => null);
      if (t) setTask(t.task || t);
    } catch (err) {
      toast(err.message, 'error');
    }
  };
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
    className: `badge badge-${statusBadgeClass(task.status)}`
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
    onChange: e => setEditForm(p => ({
      ...p,
      status: e.target.value
    }))
  }, TASK_STATUSES.map(s => /*#__PURE__*/React.createElement("option", {
    key: s,
    value: s
  }, STATUS_LABELS[s])))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Priority"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: editForm.priority,
    onChange: e => setEditForm(p => ({
      ...p,
      priority: Number(e.target.value)
    }))
  }, [1, 2, 3, 4, 5].map(p => /*#__PURE__*/React.createElement("option", {
    key: p,
    value: p
  }, p, " - ", priorityLabel(p)))))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Assign To"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: editForm.assigned_to,
    onChange: e => setEditForm(p => ({
      ...p,
      assigned_to: e.target.value
    }))
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "Unassigned"), users.map(u => /*#__PURE__*/React.createElement("option", {
    key: u.id || u._id,
    value: u.id || u._id
  }, userName(u))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: saveEdit
  }, "Save Changes"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => setEditing(false)
  }, "Cancel"))) : /*#__PURE__*/React.createElement("div", {
    className: "mb-4"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost btn-sm",
    onClick: () => setEditing(true)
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
  }, "COMMENTS (", comments.length, ")"), /*#__PURE__*/React.createElement("div", null, comments.map((c, i) => /*#__PURE__*/React.createElement("div", {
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
  }, c.content || c.text)))), comments.length === 0 && /*#__PURE__*/React.createElement("p", {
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
    onChange: e => setNewComment(e.target.value),
    onKeyDown: e => {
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

function KnowledgeTab({
  projectId
}) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [showInline, setShowInline] = useState(false);
  const [viewFile, setViewFile] = useState(null);
  const toast = useToast();
  const load = () => {
    setLoading(true);
    const q = category ? '?category=' + category : '';
    api.get('/knowledge/project/' + projectId + q).then(d => setFiles(d.files || [])).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  };
  useEffect(load, [projectId, category]);
  if (viewFile) return /*#__PURE__*/React.createElement(KnowledgeViewer, {
    fileId: viewFile,
    projectId: projectId,
    onBack: () => {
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
    onClick: () => setShowUpload(true)
  }, "Upload File"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: () => setShowInline(true)
  }, "+ Create Entry"))), /*#__PURE__*/React.createElement("div", {
    className: "category-filters"
  }, /*#__PURE__*/React.createElement("button", {
    className: `category-pill ${category === '' ? 'active' : ''}`,
    onClick: () => setCategory('')
  }, "All"), KB_CATEGORIES.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    className: `category-pill ${category === c ? 'active' : ''}`,
    onClick: () => setCategory(c)
  }, c))), loading ? /*#__PURE__*/React.createElement(Loading, null) : files.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83D\uDCDA',
    title: "No knowledge entries",
    description: "Upload files or create inline entries to build your knowledge base."
  }) : /*#__PURE__*/React.createElement("div", {
    className: "kb-grid"
  }, files.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.id || f._id,
    className: "kb-card",
    onClick: () => setViewFile(f.id || f._id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "kb-card-icon"
  }, f.category === 'skill' ? '\uD83C\uDFAF' : f.category === 'rule' ? '\uD83D\uDCCF' : f.category === 'guideline' ? '\uD83D\uDCD6' : f.category === 'template' ? '\uD83D\uDCC4' : f.category === 'reference' ? '\uD83D\uDD16' : '\uD83C\uDFD3'), /*#__PURE__*/React.createElement("div", {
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
    className: `badge badge-${statusBadgeClass(f.category)}`
  }, f.category), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-muted"
  }, formatDate(f.updated_at || f.created_at))), f.tags && f.tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "kb-card-tags"
  }, f.tags.map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "kb-tag"
  }, t)))))), showUpload && /*#__PURE__*/React.createElement(UploadFileModal, {
    projectId: projectId,
    onClose: () => setShowUpload(false),
    onDone: () => {
      setShowUpload(false);
      load();
    }
  }), showInline && /*#__PURE__*/React.createElement(InlineCreateModal, {
    projectId: projectId,
    onClose: () => setShowInline(false),
    onDone: () => {
      setShowInline(false);
      load();
    }
  }));
}
function UploadFileModal({
  projectId,
  onClose,
  onDone
}) {
  const [file, setFile] = useState(null);
  const [cat, setCat] = useState('reference');
  const [tags, setTags] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();
  const toast = useToast();
  const handleDrop = e => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
  };
  const handleUpload = async () => {
    if (!file) return toast('Please select a file', 'warning');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('project_id', projectId);
      fd.append('category', cat);
      fd.append('tags', tags);
      await api.upload('/knowledge/upload', fd);
      toast('File uploaded!', 'success');
      onDone();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };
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
    className: `upload-zone ${dragOver ? 'drag-over' : ''}`,
    onDragOver: e => {
      e.preventDefault();
      setDragOver(true);
    },
    onDragLeave: () => setDragOver(false),
    onDrop: handleDrop,
    onClick: () => fileRef.current.click()
  }, /*#__PURE__*/React.createElement("span", {
    className: "upload-zone-icon"
  }, '\uD83D\uDCC2'), /*#__PURE__*/React.createElement("div", {
    className: "upload-zone-text"
  }, file ? file.name : 'Drop file here or click to browse'), /*#__PURE__*/React.createElement("div", {
    className: "upload-zone-hint"
  }, "Supports .md, .txt, and other text files"), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    style: {
      display: 'none'
    },
    onChange: e => {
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
    onChange: e => setCat(e.target.value)
  }, KB_CATEGORIES.map(c => /*#__PURE__*/React.createElement("option", {
    key: c,
    value: c
  }, c.charAt(0).toUpperCase() + c.slice(1))))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Tags (comma-separated)"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "react, best-practices",
    value: tags,
    onChange: e => setTags(e.target.value)
  }))));
}
function InlineCreateModal({
  projectId,
  onClose,
  onDone
}) {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [cat, setCat] = useState('guideline');
  const [tags, setTags] = useState('');
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const handleSave = async () => {
    if (!name || !content) return toast('Name and content are required', 'warning');
    setSaving(true);
    try {
      const tagArr = tags.split(',').map(t => t.trim()).filter(Boolean);
      await api.post('/knowledge', {
        project_id: projectId,
        original_name: name,
        content,
        category: cat,
        tags: tagArr
      });
      toast('Knowledge entry created!', 'success');
      onDone();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    onChange: e => setName(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: cat,
    onChange: e => setCat(e.target.value)
  }, KB_CATEGORIES.map(c => /*#__PURE__*/React.createElement("option", {
    key: c,
    value: c
  }, c.charAt(0).toUpperCase() + c.slice(1))))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Tags (comma-separated)"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    placeholder: "react, patterns",
    value: tags,
    onChange: e => setTags(e.target.value)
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
    onClick: () => setPreviewMode(false)
  }, "Write"), /*#__PURE__*/React.createElement("button", {
    className: previewMode ? 'active' : '',
    onClick: () => setPreviewMode(true)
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
    onChange: e => setContent(e.target.value)
  }))));
}
function KnowledgeViewer({
  fileId,
  projectId,
  onBack
}) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState('');
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  useEffect(() => {
    api.get('/knowledge/' + fileId).then(d => {
      const f = d.file || d.knowledge || d;
      setFile(f);
      setEditContent(f.content || '');
    }).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  }, [fileId]);
  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/knowledge/' + fileId, {
        content: editContent
      });
      toast('Entry updated!', 'success');
      setFile(prev => ({
        ...prev,
        content: editContent
      }));
      setEditing(false);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
  const handleDelete = async () => {
    if (!confirm('Delete this knowledge entry?')) return;
    try {
      await api.del('/knowledge/' + fileId);
      toast('Entry deleted', 'success');
      onBack();
    } catch (err) {
      toast(err.message, 'error');
    }
  };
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
    className: `badge badge-${statusBadgeClass(file.category)}`
  }, file.category), (file.tags || []).map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: "kb-tag"
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, editing ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => setEditing(false)
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary btn-sm",
    onClick: handleSave,
    disabled: saving
  }, saving ? 'Saving...' : 'Save')) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => setEditing(true)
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
    onChange: e => setEditContent(e.target.value)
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

function CoachingTab({
  projectId
}) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [viewSession, setViewSession] = useState(null);
  const toast = useToast();
  const load = () => {
    setLoading(true);
    api.get('/coaching/project/' + projectId).then(d => setSessions(d.sessions || [])).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  };
  useEffect(load, [projectId]);
  if (viewSession) return /*#__PURE__*/React.createElement(CoachingDetail, {
    sessionId: viewSession,
    onBack: () => {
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
    onClick: () => setShowCreate(true)
  }, "+ New Session")), loading ? /*#__PURE__*/React.createElement(Loading, null) : sessions.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83C\uDFAF',
    title: "No coaching sessions",
    description: "Create a coaching session to track team development.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => setShowCreate(true)
    }, "Create Session")
  }) : sessions.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.id || s._id,
    className: "coaching-card",
    onClick: () => setViewSession(s.id || s._id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "coaching-card-header"
  }, /*#__PURE__*/React.createElement("span", {
    className: "coaching-card-title"
  }, s.title || s.topic || 'Coaching Session'), /*#__PURE__*/React.createElement("span", {
    className: `badge badge-${statusBadgeClass(s.status)}`
  }, (s.status || 'scheduled').replace(/_/g, ' '))), /*#__PURE__*/React.createElement("div", {
    className: "coaching-card-desc"
  }, s.notes || s.description || 'No description'), /*#__PURE__*/React.createElement("div", {
    className: "coaching-meta"
  }, s.coach_name && /*#__PURE__*/React.createElement("span", null, "Coach: ", s.coach_name), s.session_date && /*#__PURE__*/React.createElement("span", null, "Scheduled: ", formatDate(s.session_date)), /*#__PURE__*/React.createElement("span", null, "Created: ", formatDate(s.created_at))))), showCreate && /*#__PURE__*/React.createElement(CreateCoachingModal, {
    projectId: projectId,
    onClose: () => setShowCreate(false),
    onDone: () => {
      setShowCreate(false);
      load();
    }
  }));
}
function CreateCoachingModal({
  projectId,
  onClose,
  onDone
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const handleCreate = async () => {
    if (!title) return toast('Title is required', 'warning');
    setSaving(true);
    try {
      await api.post('/coaching', {
        project_id: projectId,
        title,
        description
      });
      toast('Coaching session created!', 'success');
      onDone();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    onChange: e => setTitle(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Description / Agenda"), /*#__PURE__*/React.createElement("textarea", {
    className: "form-textarea",
    placeholder: "Describe the coaching session agenda...",
    value: description,
    onChange: e => setDescription(e.target.value)
  })));
}
function CoachingDetail({
  sessionId,
  onBack
}) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionItems, setActionItems] = useState([]);
  const [newAction, setNewAction] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  useEffect(() => {
    api.get('/coaching/' + sessionId).then(d => {
      const s = d.session || d.coaching || d;
      setSession(s);
      setActionItems(s.action_items || []);
      setNotes(s.notes || s.description || '');
    }).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  }, [sessionId]);
  const toggleAction = idx => {
    const updated = [...actionItems];
    updated[idx] = {
      ...updated[idx],
      completed: !updated[idx].completed
    };
    setActionItems(updated);
  };
  const addAction = () => {
    if (!newAction.trim()) return;
    setActionItems(prev => [...prev, {
      text: newAction.trim(),
      completed: false
    }]);
    setNewAction('');
  };
  const removeAction = idx => {
    setActionItems(prev => prev.filter((_, i) => i !== idx));
  };
  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put('/coaching/' + sessionId, {
        notes,
        action_items: actionItems
      });
      toast('Session updated!', 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    className: `badge badge-${statusBadgeClass(session.status)}`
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
    onChange: e => setNotes(e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", null, "Action Items")), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, actionItems.map((item, idx) => /*#__PURE__*/React.createElement("div", {
    key: idx,
    className: `action-item ${item.completed ? 'completed' : ''}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: item.completed,
    onChange: () => toggleAction(idx)
  }), /*#__PURE__*/React.createElement("span", null, typeof item === 'string' ? item : item.text), /*#__PURE__*/React.createElement("button", {
    className: "btn-remove",
    onClick: () => removeAction(idx)
  }, "\xD7"))), actionItems.length === 0 && /*#__PURE__*/React.createElement("p", {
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
    onChange: e => setNewAction(e.target.value),
    onKeyDown: e => {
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

function GitTab({
  projectId,
  projectName
}) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState(null);
  const toast = useToast();

  // GitHub connection state
  const [showConnect, setShowConnect] = useState(false);
  const [repoUrl, setRepoUrl] = useState('');
  const [ghToken, setGhToken] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [connected, setConnected] = useState(null);

  // Analysis state
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  // Auto-assess state
  const [autoAssessing, setAutoAssessing] = useState(false);

  // Generate state
  const [showGenerate, setShowGenerate] = useState(false);
  const [repoName, setRepoName] = useState(projectName ? projectName.toLowerCase().replace(/\s+/g, '-') : '');
  const [generating, setGenerating] = useState(false);
  useEffect(() => {
    Promise.all([api.get('/git/project/' + projectId), api.get('/projects/' + projectId)]).then(([gitData, projData]) => {
      setRepos(gitData.repositories || gitData.repos || []);
      setProject(projData.project || projData);
      if ((projData.project || projData)?.repository_url) {
        setConnected({
          url: (projData.project || projData).repository_url
        });
      }
    }).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  }, [projectId]);
  const handleConnect = async () => {
    if (!repoUrl || !ghToken) return toast('Repository URL and GitHub token are required', 'warning');
    setConnecting(true);
    try {
      const data = await api.post('/github/connect', {
        project_id: projectId,
        repo_url: repoUrl,
        github_token: ghToken
      });
      setConnected(data.repo);
      setShowConnect(false);
      toast('GitHub repository connected!', 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setConnecting(false);
    }
  };
  const handleAnalyze = async () => {
    if (!ghToken) return toast('Enter your GitHub token to analyze', 'warning');
    setAnalyzing(true);
    setAnalysis(null);
    try {
      const data = await api.post('/github/analyze', {
        project_id: projectId,
        github_token: ghToken
      });
      setAnalysis(data.analysis);
      toast('Repository analyzed!', 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setAnalyzing(false);
    }
  };
  const handleAutoAssess = async () => {
    if (!ghToken) return toast('GitHub token required', 'warning');
    setAutoAssessing(true);
    try {
      const data = await api.post('/github/auto-assess', {
        project_id: projectId,
        github_token: ghToken,
        types: ['code_quality', 'security', 'architecture']
      });
      toast(`Created ${data.assessments.length} auto-assessment(s)! Review them in the Assessments tab.`, 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setAutoAssessing(false);
    }
  };
  const handleGenerate = async () => {
    if (!repoName) return toast('Repository name required', 'warning');
    setGenerating(true);
    try {
      await api.post('/git/generate', {
        project_id: projectId,
        repo_name: repoName
      });
      toast('Repository generated!', 'success');
      setShowGenerate(false);
      setRepoName('');
      const data = await api.get('/git/project/' + projectId);
      setRepos(data.repositories || data.repos || []);
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setGenerating(false);
    }
  };
  const downloadRepo = repoId => {
    const token = api.getToken();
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
    onClick: () => setShowConnect(true)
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
    onClick: () => setShowConnect(true)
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
    onChange: e => setGhToken(e.target.value)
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
  }, "Branch Protection"))), Object.entries(analysis.assessments).map(([type, criteria]) => {
    const avg = criteria.reduce((s, c) => s + c.score, 0) / criteria.length;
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
    }, Math.round(avg), "%")), criteria.map((c, i) => /*#__PURE__*/React.createElement("div", {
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
    }, c.auto ? c.score + '%' : 'Manual')))));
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
    onClick: () => setShowConnect(true)
  }, "Connect Repository")))), showConnect && /*#__PURE__*/React.createElement(Modal, {
    title: "Connect GitHub Repository",
    onClose: () => setShowConnect(false),
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: () => setShowConnect(false)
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
    onChange: e => setRepoUrl(e.target.value)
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
    onChange: e => setGhToken(e.target.value)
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
    onClick: () => setShowGenerate(true)
  }, "+ Generate Scaffold"))), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, repos.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: '\uD83D\uDD17',
    title: "No generated repositories",
    description: "Generate a project scaffold with SRS docs, CI/CD templates, and quality gates.",
    action: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary",
      onClick: () => setShowGenerate(true)
    }, "Generate Repository")
  }) : repos.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.id || r._id,
    className: "git-repo-card"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "git-repo-name"
  }, r.repo_name || r.name), /*#__PURE__*/React.createElement("div", {
    className: "git-repo-meta"
  }, "Generated ", formatDate(r.created_at), r.include_srs ? ' | SRS included' : '', r.include_knowledge ? ' | Knowledge included' : '')), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary btn-sm",
    onClick: () => downloadRepo(r.id || r._id)
  }, "Download ZIP"))))), showGenerate && /*#__PURE__*/React.createElement(Modal, {
    title: "Generate Project Repository",
    onClose: () => setShowGenerate(false),
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: () => setShowGenerate(false)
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
    onChange: e => setRepoName(e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    className: "form-hint"
  }, "Alphanumeric with hyphens and underscores only"))));
}

// ============================================================
// Deploy Tab
// ============================================================

function DeployTab({
  projectId,
  project
}) {
  const [deployStatus, setDeployStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deploying, setDeploying] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [rollingBack, setRollingBack] = useState(false);
  const [undeploying, setUndeploying] = useState(false);
  const [showLog, setShowLog] = useState(null);
  const [showConfirmUndeploy, setShowConfirmUndeploy] = useState(false);
  const toast = useToast();
  const loadStatus = () => {
    api.get('/deploy/' + projectId + '/status').then(d => setDeployStatus(d)).catch(e => toast(e.message, 'error')).finally(() => setLoading(false));
  };
  useEffect(() => {
    loadStatus();
  }, [projectId]);
  const handleDeploy = async () => {
    if (!project.repository_url) return toast('Connect a GitHub repository first (Git tab)', 'warning');
    setDeploying(true);
    try {
      const repoName = project.repository_url.split('/').slice(-2).join('/');
      const result = await api.post('/deploy', {
        project_id: projectId,
        repo_url: project.repository_url,
        repo_name: repoName,
        is_private: true
      });
      if (result.status === 'failed') {
        toast('Deployment failed: ' + (result.error || 'Unknown error'), 'error');
        setShowLog(result.log ? result.log.join('\n') : null);
      } else {
        toast('Deployed successfully!', 'success');
      }
      loadStatus();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setDeploying(false);
    }
  };
  const handlePull = async () => {
    setPulling(true);
    try {
      const result = await api.post('/deploy/' + projectId + '/pull');
      toast('Pulled latest changes!', 'success');
      if (result.log) setShowLog(result.log.join('\n'));
      loadStatus();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setPulling(false);
    }
  };
  const handleRollback = async () => {
    setRollingBack(true);
    try {
      const result = await api.post('/deploy/' + projectId + '/rollback');
      toast('Rolled back successfully!', 'success');
      if (result.log) setShowLog(result.log.join('\n'));
      loadStatus();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setRollingBack(false);
    }
  };
  const handleUndeploy = async () => {
    setUndeploying(true);
    try {
      await api.post('/deploy/' + projectId + '/undeploy');
      toast('Site undeployed', 'success');
      setShowConfirmUndeploy(false);
      loadStatus();
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setUndeploying(false);
    }
  };
  if (loading) return React.createElement(Loading);
  const statusColors = {
    deployed: 'var(--success)',
    in_progress: 'var(--warning)',
    failed: 'var(--danger)',
    rolled_back: 'var(--warning)',
    undeployed: 'var(--text-muted)',
    not_deployed: 'var(--text-muted)',
    pending: 'var(--info)'
  };
  const isDeployed = deployStatus && deployStatus.deployed;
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
      background: statusColors[deployStatus?.status] || 'var(--text-muted)',
      color: '#fff',
      padding: '4px 12px',
      borderRadius: 12,
      fontSize: 12,
      fontWeight: 600,
      textTransform: 'uppercase'
    }
  }, (deployStatus?.status || 'not_deployed').replace(/_/g, ' ')))), /*#__PURE__*/React.createElement("div", {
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
    onClick: () => setShowConfirmUndeploy(true),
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
  }, "Log"))), /*#__PURE__*/React.createElement("tbody", null, deployStatus.history.map((h, i) => /*#__PURE__*/React.createElement("tr", {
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
    onClick: () => setShowLog(h.log)
  }, "View Log") : '-'))))))), showLog && /*#__PURE__*/React.createElement(Modal, {
    title: "Deploy Log",
    onClose: () => setShowLog(null),
    footer: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: () => setShowLog(null)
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
    onClose: () => setShowConfirmUndeploy(false),
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      onClick: () => setShowConfirmUndeploy(false)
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
  const {
    user,
    updateUser
  } = useAuth();
  const [form, setForm] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    division: user?.division || 'fullstack'
  });
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const set = (k, v) => setForm(prev => ({
    ...prev,
    [k]: v
  }));
  const handleSave = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = await api.put('/auth/profile', form);
      updateUser(data.user || {
        ...user,
        ...form
      });
      toast('Profile updated!', 'success');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };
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
    onChange: e => set('first_name', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Last Name"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    value: form.last_name,
    onChange: e => set('last_name', e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Email"), /*#__PURE__*/React.createElement("input", {
    className: "form-input",
    type: "email",
    value: form.email,
    onChange: e => set('email', e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-group"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Division"), /*#__PURE__*/React.createElement("select", {
    className: "form-select",
    value: form.division,
    onChange: e => set('division', e.target.value)
  }, DIVISIONS.map(d => /*#__PURE__*/React.createElement("option", {
    key: d,
    value: d
  }, d.charAt(0).toUpperCase() + d.slice(1))))), /*#__PURE__*/React.createElement("button", {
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

function OnboardingOverlay({
  onComplete
}) {
  const {
    user
  } = useAuth();
  const [step, setStep] = useState(0);
  const [chatMessages, setChatMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    setTimeout(() => messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    }), 50);
  };
  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  // Start conversation on mount
  useEffect(() => {
    const firstName = user?.first_name || 'there';
    addCodeyMessage(`Hey ${firstName}! I'm **Codey**, your AI Code Quality Coach.\n\n` + `Welcome to **CodeyBee** - a platform for building enterprise-grade software with structured quality practices.\n\n` + `Before I show you around, I'd love to understand where you're coming from so I can be most helpful.\n\n` + `**What best describes you?**\n\n` + `**A)** I'm new to software development\n` + `**B)** I'm a developer, but new to enterprise practices\n` + `**C)** I'm experienced - just learning the platform\n` + `**D)** I'm exploring AI in enterprise software\n\n` + `Type a letter, or just tell me what you're working on!`);
  }, []);
  function addCodeyMessage(text) {
    setTyping(true);
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: text
      }]);
      setTyping(false);
    }, 600);
  }
  function handleSend() {
    const msg = input.trim();
    if (!msg) return;
    setInput('');
    setChatMessages(prev => [...prev, {
      role: 'user',
      content: msg
    }]);

    // Process via the Codey chat API for intelligent adaptive responses
    setTyping(true);
    api.post('/codey/chat', {
      message: msg
    }).then(data => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response
      }]);
      setTyping(false);
      // After first exchange, show the platform tour option
      if (step === 0) setStep(1);
    }).catch(() => {
      setChatMessages(prev => [...prev, {
        role: 'assistant',
        content: "Let me show you around the platform instead! Click **Start Tour** below."
      }]);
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
  const tourSteps = [{
    icon: '\uD83D\uDCC1',
    title: 'Projects',
    desc: 'Everything starts here. Create a project to organize your SRS, tasks, assessments, and code.'
  }, {
    icon: '\uD83D\uDCDD',
    title: 'SRS Documents',
    desc: 'Write clear requirements using the IEEE 830 standard. Testable, traceable, and version-controlled.'
  }, {
    icon: '\u2611',
    title: 'Tasks',
    desc: 'Break work into division-based tasks (Frontend, Backend, QA, Deployment, Fullstack). Async collaboration via comments.'
  }, {
    icon: '\uD83D\uDCCA',
    title: 'Assessments',
    desc: '8 quality gates including AI Readiness and AI Evaluation. Score your project against enterprise standards.'
  }, {
    icon: '\uD83D\uDCDA',
    title: 'Knowledge Base',
    desc: 'Store your team\'s rules, guidelines, templates, and standards. Your single source of truth.'
  }, {
    icon: '\uD83C\uDFAF',
    title: 'Coaching',
    desc: 'Schedule development sessions using proven frameworks (GROW, SBI). Track action items and growth.'
  }, {
    icon: '\uD83D\uDD17',
    title: 'Git Repos',
    desc: 'Generate a complete project scaffold with SRS docs, knowledge base, CI/CD templates, and assessment records.'
  }, {
    icon: '\uD83D\uDC1D',
    title: 'Codey (Me!)',
    desc: 'I\'m always here in the bottom-right corner. Ask me anything about code quality, security, architecture, AI, or how to use the platform.'
  }];
  const renderMarkdown = text => {
    return text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/^- (.+)$/gm, '<span style="display:block;padding-left:12px">\u2022 $1</span>').replace(/^(\d+)\. (.+)$/gm, '<span style="display:block;padding-left:12px">$1. $2</span>').replace(/\n/g, '<br/>');
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "onboarding-overlay"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-logo"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("h1", null, "Welcome to CodeyBee"), /*#__PURE__*/React.createElement("p", null, "Build Better Code, Together")), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-chat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-messages"
  }, chatMessages.map((msg, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: `onboarding-msg ${msg.role}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg-avatar"
  }, msg.role === 'assistant' ? '\uD83D\uDC1D' : '\uD83D\uDC64'), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg-bubble",
    dangerouslySetInnerHTML: {
      __html: msg.role === 'assistant' ? renderMarkdown(msg.content) : msg.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
    }
  }))), typing && /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg assistant"
  }, /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg-avatar"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-msg-bubble"
  }, /*#__PURE__*/React.createElement("em", null, "Codey is typing..."))), /*#__PURE__*/React.createElement("div", {
    ref: messagesEndRef
  })), /*#__PURE__*/React.createElement("div", {
    className: "onboarding-input-area"
  }, /*#__PURE__*/React.createElement("textarea", {
    value: input,
    onChange: e => setInput(e.target.value),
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
  }, tourSteps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "onboarding-tour-card"
  }, /*#__PURE__*/React.createElement("span", {
    className: "onboarding-tour-icon"
  }, s.icon), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, s.title), /*#__PURE__*/React.createElement("p", null, s.desc)))))), /*#__PURE__*/React.createElement("div", {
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
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [codeyMode, setCodeyMode] = useState('checking');
  const [hasApiKey, setHasApiKey] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [savingKey, setSavingKey] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const location = useLocation();

  // Extract project ID from URL if we're in a project
  const projectId = useMemo(() => {
    const match = location.pathname.match(/\/projects\/([a-f0-9-]+)/);
    return match ? match[1] : null;
  }, [location.pathname]);
  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 50);
  }, []);
  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Check API key status on mount
  useEffect(() => {
    api.get('/codey/settings').then(d => {
      setHasApiKey(d.has_api_key);
      setCodeyMode(d.has_api_key ? 'ai' : 'setup-required');
    }).catch(() => setCodeyMode('setup-required'));
  }, []);

  // Load conversation history
  const loadConversations = useCallback(() => {
    api.get('/codey/conversations').then(d => setConversations(d.conversations || [])).catch(() => {});
  }, []);
  useEffect(() => {
    if (open) loadConversations();
  }, [open, loadConversations]);

  // Load a specific conversation
  const loadConversation = async conv => {
    setConversationId(conv.id);
    setShowHistory(false);
    setLoading(true);
    try {
      const data = await api.get('/codey/conversations/' + conv.id + '/messages');
      setMessages((data.messages || []).map(m => ({
        role: m.role,
        content: m.content
      })));
    } catch (err) {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  // Delete a conversation
  const deleteConversation = async (convId, e) => {
    e.stopPropagation();
    try {
      await api.del('/codey/conversations/' + convId);
      setConversations(prev => prev.filter(c => c.id !== convId));
      if (conversationId === convId) {
        newConversation();
      }
    } catch (err) {
      // ignore
    }
  };

  // Save API key
  const saveApiKey = async () => {
    if (!apiKeyInput.trim()) return;
    setSavingKey(true);
    try {
      await api.post('/codey/settings', {
        anthropic_api_key: apiKeyInput.trim()
      });
      setHasApiKey(true);
      setCodeyMode('ai');
      setShowSettings(false);
      setApiKeyInput('');
    } catch (err) {
      alert('Failed to save API key: ' + err.message);
    } finally {
      setSavingKey(false);
    }
  };
  const sendMessage = async text => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(prev => [...prev, {
      role: 'user',
      content: msg
    }]);
    setLoading(true);
    try {
      const data = await api.post('/codey/chat', {
        message: msg,
        conversation_id: conversationId,
        project_id: projectId
      });
      setConversationId(data.conversation_id);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response
      }]);
      if (data.needs_setup) {
        setCodeyMode('setup-required');
        setHasApiKey(false);
      }
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Sorry, I hit a snag. Could you try again? If the problem persists, check your API key in the settings (gear icon)."
      }]);
    } finally {
      setLoading(false);
    }
  };
  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  const newConversation = () => {
    setMessages([]);
    setConversationId(null);
    setShowHistory(false);
    setShowSettings(false);
  };
  const renderMarkdown = text => {
    return text.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>').replace(/^- (.+)$/gm, '<span style="display:block;padding-left:12px">\u2022 $1</span>').replace(/^(\d+)\. (.+)$/gm, '<span style="display:block;padding-left:12px">$1. $2</span>').replace(/\n/g, '<br/>');
  };
  const suggestions = ['Help me write an SRS', 'Code quality tips', 'Security best practices', 'How to run assessments', 'Async workflow tips', 'My project status'];
  if (!open) {
    return /*#__PURE__*/React.createElement("button", {
      className: "codey-fab",
      onClick: () => setOpen(true),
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
    }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-info"
    }, /*#__PURE__*/React.createElement("h3", null, "Codey Settings"), /*#__PURE__*/React.createElement("span", null, "Configure AI")), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-actions"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setShowSettings(false),
      title: "Back to chat"
    }, '\u2190'), /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(false),
      title: "Close"
    }, '\u2715'))), /*#__PURE__*/React.createElement("div", {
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
      onChange: e => setApiKeyInput(e.target.value),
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
    }, '\u2713', " API key is configured. Codey is AI-powered!")), /*#__PURE__*/React.createElement("div", {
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
    }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-info"
    }, /*#__PURE__*/React.createElement("h3", null, "Conversations"), /*#__PURE__*/React.createElement("span", null, conversations.length, " conversation(s)")), /*#__PURE__*/React.createElement("div", {
      className: "codey-header-actions"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setShowHistory(false),
      title: "Back to chat"
    }, '\u2190'), /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(false),
      title: "Close"
    }, '\u2715'))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        overflow: 'auto',
        padding: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => {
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
    }, '\u2795', " New Conversation"), conversations.length === 0 ? /*#__PURE__*/React.createElement("p", {
      style: {
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: 12,
        padding: 20
      }
    }, "No conversations yet. Start chatting with Codey!") : conversations.map(conv => /*#__PURE__*/React.createElement("div", {
      key: conv.id,
      onClick: () => loadConversation(conv),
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
      onClick: e => deleteConversation(conv.id, e),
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
    }, '\uD83D\uDDD1')))));
  }

  // Setup prompt when no API key
  const showSetupPrompt = !hasApiKey && codeyMode === 'setup-required' && messages.length === 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "codey-panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-header"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-avatar"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("div", {
    className: "codey-header-info"
  }, /*#__PURE__*/React.createElement("h3", null, "Codey"), /*#__PURE__*/React.createElement("span", null, "AI Code Quality Coach", codeyMode === 'ai' ? ' \u2022 AI-Powered' : '')), /*#__PURE__*/React.createElement("div", {
    className: "codey-header-actions"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      loadConversations();
      setShowHistory(true);
    },
    title: "Conversation history"
  }, '\uD83D\uDCCB'), /*#__PURE__*/React.createElement("button", {
    onClick: newConversation,
    title: "New conversation"
  }, '\u2795'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowSettings(true),
    title: "Settings"
  }, '\u2699'), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(false),
    title: "Close"
  }, '\u2715'))), showSetupPrompt ? /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome-avatar"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("h3", null, "Hey, I'm Codey!"), /*#__PURE__*/React.createElement("p", null, "Your AI Code Quality Coach. To unlock my full AI-powered capabilities, I need a Claude API key."), /*#__PURE__*/React.createElement("div", {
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
    onClick: () => setShowSettings(true),
    style: {
      marginTop: 8
    }
  }, '\u2699', " Configure API Key")) : messages.length === 0 && !loading ? /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-welcome-avatar"
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("h3", null, "Hey, I'm Codey!"), /*#__PURE__*/React.createElement("p", null, "Your AI Code Quality Coach, powered by Claude. I can help with SRS documents, code reviews, security practices, architecture, assessments, and more."), /*#__PURE__*/React.createElement("div", {
    className: "codey-suggestions"
  }, suggestions.map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: "codey-suggestion",
    onClick: () => sendMessage(s)
  }, s)))) : /*#__PURE__*/React.createElement("div", {
    className: "codey-messages"
  }, messages.map((msg, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: `codey-msg ${msg.role}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-msg-avatar"
  }, msg.role === 'assistant' ? '\uD83D\uDC1D' : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11
    }
  }, '\uD83D\uDC64')), /*#__PURE__*/React.createElement("div", {
    className: "codey-msg-bubble",
    dangerouslySetInnerHTML: {
      __html: msg.role === 'assistant' ? renderMarkdown(msg.content) : msg.content.replace(/</g, '&lt;').replace(/>/g, '&gt;')
    }
  }))), loading && /*#__PURE__*/React.createElement("div", {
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
  }, '\uD83D\uDC1D'), /*#__PURE__*/React.createElement("div", {
    className: "codey-typing-dots"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null))), /*#__PURE__*/React.createElement("div", {
    ref: messagesEndRef
  })), messages.length > 0 && messages.length < 3 && !loading && /*#__PURE__*/React.createElement("div", {
    className: "codey-suggestions"
  }, suggestions.slice(0, 4).map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: "codey-suggestion",
    onClick: () => sendMessage(s)
  }, s))), /*#__PURE__*/React.createElement("div", {
    className: "codey-input-area"
  }, /*#__PURE__*/React.createElement("div", {
    className: "codey-input-row"
  }, /*#__PURE__*/React.createElement("textarea", {
    ref: textareaRef,
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: handleKeyDown,
    placeholder: "Ask Codey anything...",
    rows: 1,
    disabled: loading
  }), /*#__PURE__*/React.createElement("button", {
    className: "codey-send-btn",
    onClick: () => sendMessage(),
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
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));
