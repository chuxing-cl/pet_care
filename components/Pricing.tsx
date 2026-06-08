import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    title: "单次体验",
    desc: "适合偶尔需要洗护的毛孩子",
    price: "¥88",
    unit: "/ 次起",
    features: ["基础洗护全套", "耳部清洁 + 指甲修剪", "首次送护毛素护理"],
    popular: false,
  },
  {
    title: "会员月卡",
    desc: "性价比之选，每月4次洗护",
    price: "¥268",
    unit: "/ 月",
    features: ["每月4次标准洗护", "免费接送服务（3km内）", "送1次精致美容", "优先预约通道"],
    popular: true,
  },
  {
    title: "尊享年卡",
    desc: "长期护理，宠爱升级",
    price: "¥1980",
    unit: "/ 年",
    features: [
      "全年不限次标准洗护",
      "每季度1次深层护理",
      "无限次免费接送",
      "生日当月免单一次",
      "赠送宠物摄影套餐",
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <span className="section-label">价格方案</span>
          <h2 className="section-title">透明定价，无隐形消费</h2>
          <p className="section-desc">根据宠物体重和毛发状况精准定价，首次体验享优惠。</p>
        </div>
        <div className="pricing-grid">
          {plans.map((p, i) => (
            <div className={`pricing-card${p.popular ? " popular" : ""}`} key={i}>
              <h3>{p.title}</h3>
              <p className="description">{p.desc}</p>
              <div className="price">{p.price} <small>{p.unit}</small></div>
              <ul>
                {p.features.map((f, j) => (
                  <li key={j}><Check size={16} />{f}</li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${p.popular ? "btn-primary" : "btn-outline"}`}>
                {p.popular ? "立即开通" : "立即预约"}
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
