export const specs = {
  ram: ["DDR4 / DDR5", "ECC / RDIMM / UDIMM", "GB · MT/s", "DIMM / SO-DIMM"],
  cpu: ["Intel Xeon / AMD EPYC", "CPU SKU", "Socket", "Cores · GHz"],
  storage: ["SSD / HDD", "SATA / SAS / NVMe", "GB · TB", "M.2 / 2.5″ / 3.5″"],
  servers: ["Rack / Tower", "CPU · RAM", "RAID / HBA", "PSU · NIC"],
  laptops: [
    "CPU · RAM · SSD",
    "Display · FHD / UHD",
    "Keyboard · DE / US / UK",
    "Battery · Wh",
  ],
  desktops: ["Mini / SFF / Tower", "CPU · RAM · SSD", "GPU", "WLAN / LAN"],
  motherboards: ["ATX / mATX / ITX", "Socket", "Chipset", "OEM P/N · Rev."],
  networking: [
    "Router / Switch",
    "PoE / PoE+",
    "RJ45 / SFP+",
    "1 / 10 / 25 GbE",
  ],
  components: ["PSU / FAN", "GPU / HBA", "OEM P/N", "W · V"],
};
export const advice = {
  ram: [
    "Sortieren Sie die Module nach Kapazität, Bauform und Teilenummer. ECC-Servermodule und Notebook-Speicher bitte getrennt aufführen.",
    "Group modules by capacity, form factor and part number. Separate ECC server memory from laptop modules.",
    "請依容量、規格和料號分組，並將 ECC 伺服器記憶體與筆電模組分開。",
  ],
  cpu: [
    "Die genaue Modellbezeichnung einschließlich Suffix ist wichtig. Geben Sie die Stückzahl je Modell und sichtbare Beschädigungen an.",
    "Include the full processor model and suffix, the quantity per model and any visible damage.",
    "請列出完整處理器型號與後綴、各型號數量及可見損傷。",
  ],
  storage: [
    "Trennen Sie SSDs und Festplatten nach Schnittstelle und Kapazität. Klären Sie die Datenlöschung vor der Übergabe.",
    "Separate SSDs and hard drives by interface and capacity. Agree on data erasure requirements before handover.",
    "請依介面和容量將 SSD 與硬碟分組，交接前確認資料刪除需求。",
  ],
  servers: [
    "Führen Sie die Konfiguration pro Server auf. Vermerken Sie, ob Laufwerksschächte, Schienen und Netzteile vollständig sind.",
    "List each server configuration and indicate whether drive trays, rails and power supplies are included.",
    "請列出每種伺服器配置，並註明是否附硬碟托架、滑軌與電源供應器。",
  ],
  laptops: [
    "Fassen Sie Notebooks gleicher Ausstattung zusammen. Ergänzen Sie Tastaturlayout, Akkuzustand und die Anzahl der Netzteile.",
    "Group laptops by configuration. Include the keyboard layout, battery condition and number of chargers.",
    "請依配置將筆電分組，並註明鍵盤配置、電池狀況與充電器數量。",
  ],
  desktops: [
    "Trennen Sie Mini-PCs, SFF-Systeme und Workstations. Listen Sie Monitore und Zubehör als eigene Positionen auf.",
    "Separate mini PCs, small form factor systems and workstations. List monitors and accessories separately.",
    "請分開列出迷你電腦、小型主機與工作站。螢幕及配件請另列。",
  ],
  motherboards: [
    "Für die Zuordnung benötigen wir Teilenummer und Revision. Ein Foto der Anschlüsse hilft bei OEM-Platinen.",
    "Include the part number and board revision. A photo of the connectors helps identify OEM boards.",
    "請提供料號及主機板版本。接頭照片有助辨識 OEM 主機板。",
  ],
  networking: [
    "Nennen Sie Portanzahl, Geschwindigkeit und PoE-Leistung. Geben Sie an, welche Module und Netzteile enthalten sind.",
    "Specify the port count, speed and PoE budget. Note which modules and power supplies are included.",
    "請說明連接埠數量、速度與 PoE 功率，並列出所附模組及電源。",
  ],
  components: [
    "Gruppieren Sie Netzteile, Lüfter und Erweiterungskarten nach Teilenummer. Vermerken Sie kompatible Systeme und Zubehör.",
    "Group power supplies, fans and expansion cards by part number. Identify compatible systems and included accessories.",
    "請依料號將電源、風扇與擴充卡分組，並列出相容機型和配件。",
  ],
};
export const related = {
  purchase: ["leasing", "collection"],
  sales: ["export", "leasing"],
  leasing: ["purchase", "sales"],
  office: ["collection", "erasure"],
  collection: ["office", "purchase"],
  erasure: ["collection", "leasing"],
  export: ["sales", "collection"],
};
export const focus = {
  purchase: ["laptops", "desktops", "servers"],
  sales: ["ram", "cpu", "storage"],
  leasing: ["laptops", "desktops", "networking"],
  office: ["desktops", "laptops", "servers"],
  collection: ["servers", "desktops", "networking"],
  erasure: ["storage", "laptops", "servers"],
  export: ["networking", "ram", "cpu"],
};
export const planning = {
  purchase: [
    "Standort und frühester Übergabetermin",
    "Location and earliest handover date",
    "地點及最早交接日期",
  ],
  sales: [
    "Zielort und gewünschter Liefertermin",
    "Destination and requested delivery date",
    "目的地與期望交貨日期",
  ],
  leasing: [
    "Rückgabedatum und Anzahl der Standorte",
    "Return date and number of sites",
    "退還日期及地點數量",
  ],
  office: [
    "Räumungsfrist, Etage und Zugang",
    "Clearance deadline, floor and building access",
    "清場期限、樓層與出入條件",
  ],
  collection: [
    "Postleitzahl, Ladestelle und Zeitfenster",
    "Postcode, loading access and pickup window",
    "郵遞區號、裝貨條件及取貨時段",
  ],
  erasure: [
    "Art der Datenträger und gewünschter Nachweis",
    "Drive types and documentation needed",
    "儲存裝置類型與證明需求",
  ],
  export: [
    "Zielland, Lieferort und gewünschte Verpackung",
    "Destination country, delivery point and packaging",
    "目的國、交貨地點與包裝需求",
  ],
};
