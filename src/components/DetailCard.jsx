function DetailCard({ lion }) {
  return (
    <article className={`detail-card${lion.isMine ? " is-mine" : ""}`}>
      <div className="detail-top">
        <h3>{lion.name}</h3>
        <p className="part">{lion.part}</p>
        <p className="club">{lion.club}</p>
      </div>

      <div className="detail-content">
        <section>
          <h4 className="block-title">자기소개</h4>
          <p>{lion.intro}</p>
        </section>

        <section>
          <h4 className="block-title">관심 기술</h4>
          <ul className="skills">
            {lion.skills.map((skill) => (
              <li key={`${lion.id}-${skill}`}>{skill}</li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="block-title">연락처</h4>
          <ul className="contact-list">
            <li>Email: {lion.email}</li>
            <li>Phone: {lion.phone}</li>
            <li>
              Website:{" "}
              <a href={lion.website} target="_blank" rel="noreferrer">
                {lion.website.replace(/^https?:\/\//, "")}
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h4 className="block-title">한 마디</h4>
          <p>{lion.message}</p>
        </section>
      </div>
    </article>
  );
}

export default DetailCard;