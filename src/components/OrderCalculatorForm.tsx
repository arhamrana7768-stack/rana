import { Check, Copy, FileText, MessageCircle, Upload, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SERVICES, STUDIO_INFO, type StudioService } from '../data/services';
import type { Language } from './Header';

interface OrderCalculatorFormProps {
  lang: Language;
  selectedService: StudioService;
  onServiceChange: (service: StudioService) => void;
}

interface PreparedOrder {
  message: string;
  whatsappPrimaryUrl: string;
  whatsappSecondaryUrl: string;
  customerName: string;
  customerPhone: string;
  serviceTitle: string;
  qty: number;
  fileName: string | null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function OrderCalculatorForm({
  lang,
  selectedService,
  onServiceChange,
}: OrderCalculatorFormProps) {
  const isUrdu = lang === 'ur';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [qty, setQty] = useState<number>(1);
  const [details, setDetails] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedOrder, setPreparedOrder] = useState<PreparedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  const safeQty = Math.max(1, Number.isFinite(qty) ? qty : 1);

  function handleSelectChange(serviceId: string) {
    const found = SERVICES.find((s) => s.id === serviceId);
    if (found) {
      onServiceChange(found);
      setPreparedOrder(null);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanPhone = phone.replace(/[\s-]/g, '').trim();

    if (trimmedName.length < 2) {
      setErrorMsg(isUrdu ? 'براہ کرم اپنا مکمل نام درج کریں۔' : 'Please enter your full name.');
      return;
    }

    if (!/^(03\d{9}|\+?923\d{9})$/.test(cleanPhone)) {
      setErrorMsg(
        isUrdu
          ? 'براہ کرم درست پاکستانی موبائل نمبر درج کریں (مثلاً 03001234567)۔'
          : 'Please enter a valid Pakistani mobile number (e.g. 03001234567).'
      );
      return;
    }

    if (qty < 1) {
      setErrorMsg(isUrdu ? 'تعداد کم از کم 1 ہونی چاہیے۔' : 'Quantity must be at least 1.');
      return;
    }

    setErrorMsg(null);
    const serviceName = isUrdu
      ? selectedService.titleUr
      : `${selectedService.titleUr} (${selectedService.titleEn})`;
    const fileLine = selectedFile
      ? `\n\nفائل منتخب کی ہے (${selectedFile.name})، واٹس ایپ پر الگ سے بھیجوں گا۔`
      : '';

    const message = `السلام علیکم، مجھے آرڈر دینا ہے۔

نام: ${trimmedName}
موبائل: ${cleanPhone}
سروس: ${serviceName}
تعداد: ${safeQty}
تفصیلات: ${details.trim() || 'کوئی اضافی تفصیل نہیں'}${fileLine}`;

    const encoded = encodeURIComponent(message);
    setPreparedOrder({
      message,
      whatsappPrimaryUrl: `https://wa.me/${STUDIO_INFO.primaryWhatsApp}?text=${encoded}`,
      whatsappSecondaryUrl: `https://wa.me/${STUDIO_INFO.secondaryWhatsApp}?text=${encoded}`,
      customerName: trimmedName,
      customerPhone: cleanPhone,
      serviceTitle: isUrdu ? selectedService.titleUr : selectedService.titleEn,
      qty: safeQty,
      fileName: selectedFile ? selectedFile.name : null,
    });
    setCopied(false);
  }

  async function handleCopySummary() {
    if (!preparedOrder) return;
    try {
      await navigator.clipboard.writeText(preparedOrder.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="order" className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Summary & Instructions Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm text-[#4B627D] font-latin">
                {isUrdu ? 'آن لائن آرڈر پورٹل' : 'Online Order Desk'}
              </p>
              <h2
                className={`mt-1 font-bold text-[#092C55] text-balance ${
                  isUrdu
                    ? 'font-urdu text-2xl sm:text-3xl leading-[1.9]'
                    : 'font-latin text-2xl sm:text-3xl tracking-tight'
                }`}
              >
                {isUrdu ? 'آن لائن آرڈر فارم' : 'Online Order Form'}
              </h2>
              <p
                className={`mt-3 text-sm text-[#4B627D] ${
                  isUrdu ? 'font-urdu leading-[2.05]' : 'font-latin leading-relaxed'
                }`}
              >
                {isUrdu
                  ? 'نیچے دیے گئے فارم میں اپنا نام، موبائل نمبر، مطلوبہ سروس اور تعداد درج کریں اور براہِ راست واٹس ایپ پر آرڈر بھیجیں۔'
                  : 'Enter your name, mobile number, desired service, and quantity to send a structured order directly to our Harnoli WhatsApp desk.'}
              </p>
            </div>

            {/* Selected Service Summary Card */}
            <div className="bg-[#092C55] text-white rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 text-xs text-white/75 border-b border-white/15 pb-3">
                <span className={isUrdu ? 'font-urdu text-sm' : 'font-latin'}>
                  {isUrdu ? 'منتخب سروس' : 'Selected Service'}
                </span>
                <span className="font-latin tabular-nums">#{selectedService.index}</span>
              </div>

              <p
                className={`mt-3 text-lg font-semibold text-white ${
                  isUrdu ? 'font-urdu leading-[1.9]' : 'font-latin'
                }`}
              >
                {isUrdu ? selectedService.titleUr : selectedService.titleEn}
              </p>

              <p
                className={`mt-2 text-xs sm:text-sm text-white/80 ${
                  isUrdu ? 'font-urdu leading-[2]' : 'font-latin leading-relaxed'
                }`}
              >
                {isUrdu ? selectedService.descUr : selectedService.descEn}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-4 pt-4 border-t border-white/15 text-sm">
                <div>
                  <span className={`block text-xs text-white/70 ${isUrdu ? 'font-urdu' : 'font-latin'}`}>
                    {isUrdu ? 'تعداد' : 'Quantity'}
                  </span>
                  <span className="mt-1 block font-latin font-semibold tabular-nums text-base">
                    {qty > 0 ? qty : 1}
                  </span>
                </div>
                <div>
                  <span className={`block text-xs text-white/70 ${isUrdu ? 'font-urdu' : 'font-latin'}`}>
                    {isUrdu ? 'فائل' : 'Attachment'}
                  </span>
                  <span
                    className={`mt-1 block text-sm font-medium truncate ${
                      isUrdu && !selectedFile ? 'font-urdu' : 'font-latin'
                    }`}
                  >
                    {selectedFile ? selectedFile.name : isUrdu ? 'کوئی فائل نہیں' : 'None'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Order Steps */}
            <div className="bg-white border border-[#DCE4F0] rounded-2xl p-6">
              <h3
                className={`text-sm font-bold text-[#092C55] ${
                  isUrdu ? 'font-urdu text-base leading-[1.9]' : 'font-latin'
                }`}
              >
                {isUrdu ? 'فائل بھیجنے کا طریقہ' : 'How File Printing Works'}
              </h3>
              <ol
                className={`mt-3 space-y-2.5 text-sm text-[#4B627D] ${
                  isUrdu ? 'font-urdu leading-[2]' : 'font-latin leading-relaxed'
                }`}
              >
                <li>
                  <span className="font-latin font-semibold text-[#1256A5] tabular-nums">01. </span>
                  {isUrdu
                    ? 'فارم مکمل کر کے آرڈر تیار کریں بٹن دبائیں۔'
                    : 'Fill in your details and press Prepare WhatsApp Order.'}
                </li>
                <li>
                  <span className="font-latin font-semibold text-[#1256A5] tabular-nums">02. </span>
                  {isUrdu
                    ? 'واٹس ایپ لنک کھول کر تیار شدہ پیغام بھیجیں۔'
                    : 'Click the generated WhatsApp link to send your summary.'}
                </li>
                <li>
                  <span className="font-latin font-semibold text-[#1256A5] tabular-nums">03. </span>
                  {isUrdu
                    ? 'اگر کوئی PDF یا تصویر پرنٹ کرنی ہے تو اسی چیٹ میں اٹیچ کر دیں۔'
                    : 'Attach your PDF or photo directly in that WhatsApp chat.'}
                </li>
              </ol>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white border border-[#DCE4F0] rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="order-name"
                    className={`block text-sm font-semibold text-[#092C55] mb-1.5 ${
                      isUrdu ? 'font-urdu' : 'font-latin'
                    }`}
                  >
                    {isUrdu ? 'آپ کا نام' : 'Your Name'}
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isUrdu ? 'اپنا نام لکھیں' : 'Enter your full name'}
                    className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE4F0] focus:border-[#1256A5] focus:bg-white focus:outline-none rounded-xl text-sm text-[#092C55]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className={`block text-sm font-semibold text-[#092C55] mb-1.5 ${
                      isUrdu ? 'font-urdu' : 'font-latin'
                    }`}
                  >
                    {isUrdu ? 'موبائل نمبر' : 'Mobile Number'}
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03xxxxxxxxx"
                    className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE4F0] focus:border-[#1256A5] focus:bg-white focus:outline-none rounded-xl text-sm text-[#092C55] font-latin tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-7">
                  <label
                    htmlFor="order-service"
                    className={`block text-sm font-semibold text-[#092C55] mb-1.5 ${
                      isUrdu ? 'font-urdu' : 'font-latin'
                    }`}
                  >
                    {isUrdu ? 'سروس منتخب کریں' : 'Select Service'}
                  </label>
                  <select
                    id="order-service"
                    value={selectedService.id}
                    onChange={(e) => handleSelectChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE4F0] focus:border-[#1256A5] focus:bg-white focus:outline-none rounded-xl text-sm text-[#092C55]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.index}. {isUrdu ? service.titleUr : `${service.titleEn} — ${service.titleUr}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-5">
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="order-qty"
                      className={`text-sm font-semibold text-[#092C55] ${
                        isUrdu ? 'font-urdu' : 'font-latin'
                      }`}
                    >
                      {isUrdu ? 'تعداد' : 'Quantity'}
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 10, 50, 100].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setQty(preset)}
                          className={`px-2 py-0.5 text-xs font-latin tabular-nums rounded border transition-colors cursor-pointer ${
                            qty === preset
                              ? 'bg-[#1256A5] text-white border-[#1256A5]'
                              : 'bg-[#F7F9FC] text-[#4B627D] border-[#DCE4F0] hover:text-[#092C55]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    id="order-qty"
                    type="number"
                    dir="ltr"
                    min={1}
                    required
                    value={qty}
                    onChange={(e) => setQty(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE4F0] focus:border-[#1256A5] focus:bg-white focus:outline-none rounded-xl text-sm text-[#092C55] font-latin tabular-nums"
                  />
                </div>
              </div>

              {/* File selection */}
              <div>
                <label
                  htmlFor="order-file"
                  className={`block text-sm font-semibold text-[#092C55] mb-1.5 ${
                    isUrdu ? 'font-urdu' : 'font-latin'
                  }`}
                >
                  {isUrdu ? 'فائل منتخب کریں' : 'Select File'}
                </label>

                {selectedFile ? (
                  <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#EEF4FC] border border-[#1256A5]/30 rounded-xl">
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="w-5 h-5 text-[#1256A5] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#092C55] truncate font-latin">
                          {selectedFile.name}
                        </p>
                        <p className="text-xs text-[#4B627D] font-latin tabular-nums">
                          {formatFileSize(selectedFile.size)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      aria-label={isUrdu ? 'فائل ہٹائیں' : 'Remove file'}
                      className="p-1.5 text-[#4B627D] hover:text-[#092C55] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="order-file"
                    className="flex items-center justify-center gap-2.5 px-4 py-4 bg-[#F7F9FC] hover:bg-[#F1F5FA] border border-dashed border-[#BAC8DA] rounded-xl cursor-pointer transition-colors duration-150"
                  >
                    <Upload className="w-4 h-4 text-[#1256A5] shrink-0" />
                    <span className={`text-sm text-[#4B627D] ${isUrdu ? 'font-urdu' : 'font-latin'}`}>
                      {isUrdu
                        ? 'PDF، تصویر یا دستاویز منتخب کریں'
                        : 'Choose PDF, image, or document file'}
                    </span>
                    <input
                      id="order-file"
                      type="file"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setSelectedFile(file);
                      }}
                    />
                  </label>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-details"
                  className={`block text-sm font-semibold text-[#092C55] mb-1.5 ${
                    isUrdu ? 'font-urdu' : 'font-latin'
                  }`}
                >
                  {isUrdu ? 'مزید تفصیلات' : 'Additional Details'}
                </label>
                <textarea
                  id="order-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={
                    isUrdu
                      ? 'اپنی تفصیلات لکھیں (مثلاً ڈبل سائیڈ پرنٹ، کلر پیج یا سائز)'
                      : 'Enter your details (e.g. double-sided, paper size, color pages)'
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#DCE4F0] focus:border-[#1256A5] focus:bg-white focus:outline-none rounded-xl text-sm text-[#092C55]"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className={`px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-xl text-sm ${
                    isUrdu ? 'font-urdu leading-[1.9]' : 'font-latin'
                  }`}
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                className={`w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-[#1256A5] hover:bg-[#092C55] rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1256A5] ${
                  isUrdu ? 'font-urdu' : 'font-latin'
                }`}
              >
                {isUrdu ? 'WhatsApp پر آرڈر بھیجیں' : 'Send Order via WhatsApp'}
              </button>
            </form>

            {/* Prepared Order Confirmation & Direct WhatsApp Anchors */}
            {preparedOrder && (
              <div className="mt-6 pt-6 border-t border-[#DCE4F0]">
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[#166534]">
                      <Check className="w-4 h-4 shrink-0" />
                      <h4
                        className={`text-sm font-bold ${
                          isUrdu ? 'font-urdu text-base' : 'font-latin'
                        }`}
                      >
                        {isUrdu ? 'آرڈر کا پیغام تیار ہے' : 'Order Message Ready'}
                      </h4>
                    </div>
                    <span className="font-latin text-xs font-semibold text-[#092C55] tabular-nums">
                      Qty: {preparedOrder.qty}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-xs sm:text-sm text-[#166534] ${
                      isUrdu ? 'font-urdu leading-[1.95]' : 'font-latin'
                    }`}
                  >
                    {isUrdu
                      ? `${preparedOrder.customerName} (${preparedOrder.customerPhone}) — ${preparedOrder.serviceTitle}۔ نیچے بٹن پر کلک کر کے واٹس ایپ چیٹ کھولیں۔`
                      : `${preparedOrder.customerName} (${preparedOrder.customerPhone}) — ${preparedOrder.serviceTitle}. Click below to open WhatsApp and send.`}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedOrder.whatsappPrimaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-xl transition-colors duration-150 whitespace-nowrap ${
                        isUrdu ? 'font-urdu' : 'font-latin'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {isUrdu
                          ? `WhatsApp پر بھیجیں (${STUDIO_INFO.primaryPhone})`
                          : `Send to WhatsApp (${STUDIO_INFO.primaryPhone})`}
                      </span>
                    </a>

                    <a
                      href={preparedOrder.whatsappSecondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#092C55] bg-white border border-[#DCE4F0] hover:border-[#1256A5] rounded-xl transition-colors duration-150 whitespace-nowrap font-latin tabular-nums"
                    >
                      {STUDIO_INFO.secondaryPhone}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#092C55] bg-white border border-[#DCE4F0] hover:border-[#1256A5] rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isUrdu ? 'font-urdu' : 'font-latin'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0F766E]" />
                          <span>{isUrdu ? 'کاپی ہو گیا' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#4B627D]" />
                          <span>{isUrdu ? 'تفصیل کاپی کریں' : 'Copy Text'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
