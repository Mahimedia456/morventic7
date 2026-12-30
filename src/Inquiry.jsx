import React, { useState, useRef } from "react";
import { businessServices } from "./business";
import { categoryData } from "./i18n";
import { local, email, url } from "./navigation";
import { UploadCloud, Paperclip, X, CheckCircle2 } from "lucide-react";
import { planning } from "./catalog";

export function InquiryForm({
  lang,
  t,
  initialType = "general",
  serviceId = "",
  formTitle = "",
  category = "",
}) {
  const [form, setForm] = useState({
    type: initialType,
    service: serviceId,
    company: "",
    person: "",
    email: "",
    phone: "",
    category,
    logistics: "",
    certificate: serviceId === "erasure",
    quantity: "",
    condition: "",
    message: "",
    consent: false,
    website: "",
  });
  const [files, setFiles] = useState([]);
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const l = local(lang);
  const fileRef = useRef();
  const [receipt, setReceipt] = useState("");
  const [invalidUpload, setInvalidUpload] = useState(false);
  const [drag, setDrag] = useState(false);
  const update = (k, v) => {
    if (state === "sent") setState("idle");
    setForm((s) => ({ ...s, [k]: v }));
  };
  const validateFiles = (list) => {
    const ok = new Set(["jpg", "jpeg", "png", "webp", "pdf", "csv", "xlsx"]);
    const array = [...files, ...list];
    if (state === "sent") setState("idle");
    if (
      array.some((f) => !f.size || f.name.length > 120) ||
      array.length > 4 ||
      array.reduce((n, f) => n + f.size, 0) > 3 * 1024 * 1024 ||
      array.some((f) => !ok.has(f.name.split(".").pop().toLowerCase()))
    ) {
      setInvalidUpload(true);
      setError(
        t.uploadHint +
          " " +
          l(
            "Max. 4 Dateien, 120 Zeichen je Dateiname.",
            "Up to 4 files, 120 characters per filename.",
            "最多 4 個檔案，各檔名上限 120 個字元。",
          ),
      );
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    setError("");
    setInvalidUpload(false);
    setFiles(array);
    if (fileRef.current) fileRef.current.value = "";
  };
  const fallbackText = () => {
    const cat =
      categoryData.find((c) => c.id === form.category)?.name[lang] ||
      form.category;
    const serviceLabel =
      businessServices.find((item) => item.id === form.service)?.title[lang] ||
      form.service;
    return [
      `Morventic Remarketing | ${form.type}`,
      `Service: ${serviceLabel}`,
      form.logistics,
      form.certificate ? "Löschzertifikat / Erasure certificate requested" : "",
      `${t.company}: ${form.company}`,
      `${t.person}: ${form.person}`,
      `${t.email}: ${form.email}`,
      `${t.phone}: ${form.phone}`,
      `${t.category}: ${cat}`,
      `${t.quantity}: ${form.quantity}`,
      `${t.condition}: ${form.condition}`,
      `${t.message}: ${form.message}`,
      `${t.upload}: ${files.map((f) => f.name).join(", ")} (please attach manually)`,
    ].join("\n");
  };
  const emailDraft = () => {
    const url = `mailto:${email}?subject=${encodeURIComponent("Morventic Remarketing - " + form.company)}&body=${encodeURIComponent(fallbackText())}`;
    window.location.href = url;
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    if (state === "sending" || invalidUpload) return;
    setError("");
    if (
      !form.company.trim() ||
      !form.person.trim() ||
      !/^\S+@\S+\.\S+$/.test(form.email) ||
      !form.message.trim() ||
      !form.consent
    ) {
      setError(t.invalid);
      return;
    }
    if (form.website) {
      return;
    }
    setState("sending");
    try {
      const attachments = await Promise.all(
        files.map(async (f) => ({
          filename: f.name,
          content: await new Promise((resolve, reject) => {
            let reader = new FileReader();
            reader.onload = () => resolve(String(reader.result).split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(f);
          }),
        })),
      );
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, language: lang, attachments }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.id) {
        setReceipt(data.id);
        setState("sent");
        setFiles([]);
        setForm({
          type: initialType,
          service: serviceId,
          company: "",
          person: "",
          email: "",
          phone: "",
          category,
          logistics: "",
          certificate: serviceId === "erasure",
          quantity: "",
          condition: "",
          message: "",
          consent: false,
          website: "",
        });
        if (fileRef.current) fileRef.current.value = "";
      } else {
        setState("fallback");
        setError(
          res.status === 503
            ? t.notReady
            : res.status === 413
              ? t.uploadHint
              : res.status === 400
                ? l(
                    "Bitte Angaben und Dateiformate prüfen.",
                    "Check your details and attachment formats.",
                    "請檢查資料及附件格式。",
                  )
                : res.status === 429
                  ? l(
                      "Bitte eine Minute warten.",
                      "Please wait a minute before trying again.",
                      "請等待一分鐘後再試。",
                    )
                  : t.serverError,
        );
      }
    } catch (ex) {
      setState("fallback");
      setError(t.serverError);
    }
  };
  return (
    <form className="inquiry-form reveal" onSubmit={onSubmit}>
      <div className="form-top">
        <span>
          <span className="mr-inline-brand"><img src="/brand/mr-symbol.svg" alt="" /> {serviceId ? (businessServices.find((item) => item.id === serviceId)?.title[lang] || "B2B") : "B2B"}</span>
        </span>
        <span>↗</span>
      </div>
      <h2>{formTitle || t.formTitle}</h2>
      <p>{t.formSub}</p>
      <div className="secure-note">
        <CheckCircle2 size={18} />
        {l(
          "Anfrage mit Bestandsliste direkt senden. Sie erhalten eine Vorgangsnummer.",
          "Send your inventory directly. Keep the reference number shown after submission.",
          "直接送出庫存清單，提交後請保留案件編號。",
        )}
      </div>
      <fieldset disabled={state === "sending"} className="form-fields">
        <div className="form-grid">
          <label className="field-full">
            {t.type}
            <select
              value={form.type}
              onChange={(e) => update("type", e.target.value)}
            >
              <option value="buy">{t.typeOptions[0]}</option>
              <option value="sell">{t.typeOptions[1]}</option>
              <option value="general">{t.typeOptions[2]}</option>
            </select>
          </label>
          <h3 className="field-full form-divider">
            <b>01</b>
            {l("Kontaktdaten", "Contact details", "聯絡資訊")}
          </h3>
          <label>
            {t.company} *
            <input
              required
              autoComplete="organization"
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              placeholder={t.company}
            />
          </label>
          <label>
            {t.person} *
            <input
              required
              autoComplete="name"
              value={form.person}
              onChange={(e) => update("person", e.target.value)}
              placeholder={t.person}
            />
          </label>
          <label>
            {t.email} *
            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="name@company.de"
            />
          </label>
          <label>
            {t.phone}
            <input
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+49 …"
            />
          </label>
          <h3 className="field-full form-divider">
            <b>02</b>
            {l(
              "Hardware und Bedarf",
              "Hardware and requirements",
              "硬體與需求",
            )}
          </h3>
          <label>
            {t.category}
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="">{t.select}</option>
              {categoryData.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t.quantity}
            <input
              type="number"
              min="1"
              max="100000000"
              value={form.quantity}
              onChange={(e) => update("quantity", e.target.value)}
              placeholder={t.amount}
            />
          </label>
          <label className="field-full">
            {t.condition}
            <select
              value={form.condition}
              onChange={(e) => update("condition", e.target.value)}
            >
              {t.conditionOptions.map((c, i) => (
                <option key={c} value={i === 0 ? "" : c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          {serviceId && (
            <label className="field-full">
              {l(...planning[serviceId])}
              <input
                maxLength={400}
                value={form.logistics}
                onChange={(e) => update("logistics", e.target.value)}
              />
            </label>
          )}
          <label className="field-full">
            {t.message} *
            <textarea
              required
              rows="5"
              maxLength={3000}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              placeholder={t.messagePlaceholder}
            />
          </label>
          <h3 className="field-full form-divider">
            <b>03</b>
            {l(
              "Unterlagen und Versand",
              "Attachments and submission",
              "附件與提交",
            )}
          </h3>
          <label
            className={"field-full upload-zone" + (drag ? " drag" : "")}
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDrag(false);
              validateFiles(e.dataTransfer.files);
            }}
          >
            <span className="upload-title">
              <UploadCloud size={26} /> {t.upload}
            </span>
            <small>
              {t.uploadHint}{" "}
              {l("Max. 4 Dateien", "Up to 4 files", "最多 4 個檔案")}
            </small>
            <input
              ref={fileRef}
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.webp,.pdf,.csv,.xlsx"
              onChange={(e) => validateFiles(e.target.files)}
            />
            <span className="browse">
              {l(
                "Dateien auswählen oder hier ablegen",
                "Choose files or drop them here",
                "選擇檔案或拖曳至此",
              )}
            </span>
          </label>
          {files.map((file, i) => (
            <div className="attachment field-full" key={i}>
              <Paperclip size={15} />
              <span>
                {file.name} · {Math.ceil(file.size / 1024)} KB
              </span>
              <button
                type="button"
                aria-label={l("Entfernen", "Remove", "移除") + " " + file.name}
                onClick={() => {
                  setFiles(files.filter((_, n) => n !== i));
                  setError("");
                  setInvalidUpload(false);
                }}
              >
                <X size={17} />
              </button>
            </div>
          ))}
          {invalidUpload && (
            <button
              className="field-full clear-upload"
              type="button"
              onClick={() => {
                setError("");
                setInvalidUpload(false);
              }}
            >
              {l(
                "Ohne abgelehnte Datei fortfahren",
                "Continue without rejected files",
                "略過未接受的檔案",
              )}
            </button>
          )}
          <label className="field-full consent">
            <input
              type="checkbox"
              checked={form.certificate}
              onChange={(e) => update("certificate", e.target.checked)}
            />
            <span>
              {l(
                "Datenlöschung mit Löschzertifikat anfragen",
                "Request data erasure with a deletion certificate",
                "申請資料刪除及刪除證明",
              )}
            </span>
          </label>
          <label className="field-full consent">
            <input
              type="checkbox"
              required
              checked={form.consent}
              onChange={(e) => update("consent", e.target.checked)}
            />
            <span>
              {t.consent}{" "}
              <a href={url(lang, "privacy")} target="_blank" rel="noopener">
                {t.pageTitles.privacy} ↗
              </a>
            </span>
          </label>
          <input
            className="honey"
            aria-hidden="true"
            tabIndex="-1"
            autoComplete="off"
            name="website"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>
      </fieldset>
      {error && (
        <div className="form-alert" role="alert">
          {error}
        </div>
      )}
      {state === "sent" && (
        <div className="form-success" role="status">
          <CheckCircle2 size={20} /> {t.ok} · MR-{receipt}
        </div>
      )}
      <div className="form-actions">
        <button
          disabled={state === "sending" || invalidUpload}
          className="btn btn-green"
          type="submit"
        >
          {state === "sending" ? t.submitting : t.submit}
          <span>↗</span>
        </button>
        {state === "fallback" && (
          <small>
            {l(
              "Dateien bitte manuell anhängen.",
              "Attach files manually to the email draft.",
              "請手動附加檔案。",
            )}
          </small>
        )}
        {state === "fallback" && (
          <button
            className="btn btn-outline"
            type="button"
            onClick={emailDraft}
          >
            {t.fallback} ↗
          </button>
        )}
      </div>
      <div className="form-foot">
        MORVENTIC REMARKETING <span>{email}</span>
      </div>
    </form>
  );
}
