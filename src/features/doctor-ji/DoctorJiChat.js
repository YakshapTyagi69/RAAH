export class DoctorJiChat {
  init() {
    const toggle = document.getElementById('chatToggle');
    const windowEl = document.getElementById('chatbotWindow');
    const body = document.getElementById('chatbotBody');
    const buttons = Array.from(document.querySelectorAll('.symptom-btn'));
    const input = document.getElementById('chatInput');
    const send = document.getElementById('sendChat');

    toggle?.addEventListener('click', () => windowEl?.classList.toggle('open'));

    const responses = {
      fever: { en: 'Low urgency. Rest, hydrate, and monitor. Book an appointment if it lasts more than 48 hours.', hi: 'कम तीव्रता। आराम करें, पानी पियें और ध्यान रखें। यदि 48 घंटे से अधिक चले तो अपॉइंटमेंट बुक करें।', mr: 'कमी तात्पुरती. आराम करा, पाणी घ्या आणि लक्ष द्या. जर 48 तासांपेक्षा जास्त टिकला तर अपॉइंटमेंट बुक करा.', bn: 'কম জরুরি। বিশ্রাম নিন, জল খান ও মনিটর করুন। 48 ঘণ্টার বেশি থাকলে অ্যাপয়েন্টমেন্ট বুক করুন।', ta: 'குறைந்த அவசரம். ஓய்வெடுத்து, நீர் குடித்து, கண்காணியுங்கள். 48 மணி நேரத்திற்கும் மேலாக இருந்தால் சந்திப்பை முன்பதிவு செய்யவும்.', te: 'తక్కువ అత్యవసరం. വിശ్రాంతి తీసుకోండి, నీరు తాగండి మరియు పర్యవేక్షించండి. 48 గంటలు దాటితే అపాయింట్మెంట్ బుక్ చేయండి.' },
      cough: { en: 'Medium urgency. Try warm fluids and rest. Book a visit if breathing feels tight.', hi: 'मध्यम तीव्रता। गर्म तरल पदार्थ और आराम करें। यदि साँस tight लगे तोvisit।', mr: 'मध्यम तात्पुरती. उष्ण द्रव आणि विश्रांती घ्या. श्वास tight वाटला तर भेट boka.', bn: 'মাঝারি জরুরি। উষ্ণ তরল ও বিশ্রাম নিন। শ্বাস আটকে গেলে অ্যাপয়েন্টমেন্ট করুন।', ta: 'நடுத்தர அவசரம். வெதுவெதுப்பான திரவங்கள் மற்றும் ஓய்வு எடுக்கவும். சுவாசம் tight என்றால் சந்திப்பு முன்பதிவு செய்யவும்.', te: 'మధ్యస్థ అత్యవసరం. వేడి ద్రవాలు తీసుకొని విశ్రాంతి తీసుకోండి. శ్వాస tight అనిపిస్తే అపాయింట్మెంట్ బుక్ చేయండి.' },
      headache: { en: 'Medium urgency. Rest in a dark room and stay hydrated. Seek care if severe or sudden.', hi: 'मध्यम तीव्रता। अँधेरी कमरे में आराम करें और हाइड्रेट रहें। यदि तीव्र या अचानक हो तो देखभाल लें।', mr: 'मध्यम तात्पुरती. अंधारात आराम करा आणि हायड्रेट रहा. तीव्र किंवा अचानक झाल्यास काळजी घ्या.', bn: 'মাঝারি জরুরি। অন্ধকার ঘরে বিশ্রাম নিন এবং হাইড্রেট থাকুন। তীব্র বা হঠাৎ হলে দেখাশোনা করুন।', ta: 'நடுத்தர அவசரம். இருண்ட அறையில் ஓய்வெடுத்து நீரேற்றத்துடன் இருங்கள். கடுமையாக அல்லது திடீரென இருந்தால் பரிசோதனை செய்யுங்கள்.', te: 'మధ్యస్థ అత్యవసరం. చీకటి గదిలో విశ్రాంతి తీసుకొని హైడ్రేట్ గా ఉండండి. తీవ్రమైన లేదా అకస్మాత్తుగా ఉంటే వైద్య సహాయం తీసుకోండి.' },
      stomach: { en: 'High urgency. Avoid heavy food and seek help soon if pain is strong or you have vomiting.', hi: 'उच्च तीव्रता। भारी भोजन से बचें और यदि दर्द strong हो या उल्टी हो तो जल्दी मदद लें।', mr: 'उच्च तात्पुरती. जड अन्न टाळा आणि जर वेदना strong झाली किंवा उलटी झाली तर लवकर मदत घ्या.', bn: 'উচ্চ জরুরি। ভারী খাবার এড়িয়ে চলুন এবং তীব্র ব্যথা বা বমি হলে দ্রুত সাহায্য নিন।', ta: 'உயர் அவசரம். கனமான உணவைத் தவிர்க்கவும்; வலி தீவிரமாக இருந்தால் அல்லது வாந்தி ஏற்பட்டால் சீக்கிரம் உதவியை நாடுங்கள்.', te: 'అధిక అత్యవసరం. భారీ ఆహారాన్ని నివారించండి; నొప్పి తీవ్రంగా లేదా వాంతి ఉంటే సత్వర సహాయం తీసుకోండి.' }
    };

    const addBubble = (text, type = 'bot') => {
      const bubble = document.createElement('div');
      bubble.className = `bubble ${type}`;
      bubble.textContent = text;
      body?.appendChild(bubble);
      body?.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
    };

    const reply = (symptom) => {
      const lang = document.documentElement.lang || 'en';
      const response = responses[symptom][lang] || responses[symptom].en;
      addBubble(response, 'bot');
      addBubble('You can book a consultation now.', 'bot');
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const symptom = button.dataset.symptom;
        addBubble(button.textContent, 'user');
        reply(symptom);
      });
    });

    send?.addEventListener('click', () => {
      const text = input?.value.trim();
      if (!text) return;
      addBubble(text, 'user');
      addBubble('I recommend booking a consultation for a detailed check-up.', 'bot');
      if (input) input.value = '';
    });
  }
}
