const images = [
  { src: "https://images.unsplash.com/photo-1517849845534-358212fe3aa7?w=600&q=80", alt: "贵宾犬美容造型", label: "贵宾 · 泰迪造型" },
  { src: "https://images.unsplash.com/photo-1553882809-a4f57e595701?w=300&q=80", alt: "猫咪洗护", label: "布偶猫 · 深层护理" },
  { src: "https://images.unsplash.com/photo-1598138673250-77e5a4e85ff2?w=300&q=80", alt: "宠物剃毛", label: "比熊 · 夏日剃毛" },
  { src: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=300&q=80", alt: "狗狗洗澡", label: "金毛 · 标准洗护" },
  { src: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=300&q=80", alt: "宠物造型", label: "雪纳瑞 · 精致造型" },
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-label">作品展示</span>
          <h2 className="section-title">每一只都是艺术品</h2>
          <p className="section-desc">看看我们的美容师为毛孩子们打造的精美造型。</p>
        </div>
        <div className="gallery-grid">
          {images.map((img, i) => (
            <div className="gallery-item" key={i}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="overlay"><span>{img.label}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
