import { Check } from "lucide-react";

const features = [
  "进口天然洗护产品",
  "持证专业美容师",
  "一客一消毒卫生保障",
  "免费接送服务",
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?w=640&q=80"
            alt="宠物洗护店内环境"
            loading="lazy"
          />
        </div>
        <div>
          <span className="section-label">关于我们</span>
          <h2 className="section-title">每一份托付都用心对待</h2>
          <p className="section-desc" style={{ maxWidth: "100%" }}>
            毛毛宠物洗护成立于2018年，是本地最受信赖的宠物洗护品牌之一。我们坚持使用国际认证的天然洗护产品，
            所有美容师均持有国家宠物美容师资格证，每年定期赴海外进修最新技术。
          </p>
          <div className="about-features">
            {features.map((f, i) => (
              <div className="about-feature" key={i}>
                <Check size={18} />
                {f}
              </div>
            ))}
          </div>
          <a href="#contact" className="btn btn-primary" style={{ marginTop: 28 }}>
            了解详情
          </a>
        </div>
      </div>
    </section>
  );
}
