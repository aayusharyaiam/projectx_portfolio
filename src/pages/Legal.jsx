import MarkdownIt from 'markdown-it'
import { legalPages } from '../legal/pages'
import privacy from '../legal/privacy-policy.md?raw'
import refunds from '../legal/refund-policy.md?raw'
import terms from '../legal/terms-of-service.md?raw'

const markdown = new MarkdownIt({ html: false })
const paths = new Map(legalPages.map(({ file, path }) => [file, path]))

markdown.renderer.rules.link_open = (tokens, index, options, _env, renderer) => {
  const token = tokens[index]
  const path = paths.get(token.attrGet('href'))
  if (path) token.attrSet('href', path)
  return renderer.renderToken(tokens, index, options)
}

markdown.renderer.rules.table_open = () => '<div class="legal-table" role="region" aria-label="Data collection table" tabindex="0"><table>'
markdown.renderer.rules.table_close = () => '</table></div>'

const documents = {
  'privacy-policy.md': privacy,
  'refund-policy.md': refunds,
  'terms-of-service.md': terms,
}

export default function Legal({ file }) {
  return <article className="wrap section legal-document" dangerouslySetInnerHTML={{ __html: markdown.render(documents[file]) }} />
}
