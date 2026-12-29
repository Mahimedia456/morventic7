import React from "react";
import { email, secondEmail, url } from "./navigation";
export function Legal({ ctx }) {
  const { lang, l, t, page } = ctx,
    privacy = page === "privacy",
    other = privacy ? "impressum" : "privacy";
  const {
    VITE_OWNER: owner,
    VITE_ADDRESS: address,
    VITE_REGISTER: register,
    VITE_REPRESENTATIVE: rep,
  } = import.meta.env;
  const sections = [
    [
      l(
        "Webhosting und Sicherheit",
        "Site delivery and security",
        "網站託管及安全",
      ),
      l(
        "Vercel verarbeitet IP-Adresse, Zeitpunkt, angeforderte Seite, Browserangaben und Antwortstatus, um die Seiten bereitzustellen und Störungen oder Missbrauch zu erkennen. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren Websitebetrieb nach Art. 6 Abs. 1 lit. f DSGVO. Schriften werden lokal ausgeliefert. Die Website setzt keine eigenen Werbe- oder Analyse-Cookies.",
        "Vercel processes IP address, time, page requested, browser details and response status to serve the site and detect faults or abuse. Our legitimate interest in reliable, secure operation is the basis under Article 6(1)(f) GDPR. We serve fonts locally and set no first-party advertising or analytics cookies.",
        "Vercel 會處理 IP 位址、時間、所要求的頁面、瀏覽器資訊和回應狀態，以提供網頁並偵測故障或濫用。依據為 GDPR 第 6 條第 1 項 f 款的網站安全及穩定運作之正當利益。字型由本站提供，本站未設置自有廣告或分析 Cookie。",
      ),
    ],
    [
      l(
        "Anfragen und Bestandslisten",
        "Enquiries and stock lists",
        "詢價與庫存清單",
      ),
      l(
        "Zur Beantwortung und Angebotserstellung benötigen wir Firma, Kontaktperson, E-Mail und Nachricht. Telefon, Angaben zu Geräten, Abholung und Löschung sowie Dateien sind freiwillig. Ohne Pflichtangaben ist kein Formularversand möglich. Bitte übermitteln Sie keine Passwörter, Gerätedaten von Nutzern oder sonstigen vertraulichen Inhalte.",
        "We need a company, contact name, email and message to process the form and prepare an offer. Phone, equipment details, collection needs, erasure requests and files are optional. The form cannot be sent without the required fields. Omit passwords, user data from devices and other confidential information.",
        "表單須填寫公司、聯絡人、電子郵件及訊息，以便回覆並報價。電話、設備、取件、資料清除需求和附件皆為選填。缺少必填項目時無法送出。請勿提交密碼、裝置使用者資料或機密內容。",
      ),
      l(
        "Ihre Anfrage und Anhänge gelangen über Stackmail (20i) in das für Morventic Remarketing eingerichtete externe Geschäftspostfach. Bitte übermitteln Sie nur erforderliche Geschäftsdaten.",
        "Stackmail (20i) delivers the enquiry and attachments to an external business mailbox designated for Morventic Remarketing. Include only necessary business data.",
        "Stackmail (20i) 會將詢價和附件傳送至 Morventic Remarketing 指定的外部業務信箱。請僅提供必要的業務資料。",
      ),
    ],
    [
      l("Rechtsgrundlagen", "Legal bases", "法律依據"),
      l(
        "Für die freiwillige Übermittlung per Formular bitten wir um Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Ein Widerruf ist jederzeit per E-Mail mit Wirkung für die Zukunft möglich. Für vorvertragliche Schritte auf Ihren Wunsch und Verträge mit Ihnen gilt lit. b. Bei Ansprechpartnern von Geschäftskunden stützen wir uns auf das berechtigte Interesse an der geschäftlichen Kommunikation nach lit. f. Gesetzliche Aufbewahrungspflichten beruhen auf lit. c.",
        "We ask for consent to voluntary form transmission under Article 6(1)(a) GDPR. Withdraw by email at any time without affecting earlier lawful processing. Point (b) applies to requested pre-contractual steps or contracts with you. For representatives of business customers, point (f) covers our legitimate interest in business correspondence. Point (c) applies to statutory record keeping.",
        "依 GDPR 第 6 條第 1 項 a 款，表單傳送前會徵求同意。您可隨時以電郵撤回，不影響撤回前合法的處理。依您要求採取的締約前措施或履行與您的合約適用 b 款；企業代表的業務聯絡基於 f 款的正當利益；法定保存義務適用 c 款。",
      ),
    ],
    [
      l(
        "E-Mail, WhatsApp und Empfänger",
        "Email, WhatsApp and recipients",
        "電子郵件、WhatsApp 及接收者",
      ),
      l(
        "E-Mail-Links öffnen Ihr Mailprogramm. WhatsApp wird erst über den externen Link aufgerufen. Dort verarbeitet WhatsApp Verbindungsdaten und bei Nutzung Ihre Kontodaten und Nachrichten nach eigenen Bedingungen. Alternativ erreichen Sie uns per E-Mail. Zugriff erhalten zuständige Bearbeiter, technische Dienstleister und bei Bedarf beauftragte Logistikpartner für die vereinbarte Abholung.",
        "Email links open your mail app. Following the external WhatsApp link shares connection details with WhatsApp, which handles account and message data under its own terms when used. You can always use email. Relevant staff and technical providers process enquiries. Collection partners receive the contact and location details needed for an agreed pickup.",
        "電郵連結會開啟郵件程式。點擊 WhatsApp 外部連結才會向該服務傳送連線資訊，使用時帳號與訊息由 WhatsApp 依其條款處理。您亦可使用電郵。負責人員及技術服務商處理詢價。委託取件時，物流夥伴會收到必要的聯絡與地點資料。",
      ),
    ],
    [
      l(
        "Internationale Datenverarbeitung",
        "International processing",
        "跨境處理",
      ),
      l(
        "Bei Hosting, E-Mail und Messengern ist eine Verarbeitung außerhalb des EWR möglich. Vor dem Regelbetrieb sind Empfängerländer, Angemessenheitsbeschlüsse oder geeignete Garantien wie EU-Standardvertragsklauseln je Anbieter noch zu bestätigen. Informationen und Kopien anwendbarer Garantien können Sie bei uns anfragen.",
        "Hosting, email and messaging may involve processing outside the EEA. Recipient countries and any adequacy decisions or safeguards such as EU standard contractual clauses still require verification for each provider before business use. Contact us for information and copies of applicable safeguards.",
        "託管、電郵及即時通訊可能涉及歐洲經濟區以外的處理。正式使用前仍須逐一確認服務商的接收國、適足性決定或歐盟標準合約條款等保障。您可向我們索取適用保障的資訊及副本。",
      ),
    ],
    [
      l("Speicherdauer", "Retention", "保存期限"),
      l(
        "Anfragen und Anhänge werden gelöscht, sobald die Bearbeitung und erforderliche Nachverfolgung abgeschlossen sind, außer wenn gesetzliche Pflichten oder die Rechtsverteidigung eine längere Speicherung erfordern. Technische Protokolle werden für Fehleranalyse und Sicherheit benötigt. Die konkreten Löschfristen der Anbieter und des Geschäftspostfachs sind noch zu prüfen.",
        "We delete correspondence and attachments after handling and necessary follow-up unless legal retention duties or the defence of claims require longer storage. Technical logs support diagnosis and security. Provider log schedules and deletion in the business mailbox still need verification.",
        "處理及必要跟進結束後會刪除來信和附件，依法保存或法律抗辯所需者除外。技術紀錄用於故障分析和安全防護。服務商紀錄及業務信箱的刪除期限仍待確認。",
      ),
    ],
    [
      l(
        "Ihre Rechte und Widerspruch",
        "Your rights and how to object",
        "您的權利與異議",
      ),
      l(
        "Sie können Auskunft, Berichtigung, Löschung, Einschränkung und Datenübertragbarkeit verlangen, soweit die Voraussetzungen erfüllt sind. Gegen die Verarbeitung aufgrund berechtigter Interessen können Sie aus Gründen Ihrer besonderen Situation Widerspruch einlegen. Schreiben Sie uns dazu per E-Mail. Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere an Ihrem Aufenthaltsort, Arbeitsplatz oder dem Ort des mutmaßlichen Verstoßes. Es gibt keine automatisierte Entscheidung oder Profilbildung durch uns.",
        "You may request access, correction, deletion, restriction and portability where applicable. You may object to processing based on legitimate interests on grounds relating to your particular situation. Email us to exercise these rights. You can complain to a data protection authority, particularly where you live, work or believe a breach occurred. We do not use automated decision-making or profiling.",
        "在符合條件時，您可要求查閱、更正、刪除、限制處理及資料可攜。若基於正當利益處理，您可依自身情況提出異議。請以電郵行使權利。您可向居住地、工作地或涉嫌違規所在地的資料保護監管機關申訴。我們不進行自動化決策或剖析。",
      ),
    ],
  ];
  return (
    <section className="site-shell section-space legal">
      <div className="section-kicker">Morventic Remarketing</div>
      <h1>{ctx.title}</h1>
      {(privacy || !owner || !address) && (
        <p className="notice">
          {l(
            "Entwurf · Anbieterangaben und Datenschutzprüfung ausstehend.",
            "Draft · Operator details and privacy review pending.",
            "草稿 · 經營者資訊及隱私審查待確認。",
          )}
        </p>
      )}
      <article>
        <h2>
          {privacy
            ? l("Verantwortlicher", "Data controller", "資料控管者")
            : l(
                "Anbieter nach § 5 DDG",
                "Provider under § 5 DDG",
                "依德國 DDG 第 5 條之服務提供者",
              )}
        </h2>
        <p>
          <strong>Morventic Remarketing</strong>
        </p>
        {owner && <p>{owner}</p>}
        {address && <p>{address}</p>}
        {rep && (
          <p>
            {l("Vertretung", "Representative", "代表人")} · {rep}
          </p>
        )}
        {register && (
          <p>
            {l("Register", "Register", "登記資料")} · {register}
          </p>
        )}
        {(!owner || !address) && (
          <p>
            {l(
              "Der vollständige rechtliche Name und die ladungsfähige Anschrift stehen noch aus.",
              "The operator’s full legal name and address for service are pending.",
              "經營者法定全名及送達地址待確認。",
            )}
          </p>
        )}
        {[email, secondEmail].map((m) => (
          <a className="direct" key={m} href={"mailto:" + m}>
            {m}
          </a>
        ))}
      </article>
      {privacy ? (
        sections.map(([h, ...ps]) => (
          <article key={h}>
            <h2>{h}</h2>
            {ps.map((v) => (
              <p key={v}>{v}</p>
            ))}
          </article>
        ))
      ) : (
        <>
          <article>
            <h2>
              {l(
                "Umsatzsteuer-Identifikationsnummer",
                "VAT identification number",
                "增值稅識別號碼",
              )}
            </h2>
            <p>DE479494541</p>
          </article>
          <article>
            <h2>
              {l(
                "Geschäftlicher Geltungsbereich",
                "Commercial scope",
                "業務範圍",
              )}
            </h2>
            <p>
              {l(
                "Unser Angebot richtet sich an Unternehmen. Abbildungen sind Beispiele. Stückzahlen, Zustand, Preis und Leistungsumfang werden für jedes Los gesondert vereinbart. Eine Anfrage ist keine Bestellung.",
                "Our services are for businesses. Pictures are illustrative. We agree quantity, condition, price and scope separately for each lot. Enquiries do not place orders.",
                "本服務面向企業。圖片僅供參考，數量、狀態、價格與服務範圍依批次另議。詢價不構成訂單。",
              )}
            </p>
          </article>
        </>
      )}
      <a className="btn btn-outline" href={url(lang, other)}>
        {t.pageTitles[other]} ↗
      </a>
    </section>
  );
}
