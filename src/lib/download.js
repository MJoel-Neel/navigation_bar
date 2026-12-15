import JSZip from 'jszip'

export async function downloadComponent(component) {
  const zip = new JSZip()
  const folder = zip.folder(component.id)
  const files = component.files || [{ name: `${component.component.name}.jsx`, content: component.source }]
  files.forEach(f => folder.file(f.name, f.content))

  const readme = `# ${component.name}

${component.description}

## Catégorie
${component.category} / ${component.subcategory}

## Tags
${(component.tags || []).join(', ')}

## Technologies
${(component.tech || []).join(', ')}

## Installation

1. Copiez le fichier JSX dans votre projet React.
2. Assurez-vous que React 18+ et Tailwind CSS sont installés.
3. Importez et utilisez le composant :

\`\`\`jsx
import ${component.component.name} from './${component.component.name}.jsx'
\`\`\`
`
  folder.file('README.md', readme)
  folder.file('package-info.json', JSON.stringify({
    name: component.id,
    version: '1.0.0',
    peerDependencies: { react: '>=18' },
    dependencies: { tailwindcss: '>=3' }
  }, null, 2))

  const blob = await zip.generateAsync({ type: 'blob' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${component.id}.zip`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}