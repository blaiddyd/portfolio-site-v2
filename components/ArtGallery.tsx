"use client";

import { useState } from "react";

type ArtPiece = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  palette: string[];
  image: string;
  icon: string;
  gradient: string;
  ar: string;
};

const TAGS = ["ALL", "FANTASY", "OCS", "COUPLE", "CHARACTER", "ENVIRONMENT", "STUDY", "ANATOMY", "CREATURE"];

const artPieces: ArtPiece[] = [
  {
    id: 1,
    title: "Vine Embrace",
    description: "Elven pair entwined in climbing vines and soft morning light",
    tags: ["FANTASY", "OCS"],
    palette: ["#c8a0e0", "#f5b0c0", "#6db86d", "#87ceeb"],
    image: "/art/artwork-1.jpeg",
    icon: "✦",
    gradient: "linear-gradient(145deg, #c5d8d0 0%, #e8c2d8 50%, #cfc4e8 100%)",
    ar: "3/4",
  },
  {
    id: 2,
    title: "Potion Shop",
    description: "Cozy apothecary interior filled with softly glowing bottles",
    tags: ["FANTASY", "ENVIRONMENT"],
    palette: ["#d4a860", "#8b6914", "#c87840", "#f0d090"],
    image: "/art/artwork-3.jpeg",
    icon: "🌙",
    gradient: "linear-gradient(145deg, #c89050 0%, #9c6430 45%, #c8a870 100%)",
    ar: "2/3",
  },
  {
    id: 3,
    title: "Sleepy Dragon",
    description: "A tiny dragon curled up on a warm pile of old books",
    tags: ["FANTASY", "CREATURE"],
    palette: ["#90c8b0", "#60a890", "#c8e8d0", "#f0b8a0"],
    image: "/art/artwork-4.jpeg",
    icon: "🎨",
    gradient: "linear-gradient(145deg, #90c8c0 0%, #b8e8d8 50%, #f0c8b8 100%)",
    ar: "1/1",
  },
  {
    id: 4,
    title: "Warm Hearts",
    description: "Character pair portrait with stylized blush and playful hearts",
    tags: ["COUPLE", "CHARACTER"],
    palette: ["#c8b0e8", "#e8a0b8", "#d4a860", "#f0d0a0"],
    image: "/art/artwork-2.jpeg",
    icon: "💛",
    gradient: "linear-gradient(145deg, #e8b8d0 0%, #d0b0e8 50%, #f0d0b8 100%)",
    ar: "3/4",
  },
  {
    id: 5,
    title: "Study Session",
    description: "Character surrounded by anatomy references and open sketchbooks",
    tags: ["CHARACTER", "STUDY", "ANATOMY"],
    palette: ["#b0c8e8", "#e8d0b0", "#c8b8d8", "#a0d0c0"],
    image: "/art/artwork-5.jpeg",
    icon: "✨",
    gradient: "linear-gradient(145deg, #b0c8e8 0%, #d0c0e8 50%, #e8d8b8 100%)",
    ar: "4/5",
  },
  {
    id: 6,
    title: "Forest Spirit",
    description: "Ethereal figure slowly merging with ancient glowing woodland",
    tags: ["FANTASY", "CHARACTER"],
    palette: ["#78b870", "#c8e0b0", "#a0c890", "#e0f0d0"],
    image: "/art/artwork-6.jpeg",
    icon: "🌿",
    gradient: "linear-gradient(145deg, #80b870 0%, #a8d890 50%, #c8e8b0 100%)",
    ar: "3/4",
  },
];

function ArtCard({
  piece,
  index,
  activeTag,
  onClick,
}: {
  piece: ArtPiece;
  index: number;
  activeTag: string;
  onClick: (p: ArtPiece) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="masonry-card"
      key={`${activeTag}-${piece.id}`}
      style={{ animationDelay: `${index * 0.06}s` }}
      onClick={() => onClick(piece)}
    >
      <div
        className="masonry-img-area"
        style={{ aspectRatio: piece.ar, background: piece.gradient }}
      >
        <div className="masonry-aura" />
        {!imgFailed ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={piece.image}
            alt={piece.title}
            className="masonry-img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="masonry-placeholder-icon">{piece.icon}</span>
        )}
        <div className="masonry-title-overlay">{piece.title.toUpperCase()}</div>
      </div>

      <div className="masonry-card-body">
        <div className="masonry-card-title">{piece.title}</div>
        <div className="masonry-card-desc">{piece.description}</div>
        <div className="masonry-tags">
          {piece.tags.map((tag) => (
            <span key={tag} className="masonry-tag">{tag}</span>
          ))}
        </div>
        <div className="palette-dots">
          {piece.palette.map((c, i) => (
            <div key={i} className="palette-dot" style={{ background: c }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ArtGallery() {
  const [activeTag, setActiveTag] = useState("ALL");
  const [selected, setSelected] = useState<ArtPiece | null>(null);
  const [lightboxImgFailed, setLightboxImgFailed] = useState(false);

  const filtered =
    activeTag === "ALL"
      ? artPieces
      : artPieces.filter((p) => p.tags.includes(activeTag));

  const handleSelect = (piece: ArtPiece) => {
    setSelected(piece);
    setLightboxImgFailed(false);
  };

  return (
    <>
      <section className="section" id="art" style={{ background: "var(--lavender-100)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-header" style={{ marginBottom: 24 }}>
            <span className="section-label">// gallery</span>
            <h2 className="section-title">Digital Art ✨</h2>
            <p className="gallery-hint">
              Click any piece to view details • Replace placeholders with your actual art!
            </p>
          </div>

          <div className="gallery-filters">
            {TAGS.map((tag) => (
              <button
                key={tag}
                className={`filter-pill ${activeTag === tag ? "active" : ""}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="masonry-grid">
            {filtered.map((piece, i) => (
              <ArtCard
                key={`${activeTag}-${piece.id}`}
                piece={piece}
                index={i}
                activeTag={activeTag}
                onClick={handleSelect}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="gallery-empty">
              Nothing here yet — coming soon ✦
            </div>
          )}
        </div>
      </section>

      {selected && (
        <div className="lightbox-overlay" onClick={() => setSelected(null)}>
          <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              className="lightbox-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              ✕
            </button>

            <div
              style={{
                aspectRatio: selected.ar,
                background: selected.gradient,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div className="masonry-aura" />
              {!lightboxImgFailed ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="masonry-img"
                  onError={() => setLightboxImgFailed(true)}
                />
              ) : (
                <span className="masonry-placeholder-icon" style={{ fontSize: "4rem" }}>
                  {selected.icon}
                </span>
              )}
            </div>

            <div className="lightbox-body">
              <div className="lightbox-title">{selected.title}</div>
              <div className="lightbox-desc">{selected.description}</div>
              <div className="masonry-tags" style={{ marginBottom: 16 }}>
                {selected.tags.map((tag) => (
                  <span key={tag} className="masonry-tag">{tag}</span>
                ))}
              </div>
              <div className="palette-dots">
                {selected.palette.map((c, i) => (
                  <div key={i} className="palette-dot" style={{ background: c }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
