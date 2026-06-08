import { PawPrint } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="logo">
              <span className="logo-icon"><PawPrint size={20} /></span>
              毛毛宠物洗护
            </a>
            <p>用心呵护每一只毛孩子，让它们干净、健康、快乐。8年专注宠物洗护，服务超过5000个宠物家庭。</p>
          </div>
          <div>
            <h4>服务</h4>
            <ul className="footer-links">
              <li><a href="#services">标准洗护</a></li>
              <li><a href="#services">精致美容</a></li>
              <li><a href="#services">深层护理</a></li>
              <li><a href="#services">药浴护理</a></li>
            </ul>
          </div>
          <div>
            <h4>关于</h4>
            <ul className="footer-links">
              <li><a href="#about">品牌故事</a></li>
              <li><a href="#gallery">作品展示</a></li>
              <li><a href="#testimonials">客户评价</a></li>
              <li><a href="#pricing">价格方案</a></li>
            </ul>
          </div>
          <div>
            <h4>联系</h4>
            <ul className="footer-links">
              <li><a href="tel:13888888888">138-8888-8888</a></li>
              <li><a href="#contact">在线预约</a></li>
              <li><a href="#">微信客服</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 毛毛宠物洗护 版权所有</span>
          <div className="footer-social">
            <a href="#" aria-label="微信" title="微信">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 5h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"/><polyline points="11 15 15 12 11 9"/><path d="M9 7H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4"/></svg>
            </a>
            <a href="#" aria-label="微博" title="微博">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="21.17" y1="8" x2="12" y2="8"/><line x1="3.95" y1="6.06" x2="8.54" y2="14"/><line x1="10.88" y1="21.94" x2="15.46" y2="14"/></svg>
            </a>
            <a href="#" aria-label="小红书" title="小红书">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M12 6v12"/><path d="M6 12h12"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
