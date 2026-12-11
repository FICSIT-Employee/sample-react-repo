// Intentional test vulnerability: renders a caller-supplied string as HTML
// so a security scanner can detect an XSS sink. The string is not trusted.
export function HtmlPreview({ markup }: { markup: string }) {
  return (
    <div
      className="html-preview"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}
