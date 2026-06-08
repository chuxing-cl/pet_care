"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, ArrowRight, Check } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.querySelector("#name") as HTMLInputElement).value.trim();
    const phone = (form.querySelector("#phone") as HTMLInputElement).value.trim();

    if (!name || !phone) {
      alert("请填写您的称呼和联系电话");
      return;
    }
    if (!/^1\d{10}$/.test(phone)) {
      alert("请输入正确的手机号码");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      form.reset();
      const dateInput = form.querySelector("#date") as HTMLInputElement;
      if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = tomorrow.toISOString().split("T")[0];
      }
    }, 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-info">
          <span className="section-label">联系我们</span>
          <h2 className="section-title">给毛孩子预约一次spa吧</h2>
          <p className="section-desc">填写预约信息或直接来电，我们会在2小时内确认您的预约。</p>
          <div className="contact-details">
            <div className="contact-detail">
              <Phone size={20} />
              <div>
                <h4>联系电话</h4>
                <p>138-8888-8888</p>
              </div>
            </div>
            <div className="contact-detail">
              <MapPin size={20} />
              <div>
                <h4>门店地址</h4>
                <p>上海市静安区南京西路1688号<br />L3-12 宠物生活馆</p>
              </div>
            </div>
            <div className="contact-detail">
              <Clock size={20} />
              <div>
                <h4>营业时间</h4>
                <p>周一至周日 09:00 - 20:00<br />节假日正常营业</p>
              </div>
            </div>
          </div>
        </div>
        <form className="contact-form" id="bookingForm" onSubmit={handleSubmit}>
          <h3>预约洗护</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">您的称呼</label>
              <input type="text" id="name" placeholder="姓名" required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">联系电话</label>
              <input type="tel" id="phone" placeholder="手机号码" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="petType">宠物类型</label>
              <select id="petType">
                <option value="">请选择</option>
                <option value="dog">狗狗</option>
                <option value="cat">猫咪</option>
                <option value="other">其他</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="service">选择服务</label>
              <select id="service">
                <option value="">请选择</option>
                <option value="standard">标准洗护</option>
                <option value="premium">精致美容</option>
                <option value="deep">深层护理</option>
                <option value="medicated">药浴护理</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="date">期望日期</label>
            <input type="date" id="date" />
          </div>
          <div className="form-group">
            <label htmlFor="message">备注</label>
            <textarea id="message" placeholder="如有特殊需求请备注（如：皮肤敏感、怕生等）"></textarea>
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitted}>
            {submitted ? (
              <><Check size={16} /> 预约已提交</>
            ) : (
              <>提交预约<ArrowRight size={16} /></>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
