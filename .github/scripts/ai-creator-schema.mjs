// What the web app and the workflow script agree on: the payload, the limits, the names and the error codes.
// Pure and without dependencies: it is bundled into the app and run by Node in the workflow.

export const WORKFLOW_FILE = 'ai-creator.yml';
// A dispatch's inputs may hold 65 535 characters in all.
export const MAX_PAYLOAD_CHARS = 60_000;
// The context's share of them, in UTF-8 bytes: base64 makes four characters of three.
export const CONTEXT_BUDGET = 40_000;
export const DEFAULT_LIMITS = {maxFiles: 40, maxFileBytes: 200_000};
export const MAX_TOTAL_BYTES = 400_000;
/** The codes the script may fail with. The workflow shows one as the name of a step, which is how the app reads it. */
export const SCRIPT_ERRORS = ['INVALID_PAYLOAD', 'AI_KEY_MISSING', 'AI_REQUEST_FAILED', 'AI_REFUSED', 'INVALID_OUTPUT', 'PR_NOT_PERMITTED', 'PR_CREATE_FAILED'];
export const ERROR_STEP = 'ai-error ';
export const GENERATE_STEP = 'Generate files';
export const PUBLISH_STEP = 'Open draft pull request';

export const byteLength = text => new TextEncoder().encode(text).length;
export const runName = requestId => `ai-creator ${requestId}`;
export const slugOf = text =>
  String(text).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'program';
export const branchOf = (slug, requestId) => `ai/${slug}-${requestId.slice(0, 8)}`;

/** Whether a branch name is one git accepts and that cannot reach outside refs/heads. */
export const isSafeBranch = name =>
  /^[A-Za-z0-9][A-Za-z0-9._/-]{0,98}$/.test(name) && !name.includes('..') && !name.includes('//') && !name.endsWith('/') && !name.endsWith('.lock') && !name.endsWith('.');

/** Whether a path stays inside the program's own folder: relative, no `..`, no drive or backslash, no git or CI files. */
export const isSafePath = path => {
  if (typeof path !== 'string' || !path || path.length > 200 || path.startsWith('/') || path.includes('\\') || /^[A-Za-z]:/.test(path)) {
    return false;
  }
  // Windows drops a trailing dot or space, has short names for `.git`, and reserves device names.
  return path.split('/').every(part => part !== '' && !/[. ]$/.test(part) && !/^(\.git|\.github|git~\d+)$/i.test(part) && !/^(con|prn|aux|nul|com\d|lpt\d)(\.|$)/i.test(part))
    && /^[\w.@+-][\w.@+ /-]*$/.test(path);
};

// Shapes of things that must never be committed: keys, tokens, private keys, and passwords written into code.
const SECRETS = [
  /AKIA[0-9A-Z]{16}/,
  /gh[pousr]_[A-Za-z0-9]{30,}/,
  /github_pat_[A-Za-z0-9_]{30,}/,
  /sk-(ant|proj)-[A-Za-z0-9_-]{20,}/,
  /sk-[A-Za-z0-9]{32,}/,
  /xox[abprs]-[A-Za-z0-9-]{10,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b(?:password|passwd|secret|api[_-]?key|token)\b\s*[:=]\s*['"][^'"\s]{8,}['"]/i,
];
export const hasSecret = text => SECRETS.some(pattern => pattern.test(text));

/** Whether every file may be committed. With folders asked for, each file lives in one; only the README sits at the root. */
export const isValidProgram = (files, folders = [], limits = DEFAULT_LIMITS) => {
  if (!Array.isArray(files) || !files.length || files.length > limits.maxFiles) {
    return false;
  }
  const seen = new Set();
  let total = 0;
  return files.every(file => {
    const {path, content} = file ?? {};
    if (!isSafePath(path) || typeof content !== 'string' || content.includes('\0') || seen.has(path.toLowerCase())) {
      return false;
    }
    if (folders.length && path !== 'README.md' && !folders.some(folder => path.startsWith(`${folder}/`))) {
      return false;
    }
    seen.add(path.toLowerCase());
    const size = byteLength(content);
    total += size;
    return size <= limits.maxFileBytes && total <= MAX_TOTAL_BYTES && !hasSecret(content);
  });
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isText = (value, max) => typeof value === 'string' && value.length <= max;

/** Whether a decoded payload has the agreed shape. */
export const isValidPayload = payload => {
  const {requestId, kind, context, answers, branchSlug} = payload ?? {};
  const {type, technologies, prName, goal} = answers ?? {};
  const parts = type === 'fullstack' ? ['frontend', 'backend'] : [type];
  return typeof requestId === 'string' && UUID.test(requestId)
    && (kind === 'framework' || kind === 'slice')
    && context !== null && typeof context === 'object' && context.kind === kind && isText(context.name, 200) && Array.isArray(context.nodes)
    && ['frontend', 'backend', 'fullstack'].includes(type)
    && parts.every(part => isText(technologies?.[part], 60) && technologies[part])
    && isText(prName, 100) && prName.trim().length >= 3 && !/[\u0000-\u001f\u007f<>`\\]/.test(prName)
    && (goal === undefined || isText(goal, 100))
    && typeof branchSlug === 'string' && /^[a-z0-9]([a-z0-9-]{0,38}[a-z0-9])?$/.test(branchSlug);
};
