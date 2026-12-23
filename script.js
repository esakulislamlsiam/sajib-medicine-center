(function () {
  'use strict';

  var WA_INTL = '8801813458862';
  var currentLang = localStorage.getItem('smc_lang') || 'bn';

  var TEXT = {
    bn: {
      demoLabel: 'ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ',
      brandName: 'সজীব মেডিসিন সেন্টার',
      brandRole: 'ডা. সজীব উল্লাহ খোকন • ডি.এম.এস (ঢাকা)',
      navKhatna: 'নিরাপদ খৎনা',
      navServices: 'সেবাসমূহ',
      navCare: 'চিকিৎসা ক্ষেত্র',
      navBooking: 'সিরিয়াল ও ঠিকানা',
      navFaq: 'জিজ্ঞাসা',
      langSwitch: 'English',
      headerCta: 'সিরিয়াল নিন',
      chamberPill: 'সজীব মেডিসিন সেন্টার • মাষ্টার হাট, আমিরাবাদ',
      heroTitle: 'ডা. সজীব উল্লাহ খোকন',
      heroDeg: 'ডি.এম.এস (ঢাকা)',
      heroSpec: 'মা ও শিশু রোগ, এলার্জী, চর্ম ও যৌন রোগের অভিজ্ঞ চিকিৎসক',
      heroKhatnaStrip: 'বিনা ব্যথায় যত্নসহকারে আধুনিক রক্তপাতবিহীন ডিভাইসে নিরাপদ খৎনা করানো হয়।',
      heroAddr: 'মাষ্টার হাট, আমিরাবাদ, লোহাগাড়া, চট্টগ্রাম।',
      btnSerial: 'অনলাইন সিরিয়াল / WhatsApp',
      btnCall1: 'কল: ০১৮১৩-৪৫৮৮৬২',
      btnCall2: 'কল: ০১৮২৫-৬৫৪৮৩০',
      photoCaptionLeft: 'সজীব মেডিসিন সেন্টার',
      photoCaptionRight: 'মাষ্টার হাট, আমিরাবাদ',
      khatnaTitle: 'আধুনিক ডিভাইসে রক্তপাতবিহীন নিরাপদ খৎনা',
      khatnaDesc: 'পরিষ্কার-পরিচ্ছন্ন ও জীবাণুমুক্ত পরিবেশে, বিনা ব্যথায় শিশু ও কিশোরদের নিরাপদ খৎনা সেবা দেওয়া হয়।',
      kp1: 'অভিজ্ঞ ও প্রশিক্ষণপ্রাপ্ত চিকিৎসক দ্বারা খৎনা',
      kp2: 'একবার ব্যবহারযোগ্য স্টেরাইল সরঞ্জাম',
      kp3: 'পরিষ্কার-পরিচ্ছন্ন ও জীবাণুমুক্ত পরিবেশ',
      kp4: 'নিয়মিত ফলোআপ ও পরবর্তী পরামর্শ',
      svcKicker: 'ক্লিনিক ও ফার্মেসি',
      svcTitle: 'আমাদের সেবাসমূহ ও পরীক্ষা',
      svcSub: 'প্রাথমিক চিকিৎসা, জরুরি নেবুলাইজার ও প্রয়োজনীয় ডায়াগনস্টিক সেবা এক ছাদের নিচে।',
      s1t: 'ফার্স্ট এইড (প্রাথমিক চিকিৎসা)',
      s1d: 'জরুরি শারীরিক সমস্যা, ছোটখাটো আঘাত ও তাৎক্ষণিক প্রাথমিক চিকিৎসা সেবা।',
      s2t: 'শ্বাসকষ্ট রোগীদের নেবুলাইজার',
      s2d: 'শিশু ও বয়স্কদের হাঁপানি, শ্বাসকষ্ট ও সর্দি-কাশিতে নেবুলাইজেশন সুবিধা।',
      s3t: 'অক্সিজেন লেভেল ও ব্লাড প্রেসার পরীক্ষা',
      s3d: 'পালস অক্সিমিটারে অক্সিজেন পরিমাপ ও নিয়মিত রক্তচাপ (BP) চেকআপ।',
      s4t: 'ইনজেকশন ও স্যালাইন',
      s4d: 'চিকিৎসকের পরামর্শ অনুযায়ী পরিচ্ছন্ন পরিবেশে ইনজেকশন ও স্যালাইন পুশ সেবা।',
      s5t: 'কাটা-ছেঁড়ায় ব্যান্ডেজ ও ডায়াবেটিস টেস্ট',
      s5d: 'ক্ষত ড্রেসিং, ব্যান্ডেজ ও দ্রুত গ্লুকোমিটারে রক্তের সুগার পরীক্ষা।',
      s6t: 'দেশী-বিদেশী ঔষধ সরবরাহ',
      s6d: 'মানসম্মত ও অনুমোদিত দেশী-বিদেশী প্রয়োজনীয় ঔষধ সুলভ মূল্যে পাওয়া যায়।',
      media1t: 'ব্লাড প্রেসার ও প্রাথমিক পরীক্ষা',
      media1d: 'নিয়মিত উচ্চ রক্তচাপ ও প্রাথমিক স্বাস্থ্য পরীক্ষার ব্যবস্থা।',
      media2t: 'ডায়াবেটিস (রক্তের সুগার) টেস্ট',
      media2d: 'গ্লুকোমিটারের মাধ্যমে তাৎক্ষণিক রক্তের গ্লুকোজ পরীক্ষা।',
      pharmacyBanner: 'দেশী-বিদেশী যাবতীয় ঔষধ সুলভ মূল্যে পাওয়া যায়।',
      careKicker: 'চিকিৎসা ক্ষেত্র',
      careTitle: 'যে সকল রোগের পরামর্শ ও চিকিৎসা দেওয়া হয়',
      c1t: 'মা ও শিশু রোগ',
      c1d: 'মা ও শিশুদের জ্বর, সর্দি-কাশি, পুষ্টি এবং সাধারণ স্বাস্থ্য সমস্যার পরামর্শ।',
      c2t: 'এলার্জী ও চর্ম রোগ',
      c2d: 'চুলকানি, র‍্যাশ, একজিমা, দাদ ও ত্বকের বিভিন্ন সমস্যার চিকিৎসা।',
      c3t: 'যৌন ও বয়ঃসন্ধিকালীন সমস্যা',
      c3d: 'গোপনীয়তা বজায় রেখে পুরুষ ও পরিবারের স্বাস্থ্য বিষয়ে যত্নসহকারে পরামর্শ।',
      c4t: 'বিনা ব্যথায় খৎনা ও ফার্স্ট এইড',
      c4d: 'আধুনিক ডিভাইসে নিরাপদ খৎনা, ক্ষত ড্রেসিং, নেবুলাইজার ও জরুরি প্রাথমিক সেবা।',
      bookKicker: 'যোগাযোগ ও সিরিয়াল',
      bookTitle: 'সিরিয়াল ও চেম্বারের ঠিকানা',
      bookSub: 'ফরম পূরণ করে WhatsApp-এ পাঠান অথবা নিচের নম্বরে সরাসরি কল করুন।',
      lblName: 'রোগীর নাম *',
      lblPhone: 'মোবাইল নম্বর *',
      lblService: 'সেবার ধরন',
      opt1: 'সাধারণ পরামর্শ (মা ও শিশু / এলার্জী / চর্ম ও যৌন)',
      opt2: 'নিরাপদ খৎনা পরামর্শ',
      opt3: 'নেবুলাইজার / ইনজেকশন / ড্রেসিং / ফার্স্ট এইড',
      opt4: 'ব্লাড প্রেসার / অক্সিজেন / ডায়াবেটিস টেস্ট',
      lblDate: 'সম্ভাব্য তারিখ',
      lblNotes: 'সমস্যার সংক্ষিপ্ত বিবরণ',
      btnSubmitWa: 'WhatsApp-এ সিরিয়াল পাঠান (০১৮১৩-৪৫৮৮৬২)',
      chamberCardTitle: 'সজীব মেডিসিন সেন্টার',
      chamberCardAddr: 'মাষ্টার হাট, আমিরাবাদ, লোহাগাড়া, চট্টগ্রাম।',
      callLbl1: 'সিরিয়াল ও হোয়াটসঅ্যাপ',
      callLbl2: 'দ্বিতীয় যোগাযোগ নম্বর',
      faqTitle: 'সাধারণ প্রশ্ন ও উত্তর',
      faq1q: 'সজীব মেডিসিন সেন্টারের ঠিকানা কোথায়?',
      faq1a: 'মাষ্টার হাট, আমিরাবাদ, লোহাগাড়া, চট্টগ্রাম।',
      faq2q: 'কীভাবে সিরিয়াল বা খৎনার জন্য যোগাযোগ করব?',
      faq2a: 'সরাসরি ০১৮১৩-৪৫৮৮৬২ বা ০১৮২৫-৬৫৪৮৩০ নম্বরে কল করুন অথবা ওপরের ফরম পূরণ করে WhatsApp-এ মেসেজ পাঠান।',
      faq3q: 'এখানে খৎনা কীভাবে করানো হয়?',
      faq3a: 'অভিজ্ঞ ও প্রশিক্ষণপ্রাপ্ত চিকিৎসকের তত্ত্বাবধানে একবার ব্যবহারযোগ্য স্টেরাইল সরঞ্জাম ও আধুনিক রক্তপাতবিহীন ডিভাইসের মাধ্যমে পরিষ্কার-পরিচ্ছন্ন পরিবেশে খৎনা করানো হয় এবং নিয়মিত ফলোআপ দেওয়া হয়।',
      faq4q: 'চেম্বারে কী কী পরীক্ষা ও প্রাথমিক সেবা পাওয়া যায়?',
      faq4a: 'ফার্স্ট এইড, নেবুলাইজার, অক্সিজেন লেভেল ও ব্লাড প্রেসার পরীক্ষা, ইনজেকশন ও স্যালাইন, কাটা-ছেঁড়ায় ব্যান্ডেজ, ডায়াবেটিস টেস্ট এবং দেশী-বিদেশী প্রয়োজনীয় ঔষধ পাওয়া যায়।',
      ftrDesc: 'এই ওয়েবসাইটের তথ্য রোগী সচেতনতা ও চেম্বারের সাধারণ তথ্যের জন্য। জরুরি মেডিকেল অবস্থায় নিকটস্থ হাসপাতালে যান।',
      ftrCredit: 'ডিজাইন ও ডেভলপড বাই',
      stickyCall: 'কল: ০১৮১৩-৪৫৮৮৬২',
      stickyWa: 'WhatsApp সিরিয়াল'
    },
    en: {
      demoLabel: 'Demo Website — Client Preview',
      brandName: 'Sajib Medicine Center',
      brandRole: 'Dr. Sajib Ullah Khokon • D.M.S (Dhaka)',
      navKhatna: 'Safe Circumcision',
      navServices: 'Services',
      navCare: 'Consultations',
      navBooking: 'Book Serial',
      navFaq: 'FAQ',
      langSwitch: 'বাংলা',
      headerCta: 'Book Serial',
      chamberPill: 'Sajib Medicine Center • Master Hat, Amirabad',
      heroTitle: 'Dr. Sajib Ullah Khokon',
      heroDeg: 'D.M.S (Dhaka)',
      heroSpec: 'Experienced Practitioner in Mother & Child, Allergy, Skin & Sexual Health',
      heroKhatnaStrip: 'Painless, careful and bloodless safe device circumcision (Khatna) in a clean sterile setup.',
      heroAddr: 'Master Hat, Amirabad, Lohagara, Chattogram.',
      btnSerial: 'Online Serial / WhatsApp',
      btnCall1: 'Call: 01813-458862',
      btnCall2: 'Call: 01825-654830',
      photoCaptionLeft: 'Sajib Medicine Center',
      photoCaptionRight: 'Master Hat, Amirabad',
      khatnaTitle: 'Safe & Bloodless Device Circumcision (Khatna)',
      khatnaDesc: 'Performed in a hygienic, sterile environment with dedicated follow-up guidance for children and adolescents.',
      kp1: 'Performed by experienced practitioner',
      kp2: 'Single-use sterile instruments',
      kp3: 'Clean & hygienic clinical environment',
      kp4: 'Regular follow-up and guidance',
      svcKicker: 'Clinic & Pharmacy',
      svcTitle: 'Available Clinical Services & Tests',
      svcSub: 'First aid, nebulizer support, routine monitoring, and authentic medicines under one roof.',
      s1t: 'First Aid & Primary Care',
      s1d: 'Prompt attention for minor injuries and everyday medical needs.',
      s2t: 'Nebulizer for Breathing Relief',
      s2d: 'Nebulization support for asthma, cold, and respiratory distress.',
      s3t: 'Oxygen Level & Blood Pressure Check',
      s3d: 'Pulse oximetry monitoring and routine BP measurement.',
      s4t: 'Injection & Saline Service',
      s4d: 'Safe injection and saline administration per physician advice.',
      s5t: 'Wound Dressing & Diabetes Test',
      s5d: 'Clean bandage dressing for cuts and quick glucometer blood sugar check.',
      s6t: 'Local & Imported Medicines',
      s6d: 'Essential local and imported medicines available at reasonable prices.',
      media1t: 'Blood Pressure & Basic Checkup',
      media1d: 'Routine hypertension screening and vital monitoring.',
      media2t: 'Blood Sugar (Diabetes) Testing',
      media2d: 'Quick chairside glucose monitoring.',
      pharmacyBanner: 'Wide range of local & imported medicines available at fair prices.',
      careKicker: 'Consultation Areas',
      careTitle: 'Areas of Consultation & Care',
      c1t: 'Mother & Child Care',
      c1d: 'Primary consultation for fever, cough, cold, and childhood nutrition.',
      c2t: 'Allergy & Skin Care',
      c2d: 'Care for itching, rashes, eczema, fungal infections, and skin allergies.',
      c3t: 'Sexual & Family Health',
      c3d: 'Respectful, confidential guidance for adult and reproductive health concerns.',
      c4t: 'Painless Khatna & First Aid',
      c4d: 'Device circumcision, wound care, nebulizer, and urgent primary support.',
      bookKicker: 'Contact & Serial',
      bookTitle: 'Book Serial & Chamber Location',
      bookSub: 'Submit the form below to send details directly on WhatsApp or call the chamber numbers.',
      lblName: 'Patient Name *',
      lblPhone: 'Mobile Number *',
      lblService: 'Service Type',
      opt1: 'General Consultation (Mother & Child / Allergy / Skin & Sexual Health)',
      opt2: 'Safe Device Circumcision (Khatna)',
      opt3: 'Nebulizer / Injection / Dressing / First Aid',
      opt4: 'BP / Oxygen / Diabetes Checkup',
      lblDate: 'Preferred Date',
      lblNotes: 'Brief Symptoms or Inquiry',
      btnSubmitWa: 'Send Request on WhatsApp (01813-458862)',
      chamberCardTitle: 'Sajib Medicine Center',
      chamberCardAddr: 'Master Hat, Amirabad, Lohagara, Chattogram.',
      callLbl1: 'Primary Serial & WhatsApp',
      callLbl2: 'Alternative Phone Line',
      faqTitle: 'Frequently Asked Questions',
      faq1q: 'Where is Sajib Medicine Center located?',
      faq1a: 'Master Hat, Amirabad, Lohagara, Chattogram.',
      faq2q: 'How can I call or request a serial?',
      faq2a: 'Call 01813-458862 or 01825-654830 directly, or submit the form above to message via WhatsApp.',
      faq3q: 'How is circumcision (Khatna) performed here?',
      faq3a: 'Performed with single-use sterile equipment and modern bloodless device technique in a clean environment with post-care follow-up.',
      faq4q: 'What tests and medicines are available?',
      faq4a: 'First aid, nebulizer, SpO2 & BP monitoring, injection/saline, wound dressing, blood sugar check, and local/imported medicines.',
      ftrDesc: 'Information on this page is for patient guidance and chamber contact only. In emergencies, please visit the nearest hospital.',
      ftrCredit: 'Design & Developed by',
      stickyCall: 'Call 01813-458862',
      stickyWa: 'WhatsApp Serial'
    }
  };

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    var t = TEXT[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.textContent = t[k];
    });
  }

  function init() {
    var menuBtn = document.getElementById('menu-toggle');
    var mobNav = document.getElementById('mobile-nav');
    if (menuBtn && mobNav) {
      menuBtn.addEventListener('click', function () {
        var open = mobNav.hidden;
        mobNav.hidden = !open;
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobNav.hidden = true;
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        currentLang = currentLang === 'bn' ? 'en' : 'bn';
        localStorage.setItem('smc_lang', currentLang);
        applyLanguage();
      });
    }

    var revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    var dateInput = document.getElementById('f-date');
    if (dateInput) {
      var fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit' });
      var today = fmt.format(new Date());
      dateInput.min = today;
      dateInput.value = today;
    }

    var form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = document.getElementById('form-error');
        var info = document.getElementById('form-info');
        err.hidden = true;
        info.hidden = true;

        var name = (document.getElementById('f-name').value || '').trim();
        var phone = (document.getElementById('f-phone').value || '').trim();
        var service = document.getElementById('f-service').value || '';
        var date = document.getElementById('f-date').value || '';
        var notes = (document.getElementById('f-notes').value || '').trim();
        var isEn = currentLang === 'en';

        if (name.length < 2 || phone.replace(/\D+/g, '').length < 10) {
          err.textContent = isEn ? 'Please enter patient name and valid mobile number.' : 'অনুগ্রহ করে রোগীর নাম ও সঠিক মোবাইল নম্বর দিন।';
          err.hidden = false;
          return;
        }

        var msg = isEn
          ? 'Assalamu Alaikum, Sajib Medicine Center.\nPatient Name: ' + name + '\nMobile: ' + phone + '\nService: ' + service + (date ? '\nPreferred Date: ' + date : '') + (notes ? '\nNotes: ' + notes : '')
          : 'আসসালামু আলাইকুম, ডা. সজীব উল্লাহ খোকন (সজীব মেডিসিন সেন্টার)-এ সিরিয়াল নিতে চাই।\nরোগীর নাম: ' + name + '\nমোবাইল: ' + phone + '\nসেবা: ' + service + (date ? '\nতারিখ: ' + date : '') + (notes ? '\nসমস্যা: ' + notes : '');

        var waUrl = 'https://wa.me/' + WA_INTL + '?text=' + encodeURIComponent(msg);
        info.textContent = isEn ? 'Opening WhatsApp for 01813-458862...' : '০১৮১৩-৪৫৮৮৬২ নম্বরে সিরিয়াল পাঠাতে WhatsApp খোলা হচ্ছে...';
        info.hidden = false;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
