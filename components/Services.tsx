import { ShowerHead, Sparkles, Leaf, Syringe } from "lucide-react";

const services = [
  {
    icon: ShowerHead,
    title: "标准洗护",
    desc: "包括基础清洗、吹干、梳理毛发、耳部清洁、指甲修剪，适合定期护理。",
    price: "¥88",
  },
  {
    icon: Sparkles,
    title: "精致美容",
    desc: "含标准洗护项目及专业造型修剪、毛发护理、SPA按摩、护毛素深层滋养。",
    price: "¥198",
  },
  {
    icon: Leaf,
    title: "深层护理",
    desc: "针对皮肤敏感、毛发打结严重的宠物，使用天然草本产品进行舒缓护理。",
    price: "¥268",
  },
  {
    icon: Syringe,
    title: "药浴护理",
    desc: "针对皮肤病、真菌感染等问题，使用专业药浴产品配合护理方案。",
    price: "¥158",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">我们的服务</span>
          <h2 className="section-title">专业洗护，用心呵护</h2>
          <p className="section-desc">从基础清洁到深度护理，我们为不同品种的宠物提供量身定制的洗护方案。</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon"><s.icon size={24} /></div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="price-tag">{s.price} <small>起</small></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
