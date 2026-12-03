interface Props {
  subtitle: string
  title: string
}

export default function SectionHeading({ subtitle, title }: Props) {
  return (
    <div className="section-heading">
      <span className="section-heading__sub">{subtitle}</span>
      <h2 className="section-heading__title">{title}</h2>
      <div className="section-heading__line" />
    </div>
  )
}
