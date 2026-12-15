function transformImports(source) {
  return source
    .replace(/^import\s+React\s*,\s*\{([^}]*)\}\s*from\s*['"]react['"];?/gm, 'const {$1} = React;')
    .replace(/^import\s+\{([^}]*)\}\s*from\s*['"]react['"];?/gm, 'const {$1} = React;')
    .replace(/^import\s+React\s+from\s*['"]react['"];?/gm, '')
    .replace(/^export\s+default\s+function\s+(\w+)/gm, 'function $1')
    .replace(/^export\s+default\s+(\w+)\s*;?/gm, '')
}

export function buildPreviewDoc(source, componentName) {
  const cleaned = transformImports(source)
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<script src="https://cdn.tailwindcss.com"></script>
<script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
<style>html,body,#root{margin:0;padding:0}body{font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;background:#fff}</style>
</head>
<body>
<div id="root"></div>
<script type="text/babel" data-presets="react">
${cleaned}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(${componentName}));
</script>
</body>
</html>`
}