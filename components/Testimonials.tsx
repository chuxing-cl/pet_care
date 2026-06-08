const testimonials = [
  {
    quote: "我家嘟嘟每次洗完都香喷喷的，毛毛摸起来特别顺滑。美容师小姐姐特别耐心，看到嘟嘟有点紧张就一直安抚它，真的很感动。",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80",
    name: "林小美",
    detail: "贵宾犬 · 嘟嘟家长",
  },
  {
    quote: "第一次带猫咪去洗澡，本来特别担心它会应激。结果他们用了猫咪专用的低敏产品，还做了信息素安抚，整个过程很顺利。推荐！",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    name: "王浩宇",
    detail: "布偶猫 · 团子家长",
  },
  {
    quote: "忠实客户了，已经在这里办了年卡。每次提前预约就不用排队，还有免费接送，对于上班族来说太方便了。造型水平也很稳定。",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80",
    name: "陈雅文",
    detail: "比熊 · 棉花糖家长",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-label">客户评价</span>
          <h2 className="section-title">毛孩子家长怎么说</h2>
          <p className="section-desc">来自真实顾客的反馈，是我们前进的动力。</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="testimonial-author">
                <div className="avatar">
                  <img src={t.avatar} alt={t.name} loading="lazy" />
                </div>
                <div>
                  <h4>{t.name}</h4>
                  <p>{t.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
