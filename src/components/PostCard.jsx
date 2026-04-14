function PostCard({ image, title, location, username, rating }) {
  return (
    <div style={{
      background: "#E8E4F8",
      borderRadius: 16,
      overflow: "hidden",
      border: "0.5px solid #C4BBEE",
      transition: "transform 0.2s",
      cursor: "pointer"
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px 6px" }}>
        <div style={{
          width: 24, height: 24, borderRadius: "50%",
          background: "#9B8FD4",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 11, color: "#fff", fontWeight: 500
        }}>U</div>
        <span style={{ fontSize: 12, fontWeight: 500, color: "#3D2F8A" }}>{username || "User Name"}</span>
        <div style={{ display: "flex", marginLeft: 2 }}>
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="12" height="12" viewBox="0 0 20 20" fill={i < (rating || 4) ? "#EF9F27" : "#C4BBEE"}>
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <div style={{ marginLeft: "auto" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9B8FD4" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
      </div>

      {/* Image */}
      <div style={{ margin: "0 8px", borderRadius: 12, overflow: "hidden" }}>
        <img src={image} alt={title} style={{ width: "100%", height: 160, objectFit: "cover", display: "block" }} />
      </div>

      {/* Footer */}
      <div style={{
        margin: "6px 8px 8px",
        padding: "8px 10px",
        background: "#C4BBEE",
        borderRadius: 12
      }}>
        <p style={{ margin: 0, fontWeight: 500, fontSize: 12, color: "#2A1F6B" }}>{title}</p>
        <p style={{ margin: "2px 0 0", fontSize: 11, color: "#4A3A9A" }}>{location}</p>
      </div>
    </div>
  );
}

export default PostCard;