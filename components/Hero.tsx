"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const floatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = floatRef.current;
    if (el) {
      el.style.opacity = "0";
      el.style.animation = "fadeInUp 0.6s ease 0.3s forwards";
    }
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <ShieldCheck size={14} />
            全手工精细洗护
          </div>
          <h1>让每一只毛孩子<br /><span>都闪闪发光</span></h1>
          <p>专业宠物洗护美容服务，使用进口天然洗护产品，温柔对待每一寸毛发。预约即享首次体验价。</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              立即预约
              <ArrowRight size={16} />
            </a>
            <a href="#services" className="btn btn-outline">查看服务</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat"><h3>5000+</h3><p>服务毛孩</p></div>
            <div className="hero-stat"><h3>98%</h3><p>好评率</p></div>
            <div className="hero-stat"><h3>8年</h3><p>专业经验</p></div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-main">
            <img
              src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=640&q=80"
              alt="可爱的宠物狗洗护后"
              loading="lazy"
            />
          </div>
          <div className="hero-image-float" ref={floatRef}>
            <div className="avatar">
              <img
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=80&q=80"
                alt="宠物"
                loading="lazy"
              />
            </div>
            <div>
              <h4>小白 · 金毛</h4>
              <p>&ldquo;洗完香喷喷的！&rdquo;</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
