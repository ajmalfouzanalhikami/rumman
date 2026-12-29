// ശബ്ദം. രണ്ടു തരം വാക്കുകൾ, രണ്ടു തരം ശബ്ദം:
//   QURAN  - ഖുർആൻ എപ്പോഴും ഒരു യഥാർത്ഥ ഖാരി വായിക്കുന്നതു തന്നെ (മഹ്മൂദ് ഖലീൽ അൽ-ഹുസരി).
//            ഒരിക്കലും ഒരു യന്ത്രശബ്ദം അല്ല.
//   PHRASES- ബാക്കി അറബി വാക്കുകൾ: ഉപകരണത്തിന്റെ അറബി ശബ്ദം.
// ചൈം ഒരിക്കലും വായനയുടെ മുകളിൽ കേൾക്കില്ല.
const Sound = (() => {
  const RECITER = 'https://everyayah.com/data/Husary_128kbps/';
  const BACKUP = 'https://cdn.islamic.network/quran/audio/128/ar.husary/';
  const synth = window.speechSynthesis;
  let audio = null, stopIt = null, ctx = null, quiet = false, warned = false;

  const arabicVoice = () => {
    const list = (synth && synth.getVoices()) || [];
    const ar = list.filter(v => /^ar/i.test(v.lang));
    return ar.find(v => /natural|premium|enhanced/i.test(v.name)) || ar[0] || null;
  };
  if (synth) synth.getVoices(); // load the list early

  function stop() {
    quiet = true;
    if (synth) synth.cancel();
    if (audio) { audio.pause(); audio = null; }
    stopIt?.();
    stopIt = null;
  }

  const play = url => new Promise(ok => {
    stopIt = () => ok(false);
    const a = audio = new Audio(url);
    const slow = setTimeout(() => { a.pause(); ok(false); }, 9000);
    a.onplaying = () => clearTimeout(slow);
    a.onended = () => { clearTimeout(slow); ok(true); };
    a.onerror = () => { clearTimeout(slow); ok(false); };
    a.play().catch(() => { clearTimeout(slow); ok(false); });
  });

  // "20:114" -> 020114.mp3 (surah + ayah, both three digits)
  async function recitation(ref) {
    const [s, a] = String(ref).split(':');
    const pad = n => String(n).padStart(3, '0');
    quiet = false;
    if (await play(RECITER + pad(s) + pad(a) + '.mp3')) return true;
    if (!quiet && await play(BACKUP + pad(s) + pad(a) + '.mp3')) return true;
    if (!quiet) toast('ഖുർആൻ വായനയ്ക്ക് ഇന്റർനെറ്റ് വേണം. കണക്ഷൻ നോക്കൂ.');
    return false;
  }

  // The device's Arabic voice. Returns false when the device has none, and says so once.
  function spoken(text) {
    const v = arabicVoice();
    if (!synth || !v) {
      // ഒരു ടോസ്റ്റല്ല - കാർഡിൽ ഒരു വരിയായി വരും, ഒരു ബട്ടണിനെയും മൂടാതെ.
      if (!warned) { warned = true; api.noArabic = true; window.voiceNoteChanged?.(); }
      return false;
    }
    quiet = false;
    const u = new SpeechSynthesisUtterance(text);
    u.voice = v; u.lang = v.lang; u.rate = .8;
    stopIt = () => { synth.cancel(); };
    synth.speak(u);
    return true;
  }

  // A recorded clip in audio/<id>.mp3 wins; the device's Arabic voice is the fallback,
  // so a missing or unfetched clip never leaves a child with silence.
  async function phrase(id, text) {
    quiet = false;
    if (id && await play('audio/' + id + '.mp3')) return true;
    if (quiet) return false;
    return text ? spoken(text) : false;
  }

  // say({ q }) for Qur'an, say({ p, ar }) for any other Arabic. Never both.
  function say(item) {
    stop();
    if (item.q) return recitation(item.q);
    if (!item.p && !item.ar) return Promise.resolve(false);
    return phrase(item.p, item.ar || (PHRASES[item.p] || {}).ar || '');
  }

  function chime(good = true) {
    if (quiet) return;
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      const notes = good ? [523.25, 659.25, 783.99] : [392, 349.23];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        const at = ctx.currentTime + i * .11;
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, at);
        g.gain.exponentialRampToValueAtTime(good ? .1 : .06, at + .02);
        g.gain.exponentialRampToValueAtTime(.0001, at + .4);
        o.connect(g).connect(ctx.destination);
        o.start(at); o.stop(at + .45);
      });
    } catch { /* no sound device: the game still works */ }
  }

  // noArabic: ഈ ഉപകരണത്തിൽ അറബി ശബ്ദം ഇല്ല എന്നത് ഇവിടെ സൂക്ഷിക്കും; ഹോം/വിൻ കാർഡിൽ വരിയായി കാണിക്കും.
  const api = { say, stop, chime, hasArabic: () => !!arabicVoice(), noArabic: false };
  return api;
})();
