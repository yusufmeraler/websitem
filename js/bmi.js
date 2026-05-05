/* bmi.js — BMI hesaplama, kategori belirleme, sonuç gösterme */

(function () {
  'use strict';

  const form = document.getElementById('bmiForm');
  if (!form) return;

  const boyInput = document.getElementById('boy');
  const kiloInput = document.getElementById('kilo');
  const errorEl = document.getElementById('bmiError');
  const resultEl = document.getElementById('bmiResult');
  const numEl = document.getElementById('bmiNumber');
  const catEl = document.getElementById('bmiCategory');
  const descEl = document.getElementById('bmiDesc');

  function categorize(bmi) {
    if (bmi < 18.5) {
      return {
        klass: 'cat-zayif',
        label: 'Zayıf',
        desc: 'Vücut kitle indeksiniz normalin altında. Yeterli ve dengeli beslenme için kişiye özel bir program faydalı olacaktır.',
      };
    }
    if (bmi < 25) {
      return {
        klass: 'cat-normal',
        label: 'Normal',
        desc: 'Tebrikler, BMI değeriniz sağlıklı aralıkta. Bu seviyeyi korumak için sürdürülebilir beslenme alışkanlıkları önemlidir.',
      };
    }
    if (bmi < 30) {
      return {
        klass: 'cat-fazla',
        label: 'Fazla Kilolu',
        desc: 'Vücut kitle indeksiniz hafif yüksek. Doğru bir program ile sağlıklı kiloya kademeli olarak ulaşmak mümkündür.',
      };
    }
    return {
      klass: 'cat-obez',
      label: 'Obez',
      desc: 'BMI değeriniz yüksek. Sağlık riskleri açısından profesyonel destek almanızı öneririm; birlikte güvenli bir plan yapabiliriz.',
    };
  }

  function showError(msg) {
    errorEl.textContent = msg;
    resultEl.classList.add('hidden');
  }

  function clearError() {
    errorEl.textContent = '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearError();

    const boyCm = parseFloat(boyInput.value);
    const kilo = parseFloat(kiloInput.value);

    if (Number.isNaN(boyCm) || Number.isNaN(kilo)) {
      showError('Lütfen boy ve kilonuzu rakam olarak girin.');
      return;
    }
    if (boyCm < 50 || boyCm > 250) {
      showError('Lütfen geçerli bir boy girin (50–250 cm).');
      return;
    }
    if (kilo < 20 || kilo > 300) {
      showError('Lütfen geçerli bir kilo girin (20–300 kg).');
      return;
    }

    const boyM = boyCm / 100;
    const bmi = kilo / (boyM * boyM);
    const bmiRounded = Math.round(bmi * 10) / 10;
    const cat = categorize(bmi);

    numEl.textContent = bmiRounded.toFixed(1);
    catEl.textContent = cat.label;
    catEl.className = 'bmi-category ' + cat.klass;
    descEl.textContent = cat.desc;

    resultEl.classList.remove('hidden');
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  [boyInput, kiloInput].forEach((inp) => inp.addEventListener('input', clearError));
})();
