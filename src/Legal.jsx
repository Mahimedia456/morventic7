import React from "react";
import { url } from "./navigation";
import { contact, contactCopy } from "./contact";
export function Legal({ ctx }) {
  const { lang, l, t, page } = ctx,
    c = contactCopy[lang],
    privacy = page === "privacy",
    other = privacy ? "impressum" : "privacy";
  const {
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
        "Zur Beantwortung und Angebotserstellung benötigen wir Ihre E-Mail-Adresse und Nachricht. Firma, Telefon, Angaben zu Geräten, Abholung und Löschung sowie Dateien sind freiwillig. Ohne Pflichtangaben ist kein Formularversand möglich. Bitte übermitteln Sie keine Passwörter, Gerätedaten von Nutzern oder sonstigen vertraulichen Inhalte.",
        "We need your email address and message to process the form and prepare an offer. Company, phone, equipment details, collection needs, erasure requests and files are optional. The form cannot be sent without the required fields. Omit passwords, user data from devices and other confidential information.",
        "表單須填寫電子郵件及訊息，以便回覆並報價。公司名稱、電話、設備、取件、資料清除需求和附件皆為選填。缺少必填項目時無法送出。請勿提交密碼、裝置使用者資料或機密內容。",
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
      l("Website-Assistent", "Website assistant", "網站助理"),
      l(
        "Der FAQ-Assistent gleicht Ihre Fragen mit Website-Informationen lokal in Ihrem Browser ab. Der Chatverlauf bleibt für die Dauer der geöffneten Seite im Arbeitsspeicher des Browsers und wird nicht an uns oder einen KI-Dienst übermittelt. Es wird kein Chatverlauf gespeichert. Wenn Sie einen Kontaktlink auswählen, gelten die Hinweise zu den jeweiligen Kontaktwegen. Bitte geben Sie keine vertraulichen Angaben ein.",
        "The FAQ assistant matches questions against website information locally in your browser. The conversation remains in browser memory while the page is open and is not transmitted to us or an AI service. No chat history is stored persistently. If you follow a contact link, the information for that contact channel applies. Please do not enter confidential information.",
        "此常見問題助理在您的瀏覽器內比對網站資訊。對話於網頁開啟期間保留於瀏覽器記憶體，不會傳送給我們或 AI 服務，也不會永久儲存聊天記錄。點選聯絡連結時適用相應聯絡方式的說明。請勿輸入機密資訊。"
      ),
    ],
    [
      l("Zahlungsabwicklung und Geschäftsabschlüsse", "Payments and business transactions", "付款及商業交易"),
      l(
        "Über diese Website werden keine Zahlungsdaten abgefragt und keine Zahlungen ausgeführt. Die Zahlungsart wird im Rahmen des jeweiligen Angebots oder Vertrags vereinbart. Möglich sind PayPal, Banküberweisung sowie unter bestimmten Bedingungen Barzahlung; für internationale Kunden können weitere Vereinbarungen getroffen werden. Wenn ein Geschäft zustande kommt, können für die Zahlungsabwicklung erforderliche Rechnungs-, Transaktions- und Kontaktdaten verarbeitet und an die beteiligten Banken oder Zahlungsdienstleister übermittelt werden. Dies erfolgt zur Vertragsabwicklung und zur Erfüllung gesetzlicher Pflichten nach Art. 6 Abs. 1 lit. b und c DSGVO beziehungsweise bei Geschäftskontakten auf Grundlage berechtigter Interessen nach lit. f. Für die eigene Datenverarbeitung eines Zahlungsdienstes gelten dessen Datenschutzhinweise. Bitte übermitteln Sie keine Karten- oder Zugangsdaten über das Anfrageformular.",
        "This website does not collect payment details or execute payments. Payment methods are agreed in the individual quotation or contract. PayPal, bank transfer and cash under certain conditions are available; other arrangements may be agreed with international customers. If a transaction takes place, invoice, transaction and contact data necessary for payment may be processed and shared with the relevant banks or payment providers. Processing supports contract performance and legal obligations under Article 6(1)(b) and (c) GDPR or legitimate interests under point (f) for business contacts. A payment provider's own processing is governed by its privacy notice. Do not submit card or login details through the enquiry form.",
        "本網站不收集付款資料，也不執行付款。付款方式於個別報價或合約中約定，可使用 PayPal、銀行轉帳及特定條件下的現金付款，國際客戶亦可另行協商。交易成立時，可能處理付款所需的發票、交易和聯絡資料，並傳送給相關銀行或付款服務商，以履行合約及法定義務（GDPR 第 6 條第 1 項 b、c 款），或依企業聯絡的正當利益（f 款）處理。付款服務商自身的資料處理依其隱私聲明。請勿透過詢價表單提供卡片或登入資料。"
      ),
    ],
    [
      l(
        "Internationale Datenverarbeitung",
        "International processing",
        "跨境處理",
      ),
      l(
        "Bei Hosting, E-Mail und Messengern ist eine Verarbeitung außerhalb des EWR möglich. Informationen zu den Empfängerländern und anwendbaren Übermittlungsgrundlagen sowie Kopien geeigneter Garantien können Sie bei uns anfragen.",
        "Hosting, email and messaging may involve processing outside the EEA. Contact us for information about recipient countries, applicable transfer mechanisms and copies of relevant safeguards.",
        "託管、電郵及即時通訊可能涉及歐洲經濟區以外的處理。您可向我們索取接收國、適用移轉依據及相關保障的資訊與副本。",
      ),
    ],
    [
      l("Speicherdauer", "Retention", "保存期限"),
      l(
        "Anfragen und Anhänge werden gelöscht, sobald die Bearbeitung und erforderliche Nachverfolgung abgeschlossen sind, außer wenn gesetzliche Pflichten oder die Rechtsverteidigung eine längere Speicherung erfordern. Technische Protokolle werden für Fehleranalyse und Sicherheit benötigt. Die Speicherdauer richtet sich nach dem Verarbeitungszweck und geltenden Aufbewahrungspflichten.",
        "We delete correspondence and attachments after handling and necessary follow-up unless legal retention duties or the defence of claims require longer storage. Technical logs support diagnosis and security. Retention depends on processing purposes and applicable retention obligations.",
        "處理及必要跟進結束後會刪除來信和附件，依法保存或法律抗辯所需者除外。技術紀錄用於故障分析和安全防護。保存期限依處理目的及適用的保存義務而定。",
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
    <section className={"site-shell section-space legal"+(privacy?"":" legal-impressum")}>
      <div className="section-kicker">Morventic Remarketing</div>
      <h1>{ctx.title}</h1>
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
        <div className="legal-contact-grid">
          <div>
            <h3>{c.address}</h3>
            <address>{contact.street}<br/>{contact.city}<br/>{l("Deutschland", "Germany", "德國")}</address>
          </div>
          <div>
            <h3>{l("Kontakt", "Contact", "聯絡方式")}</h3>
            <dl className="legal-contact-list">
              <dt>{c.phone}</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd>
              <dt>{l("Handy / WhatsApp","Mobile / WhatsApp","手機／WhatsApp")}</dt>
              <dd><a href={contact.mobileHref}>{contact.mobile}</a><br/><a className="legal-whatsapp" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">{l("WhatsApp-Nachricht senden","Send a WhatsApp message","傳送 WhatsApp 訊息")}</a></dd>
              <dt>{l("E-Mail", "Email", "電子郵件")}</dt>
              <dd>{contact.emails.map(m=><a key={m} href={"mailto:"+m}>{m}</a>)}</dd>
            </dl>
          </div>
        </div>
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
            <p>{contact.vat}</p>
          </article>
          <article>
            <h2>{l("Geschäftstätigkeit und Geltungsbereich", "Business activities and scope", "業務及適用範圍")}</h2>
            <p>{l(
              "Morventic Remarketing ist auf den An- und Verkauf gebrauchter IT-Hardware im gewerblichen Bereich spezialisiert. Der Schwerpunkt liegt auf dem Handel mit IT-Komponenten und vollständigen Systemen, Leasing-Rückläufern, Beständen aus Büro- und Firmenauflösungen sowie größeren Warenposten. Unsere Leistungen umfassen außerdem die Organisation der Abholung, den internationalen Handel und auf Anfrage die Datenlöschung mit Löschzertifikat.",
              "Morventic Remarketing specialises in buying and selling used IT hardware for businesses. Its focus includes IT components and complete systems, leasing returns, stock from office and company clearances, and larger hardware lots. Services also include arranging collections, international trading, and data erasure with a deletion certificate on request.",
              "Morventic Remarketing 專營企業二手 IT 硬體的收購與銷售，著重 IT 零組件及完整系統、租賃退回設備、辦公室及企業清場庫存與大量貨品交易。服務亦包含安排取件、國際貿易及依需求提供附刪除證明的資料刪除服務。"
            )}</p>
            <p>{l(
              "Das Angebot richtet sich an Unternehmen und gewerbliche Geschäftspartner. Über die Website können Interessenten unverbindliche Anfragen stellen. Ein Vertrag kommt durch eine gesonderte Vereinbarung zwischen den Geschäftspartnern zustande. Mengen, Zustand, Verfügbarkeit, Preise sowie Zahlungs-, Liefer- und Leistungsbedingungen werden für den jeweiligen Auftrag abgestimmt.",
              "The offer is directed to businesses and commercial partners. Visitors may submit non-binding enquiries through the website. A contract is concluded by separate agreement between the parties. Quantities, condition, availability, prices, payment, delivery and service conditions are agreed for each transaction.",
              "本服務面向企業及商業合作夥伴。訪客可透過網站提出非約束性詢價。合約由交易雙方另行協議成立。數量、狀態、供貨、價格、付款、交付及服務條件均依個別交易確認。"
            )}</p>
          </article>
          <article>
            <h2>{l("Standort, Abholung und Anlieferung", "Location, collection and delivery", "所在地、取件與交貨")}</h2>
            <p>{c.location}. {c.appointment} {c.collection}</p>
            <p>{c.warehouse}</p>
          </article>
          <article>
            <h2>{l("Informationen auf dieser Website", "Website information", "網站資訊")}</h2>
            <p>{l(
              "Die dargestellten Produkte, technischen Angaben und Abbildungen informieren über die angebotenen Warengruppen und Leistungen. Abbildungen sind beispielhaft und stellen keine Zusicherung eines bestimmten Lagerbestandes dar. Die tatsächliche Ausstattung, der Zustand und der vereinbarte Leistungsumfang sind dem jeweiligen Angebot zu entnehmen. Hinweise auf Fehler oder veraltete Informationen nehmen wir gerne über die oben genannten Kontaktmöglichkeiten entgegen.",
              "The products, technical information and images describe the categories and services offered. Images are illustrative and do not constitute a promise of specific stock. Actual specifications, condition and agreed services are set out in the individual quotation. Please use the contact details above to report errors or outdated information.",
              "所列產品、技術資訊及圖片用於介紹所提供的類別與服務。圖片僅供參考，不代表特定庫存承諾。實際規格、狀態及約定的服務範圍以個別報價為準。如發現錯誤或過時資訊，歡迎以上述方式聯絡。"
            )}</p>
          </article>
          <article>
            <h2>{l("Externe Verlinkungen", "External links", "外部連結")}</h2>
            <p>{l(
              "Einzelne Funktionen dieser Website führen zu externen Angeboten, beispielsweise WhatsApp. Die Inhalte und Datenschutzbedingungen externer Angebote liegen im Verantwortungsbereich der jeweiligen Betreiber. Informationen zur Verarbeitung personenbezogener Daten beim Besuch unserer Website und bei der Kontaktaufnahme finden Sie in unserer Datenschutzerklärung.",
              "Certain functions link to external services, such as WhatsApp. Their operators are responsible for the external content and privacy terms. Our privacy policy describes personal data processing when you visit this website or contact us.",
              "本網站部分功能連至外部服務，例如 WhatsApp。外部內容及隱私條款由各服務營運者負責。瀏覽本網站及聯絡我們時的個人資料處理方式，請參閱隱私權政策。"
            )}</p>
          </article>
          <article>
            <h2>{l("Urheberrecht und Kennzeichen", "Copyright and trademarks", "著作權及商標")}</h2>
            <p>{l(
              "Die Inhalte dieser Website können urheberrechtlich geschützt sein. Eine Nutzung oder Weitergabe über die gesetzlichen Erlaubnisse hinaus bedarf der Zustimmung des jeweiligen Rechteinhabers. Produkt- und Herstellernamen dienen der Beschreibung der betreffenden IT-Hardware. Rechte Dritter bleiben unberührt.",
              "Website content may be protected by copyright. Use or redistribution beyond statutory permissions requires consent from the relevant rights holder. Product and manufacturer names identify the hardware concerned. Third-party rights remain unaffected.",
              "本網站內容可能受著作權保護。超出法定許可的使用或再散布須取得相關權利人同意。產品及製造商名稱用於描述相關硬體，第三方權利不受影響。"
            )}</p>
          </article>
          <article>
            <h2>{l("Datenschutz", "Data protection", "資料保護")}</h2>
            <p>{l("Informationen zur Verarbeitung Ihrer Daten, zu Anfragen über das Kontaktformular und zu Ihren Datenschutzrechten finden Sie in der","Information about data processing, contact enquiries and your privacy rights can be found in our","有關資料處理、聯絡表單及您的隱私權利，請參閱")} <a href={url(lang,"privacy")}>{t.pageTitles.privacy}</a>.</p>
          </article>
        </>
      )}
      <a className="btn btn-outline" href={url(lang, other)}>
        {t.pageTitles[other]} ↗
      </a>
    </section>
  );
}
