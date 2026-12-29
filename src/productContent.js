export const productContent = {
  ram: [
    ["Arbeitsspeicher für PCs und Server", "Memory for PCs and servers", "電腦與伺服器記憶體"],
    ["DDR-Generation, Kapazität und Takt bestimmen die Kompatibilität. ECC und Registered-Module sind besonders bei Serverbeständen getrennt zu erfassen.", "Memory generation, capacity and speed determine compatibility. List ECC and registered modules separately when preparing server lots.", "記憶體世代、容量與速度影響相容性。整理伺服器批次時，請分別列出 ECC 與註冊式模組。"],
    ["Teilenummer und Modulgröße", "Part number and module size", "料號與模組容量"],
  ],
  cpu: [
    ["Prozessoren für Business-Systeme", "Processors for business systems", "商務系統處理器"],
    ["Für den Weiterhandel sind die genaue Modellnummer, der Sockel und die Plattform entscheidend. Beschädigte Kontaktflächen oder Pins separat angeben.", "For resale, the exact model, socket and platform matter. List units with damaged contacts or pins separately.", "轉售時需確認完整型號、插槽與平台。接點或針腳受損的處理器請另列。"],
    ["Sockel, Kerne und Modellzusatz", "Socket, cores and model suffix", "插槽、核心數與型號後綴"],
  ],
  storage: [
    ["SSDs und Festplatten in größeren Posten", "SSDs and hard drives in bulk", "大宗 SSD 與硬碟"],
    ["SATA, SAS und NVMe sind getrennt zu bewerten. Neben Kapazität und Bauform helfen vorhandene Zustandsdaten und vereinbarte Löschanforderungen bei der Prüfung.", "SATA, SAS and NVMe drives need separate assessment. Capacity, form factor, available health data and agreed erasure requirements help with review.", "SATA、SAS 與 NVMe 應分開評估。容量、外型規格、可用健康資訊及約定的清除需求有助審核。"],
    ["Schnittstelle und Laufwerkszustand", "Interface and drive health", "介面與磁碟健康狀況"],
  ],
  servers: [
    ["Server und ausgebautes Zubehör", "Servers and server components", "伺服器與零組件"],
    ["Rack- und Tower-Systeme unterscheiden sich bei Ausstattung und Transport. Erfassen Sie CPU, RAM, Controller, Laufwerkseinschübe und Netzteile je Konfiguration.", "Rack and tower systems differ in configuration and transport needs. Record CPUs, RAM, controllers, drive trays and power supplies per configuration.", "機架式與塔式系統的配置和運輸需求不同。請按配置記錄 CPU、RAM、控制器、硬碟托架及電源。"],
    ["Konfiguration und Schienen", "Configuration and rails", "配置與滑軌"],
  ],
  laptops: [
    ["Business-Notebooks aus Firmenbeständen", "Business laptops from company stock", "企業庫存商務筆電"],
    ["Leasing-Rückläufer lassen sich nach Modell, Display und Ausstattung gruppieren. Tastaturlayout, Akkuzustand, Netzteile und vorhandene Gerätesperren sollten erfasst werden.", "Group leasing returns by model, display and configuration. Record keyboard layout, battery condition, chargers and any device locks.", "租賃退回設備可依型號、螢幕與配置分組。請記錄鍵盤配置、電池狀況、充電器與裝置鎖定狀態。"],
    ["Display, Akku und Tastatur", "Display, battery and keyboard", "螢幕、電池與鍵盤"],
  ],
  desktops: [
    ["Desktop-PCs und Workstations", "Desktop PCs and workstations", "桌上型電腦與工作站"],
    ["Mini-PCs, SFF-Geräte und Tower bitte getrennt listen. CPU, RAM, Speicher und Grafikkarte beeinflussen die Vergleichbarkeit größerer Serien.", "Separate mini PCs, SFF machines and towers. CPU, RAM, storage and graphics help buyers compare larger batches.", "迷你電腦、SFF 主機及直立式主機請分開列出。CPU、記憶體、儲存與顯示卡有助比較批次。"],
    ["Bauform und Ausstattung", "Form factor and configuration", "機型與配置"],
  ],
  motherboards: [
    ["Mainboards für PCs und Server", "Motherboards for PCs and servers", "電腦與伺服器主機板"],
    ["Bei OEM-Platinen sind Teilenummer und Revision besonders wichtig. Sockel, Chipsatz und Anschlüsse helfen, kompatible Systeme zuzuordnen.", "Part numbers and revisions are especially important for OEM boards. Socket, chipset and connectors help identify compatible systems.", "OEM 主機板的料號及版本尤其重要。插槽、晶片組與接頭有助辨識相容系統。"],
    ["Revision und Anschlusslayout", "Revision and connector layout", "版本與接頭配置"],
  ],
  networking: [
    ["Switches, Router und Netzwerkmodule", "Switches, routers and network modules", "交換器、路由器與網路模組"],
    ["Portanzahl, Geschwindigkeit und PoE-Leistung bestimmen den Einsatzbereich. Listen Sie SFP-Module, Netzteile und Rack-Zubehör gesondert auf.", "Port count, speed and PoE budget determine use cases. List SFP modules, power supplies and rack accessories separately.", "連接埠數量、速度與 PoE 功率決定用途。請另外列出 SFP 模組、電源及機架配件。"],
    ["Ports und PoE-Budget", "Ports and PoE budget", "連接埠與 PoE 功率"],
  ],
  components: [
    ["Weitere IT-Komponenten im Großhandel", "Other IT components for wholesale", "其他 IT 零組件批發"],
    ["Netzteile, Lüfter und Erweiterungskarten nach OEM-Teilenummer und kompatiblen Systemen sortieren. Zubehör und bekannte Defekte separat vermerken.", "Group power supplies, fans and expansion cards by OEM part number and compatible system. Note accessories and known faults separately.", "電源供應器、風扇與擴充卡請依 OEM 料號及相容系統分組，配件與已知故障另行註明。"],
    ["OEM-Nummer und Kompatibilität", "OEM number and compatibility", "OEM 料號與相容性"],
  ],
};
