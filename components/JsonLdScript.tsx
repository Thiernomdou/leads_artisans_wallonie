/**
 * Injecte un objet JSON-LD arbitraire dans un <script type="application/ld+json">
 */
interface Props {
  data: Record<string, unknown>
}

export default function JsonLdScript({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
