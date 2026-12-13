export default function SectionHeading({ index, label, title, accent, id }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">
        <span className="section-index">{index}</span>
        <br />
        {label}
      </p>
      <h2 className="section-title" id={id}>
        {title} {accent && <em>{accent}</em>}
      </h2>
    </div>
  );
}
