import { AcademicRecord } from '../types';

export const normalizeUniName = (name: string): string => {
  if (!name) return 'Bilinmiyor';
  const cleaned = name.trim().replace(/^"/, '').replace(/"$/, '').replace(/\r?\n|\r/g, '').trim();
  
  const upper = cleaned.toLocaleUpperCase('tr-TR');

  if (upper.includes('BOĞAZİÇİ')) return 'Boğaziçi Üniversitesi';
  if (upper.includes('HACETTEPE')) return 'Hacettepe Üniversitesi';
  if (upper.includes('YILDIZ TEKNİK')) return 'Yıldız Teknik Üniversitesi';
  if (upper.includes('MARMARA')) return 'Marmara Üniversitesi';
  if (upper.includes('GAZİ ÜNİVERSİTESİ') || upper === 'GAZİ') return 'Gazi Üniversitesi';
  if (upper.includes('ANKARA')) return 'Ankara Üniversitesi';
  if (upper.includes('EGE')) return 'Ege Üniversitesi';
  if (upper.includes('ANADOLU')) return 'Anadolu Üniversitesi';
  if (upper.includes('DOKUZ EYLÜL')) return 'Dokuz Eylül Üniversitesi';
  if (upper.includes('CERRAHPAŞA')) return 'İstanbul Üniversitesi-Cerrahpaşa';
  if (upper.includes('İSTANBUL ÜNİVERSİTESİ') || upper.includes('ISTANBUL UNIVERSITY')) return 'İstanbul Üniversitesi';
  if (upper.includes('ULUDAĞ') || upper.includes('BURSA ULUDAĞ')) return 'Bursa Uludağ Üniversitesi';
  if (upper.includes('ÇUKUROVA')) return 'Çukurova Üniversitesi';
  if (upper.includes('DOĞU AKDENİZ')) return 'Doğu Akdeniz Üniversitesi';
  if (upper.includes('ORTA DOĞU TEKNİK') || upper.includes('ODTÜ') || upper.includes('MIDDLE EAST TECHNICAL')) return 'Orta Doğu Teknik Üniversitesi';
  if (upper.includes('SABANCI')) return 'Sabancı Üniversitesi';
  if (upper.includes('BİLKENT')) return 'Bilkent Üniversitesi';
  if (upper.includes('KARADENİZ TEKNİK')) return 'Karadeniz Teknik Üniversitesi';
  if (upper.includes('SAKARYA')) return 'Sakarya Üniversitesi';
  if (upper.includes('İSTANBUL TEKNİK')) return 'İstanbul Teknik Üniversitesi';
  if (upper.includes('GAZİOSMANPAŞA')) return 'Tokat Gaziosmanpaşa Üniversitesi';
  if (upper.includes('ADNAN MENDERES')) return 'Adnan Menderes Üniversitesi';
  if (upper.includes('AHMET YESEVİ')) return 'Ahmet Yesevi Üniversitesi';
  if (upper.includes('ATATÜRK')) return 'Atatürk Üniversitesi';
  if (upper.includes('WISCONSIN-MADISON')) return 'University of Wisconsin-Madison';
  if (upper.includes('WISCONSIN')) return 'University of Wisconsin';
  if (upper.includes('LEEDS')) return 'University of Leeds';
  if (upper.includes('COLUMBIA')) return 'Columbia University';
  if (upper.includes('GEORGIA STATE')) return 'Georgia State University';
  if (upper.includes('GEORGIA')) return 'University of Georgia';
  if (upper.includes('CINCINNATI')) return 'University of Cincinnati';
  if (upper.includes('INDIANA')) return 'Indiana University Bloomington';
  if (upper.includes('IOWA STATE')) return 'Iowa State University';
  if (upper.includes('SYRACUSE')) return 'Syracuse University';
  if (upper.includes('TEMPLE')) return 'Temple University';
  if (upper.includes('PURDUE')) return 'Purdue University';
  if (upper.includes('LANCASTER')) return 'Lancaster University';
  if (upper.includes('EXETER')) return 'University of Exeter';
  if (upper.includes('MANCHESTER')) return 'University of Manchester';
  if (upper.includes('MURDOCH')) return 'Murdoch University';
  if (upper.includes('SUNY')) return 'SUNY';
  if (upper.includes('YURTDIŞI')) return 'Yurtdışı (ABD)';

  return cleaned;
};

export const RAW_ACADEMIC_DATA: Array<{
  university: string;
  title: string;
  name: string;
  phd: string;
  master: string;
  bachelor: string;
  bachelorDept: string;
}> = [
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "DİLER ÖNER",
    phd: "University of Wisconsin",
    master: "University of Wisconsin-Madison",
    bachelor: "MARMARA ÜNİVERSİTESİ",
    bachelorDept: "ATATÜRK EĞİTİM FAKÜLTESİ MATEMATİK VE FEN BİLİMLERİ EĞİTİMİ BÖLÜMÜ"
  },
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "YAVUZ AKPINAR",
    phd: "The University of Leeds",
    master: "The University of Leeds",
    bachelor: "HACETTEPE ÜNİVERSİTESİ",
    bachelorDept: "EĞİTİM FAKÜLTESİ EĞİTİM BİLİMLERİ BÖLÜMÜ"
  },
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "GÜNİZİ KARTAL",
    phd: "Columbia University",
    master: "BOĞAZİÇİ ÜNİVERSİTESİ",
    bachelor: "BOĞAZİÇİ ÜNİVERSİTESİ",
    bachelorDept: "FEN-EDEBİYAT FAKÜLTESİ BATI DİLLERİ VE EDEBİYATLARI BÖLÜMÜ"
  },
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "EKREM KUTBAY",
    phd: "İSTANBUL ÜNİVERSİTESİ",
    master: "BOĞAZİÇİ ÜNİVERSİTESİ",
    bachelor: "BOĞAZİÇİ ÜNİVERSİTESİ",
    bachelorDept: "EĞİTİM FAKÜLTESİ BİLGİSAYAR VE ÖĞRETİM TEKNOLOJİLERİ EĞİTİMİ BÖLÜMÜ"
  },
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "EMRE YILDIRIM",
    phd: "Sabancı Üniversitesi",
    master: "Boğaziçi Üniversitesi",
    bachelor: "Boğaziçi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "MUTLU ŞEN AKBULUT",
    phd: "The University of Georgia",
    master: "Boğaziçi Üniversitesi",
    bachelor: "Boğaziçi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BOĞAZİÇİ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "OĞUZ AK",
    phd: "İstanbul Üniversitesi",
    master: "Boğaziçi Üniversitesi",
    bachelor: "Boğaziçi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ARİF ALTUN",
    phd: "University of Cincinnati",
    master: "İ. D. Bilkent Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "İngiliz Dil Bilimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "GÜLDEM ALEV ÖZKÖK",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Resim-İş Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "HAKAN TÜZÜN",
    phd: "Indiana University Bloomington",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Elektronik ve Bilgisayar Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "HALİL YURDUGÜL",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "İstatistik"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SALİH BARDAKCI",
    phd: "Ankara Üniversitesi",
    master: "Tokat Gaziosmanpaşa Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "YASEMİN DEMİRASLAN ÇEVİK",
    phd: "Iowa State University",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "YASEMİN USLUEL",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Psikoloji"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "GÖKHAN AKÇAPINAR",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "SELAY ARKÜN KOCADERE",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "SUPHAN CEREN BAŞAL",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "FATMA BAYRAK",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "HATİCE ÇIRALI SARICA",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "HACETTEPE ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "PINAR NUHOĞLU KİBAR",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MİHRİBAN BETÜL YILMAZ",
    phd: "Yıldız Teknik Üniversitesi",
    master: "Yıldız Teknik Üniversitesi",
    bachelor: "Yıldız Teknik Üniversitesi",
    bachelorDept: "Bilgisayar Mühendisliği"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SERHAT BAHADIR KERT",
    phd: "Anadolu Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "BÖTE / Elektronik-Bilgisayar Eğitimi"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "ÇİĞDEM UZ BİLGİN",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Yıldız Teknik Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "MERYEM KÖŞKEROĞLU BÜYÜKİMDAT",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Syracuse University",
    bachelor: "Yıldız Teknik Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "SELDA KAYAK",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Eğitim Bilimleri"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "TUBA UĞRAŞ",
    phd: "İstanbul Üniversitesi",
    master: "İstanbul Üniversitesi",
    bachelor: "Boğaziçi Üniversitesi",
    bachelorDept: "Fizik"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "MEHMET FATİH ERKOÇ",
    phd: "İstanbul Üniversitesi",
    master: "İstanbul Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "YILDIZ TEKNİK ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "NİLGÜN GÜNBAŞ",
    phd: "Columbia University",
    master: "Temple University",
    bachelor: "Atatürk Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "NESRİN ÖZDENER",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Fen Eğitimi"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "FERİDE KARACA",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "CAHİT CENGİZHAN",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Makina Eğitimi"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "ABDULLAH DÜVENCİ",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "AHMET BİLAL YAPRAKDAL",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "İstanbul Teknik Üniversitesi",
    bachelorDept: "Mühendislik / Eğitim Bilimleri"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "AHMET FEYZİ SATICI",
    phd: "Yurtdışı (ABD)",
    master: "Yurtdışı (ABD)",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar Sistemleri Öğretmenliği"
  },
  {
    university: "MARMARA ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "İSMAİL TONBULOĞLU",
    phd: "Sakarya Üniversitesi",
    master: "Sakarya Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ASLIHAN KOCAMAN KAROĞLU",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Orta Doğu Teknik Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Eğitim Bilimleri"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "BİLAL ATASOY",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Gazi Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ÇELEBİ ULUYOL",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "DEMET HATİCE ÖZERBAŞ",
    phd: "Ankara Üniversitesi",
    master: "Ankara Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Gazi Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "EBRU KILIÇ ÇAKMAK",
    phd: "Ankara Üniversitesi",
    master: "Ankara Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Gazi Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "HALİL İBRAHİM BÜLBÜL",
    phd: "Ankara Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Teknik Eğitim / Bilgisayar"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "HASAN ÇAKIR",
    phd: "Indiana University Bloomington",
    master: "Indiana University Bloomington",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Gazi Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "HÜSEYİN ÇAKIR",
    phd: "Ankara Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Teknik Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MEHMET AKİF OCAK",
    phd: "Purdue University",
    master: "Ankara Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Eğitim Bilimleri / BÖTE"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MUTLU TAHSİN ÜSTÜNDAĞ",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SAMİ ŞAHİN",
    phd: "Iowa State University",
    master: "Syracuse University",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Gazi Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SELAMİ ERYILMAZ",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Mesleki Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SELÇUK ÖZDEMİR",
    phd: "Gazi Üniversitesi",
    master: "Orta Doğu Teknik Üniversitesi",
    bachelor: "Orta Doğu Teknik Üniversitesi",
    bachelorDept: "Fizik"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SERÇİN KARATAŞ",
    phd: "Ankara Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Gazi Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SİBEL SOMYÜREK",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "TOLGA GÜYER",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Matematik"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "NURSEL YALÇIN",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Teknik Eğitim Fakültesi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "MERTCAN ÜNAL",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "ESMA AYBİKE BAYIR",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "GAZİ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "FİGEN DEMİREL UZUN",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "AYFER ALPER",
    phd: "Ankara Üniversitesi",
    master: "Ankara Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Eğitim Bilimleri"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "HAYRİYE TUĞBA ÖZTÜRK",
    phd: "Lancaster University",
    master: "Ankara Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MEHMET TEKEREK",
    phd: "Gazi Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Teknik Eğitim / Bilgisayar"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ÖZLEM ÇAKIR",
    phd: "Ankara Üniversitesi",
    master: "Gazi Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "DENİZ ATAL DEMİRBACAK",
    phd: "Ankara Üniversitesi",
    master: "Ankara Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "DİLEK DOĞAN KARAOĞLU",
    phd: "Hacettepe Üniversitesi",
    master: "Hacettepe Üniversitesi",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "MEHMET KURT",
    phd: "Ankara Üniversitesi",
    master: "Ankara Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANKARA ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "MEHMET ALİ ÇELİKBAĞ",
    phd: "Ankara Üniversitesi",
    master: "Ankara Üniversitesi",
    bachelor: "Ankara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ERALP HÜSEYİN ALTUN",
    phd: "University of Exeter",
    master: "University of Exeter",
    bachelor: "Hacettepe Üniversitesi",
    bachelorDept: "Fizik Öğretmenliği"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "FIRAT SARSAR",
    phd: "Georgia State University",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "JALE İPEK",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Matematik"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MUSTAFA MURAT İNCEOĞLU",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar Mühendisliği"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "TARIK KIŞLA",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Matematik"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "ALEV ATEŞ ÇOBANOĞLU",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "ONUR DÖNMEZ",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "YÜKSEL DENİZ ARIKAN",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar Mühendisliği"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "İLKER ÇOBANOĞLU",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Dokuz Eylül Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "EGE ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "BERİL CEYLAN NEBİOĞLU",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ADİLE AŞKIM KURT",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Fizik Öğretmenliği"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "IŞIL KABAKÇI YURDAKUL",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MEHMET FIRAT",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "MUHAMMET RECEP OKUR",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "İletişim Sanatları"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ÖZCAN ÖZGÜR DURSUN",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "İletişim Sanatları"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "YUSUF LEVENT ŞAHİN",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar Mühendisliği"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "ABDULLAH ÇEVİK",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "AHMET SONER TAN",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "ZEKİYE DOĞAN",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ANADOLU ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "ALİ HAYDAR BÜLBÜL",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "BAHAR BARAN",
    phd: "Ege Üniversitesi",
    master: "Ege Üniversitesi",
    bachelor: "Ege Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ERCAN AKPINAR",
    phd: "Dokuz Eylül Üniversitesi",
    master: "Dokuz Eylül Üniversitesi",
    bachelor: "Dokuz Eylül Üniversitesi",
    bachelorDept: "Fen Bilgisi Öğretmenliği"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ZAFER TANEL",
    phd: "Dokuz Eylül Üniversitesi",
    master: "Dokuz Eylül Üniversitesi",
    bachelor: "Dokuz Eylül Üniversitesi",
    bachelorDept: "Fizik Öğretmenliği"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "ELİF BUĞRA KUZU DEMİR",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "KÜRŞAT ARSLAN",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Orta Doğu Teknik Üniversitesi",
    bachelor: "Atatürk Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "ELİF ÖZYENGİNER",
    phd: "Adnan Menderes Üniversitesi",
    master: "Dokuz Eylül Üniversitesi",
    bachelor: "Dokuz Eylül Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "TİJEN AKADA",
    phd: "Dokuz Eylül Üniversitesi",
    master: "İ. D. Bilkent Üniversitesi",
    bachelor: "Dokuz Eylül Üniversitesi",
    bachelorDept: "İngiliz Dili Öğretimi"
  },
  {
    university: "DOKUZ EYLÜL ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "YASEMİN KAHYAOĞLU ERDOĞMUŞ",
    phd: "Anadolu Üniversitesi",
    master: "Dokuz Eylül Üniversitesi",
    bachelor: "Dokuz Eylül Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "PROFESÖR",
    name: "HÜLYA ÇALIŞKAN",
    phd: "İstanbul Üniversitesi",
    master: "İstanbul Üniversitesi",
    bachelor: "İstanbul Üniversitesi",
    bachelorDept: "Astronomi ve Uzay Bilimleri"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "PROFESÖR",
    name: "İRFAN ŞİMŞEK",
    phd: "İstanbul Üniversitesi",
    master: "İstanbul Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "PROFESÖR",
    name: "SELÇUK HÜNERLİ",
    phd: "İstanbul Üniversitesi",
    master: "İstanbul Üniversitesi",
    bachelor: "İstanbul Üniversitesi",
    bachelorDept: "Kütüphanecilik"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "DOÇENT",
    name: "DUYGU MUTLU BAYRAKTAR",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "İstanbul Üniversitesi",
    bachelorDept: "İstatistik"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "DOÇENT",
    name: "ELİF POLAT HOPCAN",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Sakarya Üniversitesi",
    bachelor: "Sakarya Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "DOÇENT",
    name: "SEZER KÖSE BİBER",
    phd: "İstanbul Üniversitesi",
    master: "İstanbul Üniversitesi",
    bachelor: "İstanbul Üniversitesi",
    bachelorDept: "Matematik"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "DOÇENT",
    name: "SİNAN HOPCAN",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Orta Doğu Teknik Üniversitesi",
    bachelor: "Sakarya Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "AHMET AĞIR",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Gazetecilik / Bilişim"
  },
  {
    university: "İSTANBUL ÜNİVERSİTESİ-CERRAHPAŞA",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "ÖZGÜR YILMAZ",
    phd: "Marmara Üniversitesi",
    master: "Marmara Üniversitesi",
    bachelor: "Marmara Üniversitesi",
    bachelorDept: "Elektrik Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ADEM UZUN",
    phd: "Bursa Uludağ Üniversitesi",
    master: "Bursa Uludağ Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "AYSAN ŞENTÜRK",
    phd: "Bursa Uludağ Üniversitesi",
    master: "Bursa Uludağ Üniversitesi",
    bachelor: "Bursa Uludağ Üniversitesi",
    bachelorDept: "Ekonometri"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ERHAN ŞENGEL",
    phd: "Orta Doğu Teknik Üniversitesi",
    master: "Bursa Uludağ Üniversitesi",
    bachelor: "Gazi Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ŞEHNAZ BALTACI",
    phd: "SUNY",
    master: "SUNY",
    bachelor: "Orta Doğu Teknik Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "NURAY YILMAZ",
    phd: "Anadolu Üniversitesi",
    master: "Bursa Uludağ Üniversitesi",
    bachelor: "Bursa Uludağ Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "SALİH BİRİŞÇİ",
    phd: "Karadeniz Teknik Üniversitesi",
    master: "Karadeniz Teknik Üniversitesi",
    bachelor: "Karadeniz Teknik Üniversitesi",
    bachelorDept: "Matematik Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "MUSTAFA BALAY",
    phd: "Bursa Uludağ Üniversitesi",
    master: "Ahmet Yesevi Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar Mühendisliği"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "ABDULLAH RAGIP ERSÖZ",
    phd: "Bursa Uludağ Üniversitesi",
    master: "Bursa Uludağ Üniversitesi",
    bachelor: "Sakarya Üniversitesi",
    bachelorDept: "Yönetim Bilişim Sistemleri"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "EMRAH KAYABAŞI",
    phd: "Bursa Uludağ Üniversitesi",
    master: "Bursa Uludağ Üniversitesi",
    bachelor: "Bursa Uludağ Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "BURSA ULUDAĞ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "ÖMER UYSAL",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "OZAN ŞENKAL",
    phd: "Çukurova Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Çukurova Üniversitesi",
    bachelorDept: "Fizik"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "SERKAN DİNÇER",
    phd: "Çukurova Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Çukurova Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "DOÇENT",
    name: "MEHMET TEKDAL",
    phd: "Çukurova Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Çukurova Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "ÖĞRETİM GÖREVLİSİ",
    name: "ZEKERİYA KAZANCI",
    phd: "Çukurova Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Çukurova Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "ARAŞTIRMA GÖREVLİSİ",
    name: "ETHEM EVLİCE",
    phd: "Çukurova Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Çukurova Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "MEHMET CAN ŞAHİN",
    phd: "Anadolu Üniversitesi",
    master: "Anadolu Üniversitesi",
    bachelor: "Anadolu Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "ÇUKUROVA ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "MEHMET EMRE SEZGİN",
    phd: "Çukurova Üniversitesi",
    master: "Çukurova Üniversitesi",
    bachelor: "Çukurova Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOĞU AKDENİZ ÜNİVERSİTESİ",
    title: "PROFESÖR",
    name: "ŞEFİKA MERTKAN",
    phd: "University of Manchester",
    master: "Doğu Akdeniz Üniversitesi",
    bachelor: "Doğu Akdeniz Üniversitesi",
    bachelorDept: "Eğitim Bilimleri"
  },
  {
    university: "DOĞU AKDENİZ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "İLDENİZ ÖZVERİR",
    phd: "Murdoch University",
    master: "Doğu Akdeniz Üniversitesi",
    bachelor: "Doğu Akdeniz Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  },
  {
    university: "DOĞU AKDENİZ ÜNİVERSİTESİ",
    title: "DOKTOR ÖĞRETİM ÜYESİ",
    name: "RAHME UYGARER",
    phd: "Doğu Akdeniz Üniversitesi",
    master: "Doğu Akdeniz Üniversitesi",
    bachelor: "Doğu Akdeniz Üniversitesi",
    bachelorDept: "Bilgisayar ve Öğretim Teknolojileri Eğitimi"
  }
];

export const ACADEMIC_RECORDS: AcademicRecord[] = RAW_ACADEMIC_DATA.map((item, index) => {
  const normalizedUni = normalizeUniName(item.university);
  const normPhd = normalizeUniName(item.phd);
  const normMaster = normalizeUniName(item.master);
  const normBachelor = normalizeUniName(item.bachelor);

  const OVERSEAS_KEYPHRASES = [
    'UNIVERSITY OF', 'COLUMBIA', 'SYRACUSE', 'TEMPLE', 'PURDUE', 'LANCASTER',
    'EXETER', 'MANCHESTER', 'MURDOCH', 'IOWA STATE', 'INDIANA', 'GEORGIA', 'CINCINNATI',
    'SUNY', 'YURTDIŞI'
  ];

  const hasOverseasDegree = [normPhd, normMaster, normBachelor].some(u => 
    OVERSEAS_KEYPHRASES.some(phrase => u.toUpperCase().includes(phrase))
  );

  const isAlmaMaterStaff = (
    normBachelor === normalizedUni ||
    normMaster === normalizedUni ||
    normPhd === normalizedUni
  );

  return {
    id: `academic-${index}-${item.name.replace(/\s+/g, '-').toLowerCase()}`,
    university: item.university.trim().replace(/^"/, '').replace(/"$/, ''),
    title: item.title.trim().replace(/^"/, '').replace(/"$/, ''),
    name: item.name.trim().replace(/^"/, '').replace(/"$/, ''),
    phd: item.phd.trim().replace(/^"/, '').replace(/"$/, ''),
    master: item.master.trim().replace(/^"/, '').replace(/"$/, ''),
    bachelor: item.bachelor.trim().replace(/^"/, '').replace(/"$/, ''),
    bachelorDept: item.bachelorDept.trim().replace(/^"/, '').replace(/"$/, ''),
    normalizedUniversity: normalizedUni,
    normalizedPhd: normPhd,
    normalizedMaster: normMaster,
    normalizedBachelor: normBachelor,
    isAlmaMaterStaff,
    hasOverseasDegree,
  };
});

// Helper palettes for cool pastel design
export const TITLE_COLORS: Record<string, string> = {
  'PROFESÖR': '#6366F1', // Cool Indigo
  'DOÇENT': '#0EA5E9', // Sky Blue
  'DOKTOR ÖĞRETİM ÜYESİ': '#8B5CF6', // Soft Violet
  'ÖĞRETİM GÖREVLİSİ': '#10B981', // Sage Mint
  'ARAŞTIRMA GÖREVLİSİ': '#F43F5E', // Muted Rose
};

export const DEGREE_LEVEL_COLORS: Record<string, { color: string; label: string; bg: string }> = {
  doktora: { color: '#8B5CF6', label: 'Doktora (PhD)', bg: 'rgba(139, 92, 246, 0.15)' },
  yuksek_lisans: { color: '#0D9488', label: 'Yüksek Lisans (MSc)', bg: 'rgba(13, 148, 136, 0.15)' },
  lisans: { color: '#F97316', label: 'Lisans (BSc)', bg: 'rgba(249, 115, 22, 0.15)' },
  calistigi_kurum: { color: '#3B82F6', label: 'Çalıştığı Kurum', bg: 'rgba(59, 130, 246, 0.15)' },
};

export const UNIVERSITY_COLORS = [
  '#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B', 
  '#06B6D4', '#6366F1', '#14B8A6', '#F43F5E', '#A855F7',
  '#64748B', '#0EA5E9', '#D97706', '#059669', '#7C3AED'
];
