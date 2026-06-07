function SummaryCard({ lion }) {
  const badgeText = lion.skills?.[0] ?? lion.part;

  return (
    <article className={`member-card${lion.isMine ? " is-mine" : ""}`}>
      <div className="card-image-wrap">
        <img src={lion.image} alt={`${lion.name} 프로필 이미지`} />
        <span className="badge">{badgeText}</span>
      </div>

      <div className="card-body">
        <h3>{lion.name}</h3>
        <p className="part">{lion.part}</p>
        <p className="summary-text">{lion.summary}</p>
      </div>
    </article>
  );
}

export default SummaryCard;