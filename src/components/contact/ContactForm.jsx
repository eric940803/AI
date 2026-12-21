import React, { useState } from 'react';
import { Terminal, Send, Check, AlertCircle, ChevronDown } from 'lucide-react';
import SuccessModal from './SuccessModal';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'digital_art',
    scale: 'tier_2',
    message: '',
    nda: true,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [packetHash, setPacketHash] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = '請輸入您的姓名或單位名稱';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = '請輸入正確的電子郵件格式';
    }
    if (formData.message.trim().length < 10) {
      errs.message = '訊息內容請至少輸入 10 個字元';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const randHex = Math.random().toString(16).substring(2, 6).toUpperCase();
      setPacketHash(`#MSG-${randHex}-2026`);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: 'digital_art',
      scale: 'tier_2',
      message: '',
      nda: true,
    });
    setErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-8 rounded-xl shadow-2xl relative border border-outline-variant/30 font-mono">
      {/* Top Bar Telemetry */}
      <div className="flex items-center justify-between pb-4 mb-6 bg-surface-container-lowest/60 px-4 py-2.5 rounded border border-surface-container-high">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary-container" />
          <span className="text-xs text-primary font-bold tracking-wider">
            線上聯絡表單
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-primary-container rounded-full animate-ping" />
          <span className="text-[10px] text-on-surface-variant">即時收件中</span>
        </div>
      </div>

      {/* The Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-primary flex items-center gap-1.5 font-bold" htmlFor="contact-name">
              <span>姓名 / 單位名稱 *</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="例如：王小明 / 設計工作室"
              className={`w-full bg-surface-container-lowest text-on-surface font-body text-sm px-4 py-2.5 rounded outline-none placeholder:text-outline-variant focus:bg-surface-container-high transition-all border ${
                errors.name ? 'border-error ring-1 ring-error' : 'border-outline-variant/30 focus:border-primary-container'
              }`}
            />
            {errors.name && (
              <span className="text-xs text-error flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.name}</span>
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-primary flex items-center gap-1.5 font-bold" htmlFor="contact-email">
              <span>電子郵件 *</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className={`w-full bg-surface-container-lowest text-on-surface font-body text-sm px-4 py-2.5 rounded outline-none placeholder:text-outline-variant focus:bg-surface-container-high transition-all border ${
                errors.email ? 'border-error ring-1 ring-error' : 'border-outline-variant/30 focus:border-primary-container'
              }`}
            />
            {errors.email && (
              <span className="text-xs text-error flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3 h-3" />
                <span>{errors.email}</span>
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Subject Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-primary flex items-center gap-1.5 font-bold" htmlFor="contact-subject">
              <span>聯絡主旨 *</span>
            </label>
            <div className="relative">
              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest text-on-surface font-body text-sm px-4 py-2.5 rounded outline-none focus:bg-surface-container-high transition-all appearance-none cursor-pointer border border-outline-variant/30 focus:border-primary-container"
              >
                <option value="digital_art">數位向量插畫委託</option>
                <option value="graphic_design">平面海報 / 標誌識別設計</option>
                <option value="painting">手繪彩繪與展覽合作</option>
                <option value="sketch">素描教學與造型交流</option>
                <option value="license">作品授權洽詢</option>
                <option value="other">其他合作事項</option>
              </select>
              <ChevronDown className="w-4 h-4 text-outline absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Budget Bracket */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs text-primary flex items-center gap-1.5 font-bold" htmlFor="contact-scale">
              <span>預計預算範圍（新台幣）</span>
            </label>
            <div className="relative">
              <select
                id="contact-scale"
                name="scale"
                value={formData.scale}
                onChange={handleChange}
                className="w-full bg-surface-container-lowest text-on-surface font-body text-sm px-4 py-2.5 rounded outline-none focus:bg-surface-container-high transition-all appearance-none cursor-pointer border border-outline-variant/30 focus:border-primary-container"
              >
                <option value="tier_1">NT$ 5,000 以下（單張插畫／小品）</option>
                <option value="tier_2">NT$ 5,000 – 15,000（海報／標誌設計）</option>
                <option value="tier_3">NT$ 15,000 – 40,000（系列視覺規劃）</option>
                <option value="tier_4">NT$ 40,000 以上（專案合作）</option>
                <option value="tbd">尚待討論評估</option>
              </select>
              <ChevronDown className="w-4 h-4 text-outline absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Message Textarea */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs text-primary flex items-center gap-1.5 font-bold" htmlFor="contact-message">
              <span>訊息內容與需求說明 *</span>
            </label>
            <span className={`text-[10px] ${formData.message.length > 1000 ? 'text-secondary font-bold' : 'text-outline'}`}>
              {formData.message.length} / 1200 字
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={1200}
            value={formData.message}
            onChange={handleChange}
            placeholder="請描述您的合作內容、預計交期、風格參考或需要的作品尺寸..."
            className={`w-full bg-surface-container-lowest text-on-surface font-body text-sm px-4 py-3 rounded outline-none placeholder:text-outline-variant focus:bg-surface-container-high transition-all resize-y border ${
              errors.message ? 'border-error ring-1 ring-error' : 'border-outline-variant/30 focus:border-primary-container'
            }`}
          />
          {errors.message && (
            <span className="text-xs text-error flex items-center gap-1 mt-0.5">
              <AlertCircle className="w-3 h-3" />
              <span>{errors.message}</span>
            </span>
          )}
        </div>

        {/* NDA Agreement Checkbox */}
        <div className="flex items-center gap-2.5 pt-1">
          <label className="relative flex items-center cursor-pointer select-none">
            <input
              type="checkbox"
              id="nda-agreement"
              name="nda"
              checked={formData.nda}
              onChange={handleChange}
              className="peer sr-only"
            />
            <div className="w-4 h-4 bg-surface-container-lowest peer-checked:bg-primary-container rounded-xs flex items-center justify-center transition-colors border border-outline-variant/40">
              {formData.nda && <Check className="w-3 h-3 text-on-primary font-bold" />}
            </div>
          </label>
          <label htmlFor="nda-agreement" className="font-body text-xs text-on-surface-variant cursor-pointer select-none">
            所有提案內容皆會妥善保密，僅用於合作評估與聯繫回覆。
          </label>
        </div>

        {/* Action Button & Status */}
        <div className="mt-3 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-surface-container-high">
          <div className="flex items-center gap-2 text-xs text-outline">
            <span className="w-2 h-2 rounded-full bg-secondary" />
            <span>狀態：{isSubmitting ? '傳送中...' : '待機就緒'}</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="hud-bracket w-full sm:w-auto px-8 py-3 bg-primary-container hover:bg-primary-fixed text-on-primary text-xs font-bold rounded shadow-[0_0_16px_rgba(0,245,255,0.4)] hover:shadow-[0_0_24px_rgba(0,245,255,0.7)] flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? '傳送中...' : '送出訊息'}</span>
          </button>
        </div>
      </form>

      <SuccessModal
        isOpen={isSuccess}
        packetHash={packetHash}
        onReset={handleReset}
      />
    </div>
  );
}
