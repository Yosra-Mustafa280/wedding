import { useState, useEffect } from "react";
import "./App.css";

const whatsappNumber = "201XXXXXXXXX";

const mapLink =
  "https://www.google.com/maps/search/?api=1&query=Al+Saraya+For+Parties+Zamalek+Cairo";

const youtubeVideoId = "LUK0nAcohCk";

function App() {
  const [opened, setOpened] = useState(false);
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  const [greeting, setGreeting] = useState("");
  const [greetingName, setGreetingName] = useState("");
  const [guestName, setGuestName] = useState("");

  const weddingDate = new Date(
    "2027-01-01T20:00:00+02:00"
  ).getTime();

  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const calculateTime = () => {
      const difference = weddingDate - Date.now();

      if (difference <= 0) {
        setTimeLeft(null);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTime();

    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  // فتح الظرف
  const openInvitation = () => {
    if (envelopeOpening) return;

    setEnvelopeOpening(true);

    setTimeout(() => {
      setOpened(true);
      setMusicStarted(true);
    }, 1200);
  };

  // العودة للظرف
  const closeInvitation = () => {
    setMusicStarted(false);
    setOpened(false);
    setEnvelopeOpening(false);
  };

  // إرسال واتساب
  const sendWhatsApp = (message) => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  // تأكيد الحضور
  const confirmAttendance = () => {
    if (!guestName.trim()) {
      alert("من فضلك اكتبي اسمك أولاً");
      return;
    }

    sendWhatsApp(
      `مرحباً، أنا ${guestName} وأؤكد حضوري لحفل زفاف أحمد وسارة يوم الجمعة 1 يناير 2027. ❤️`
    );
  };

  // الاعتذار عن الحضور
  const declineAttendance = () => {
    if (!guestName.trim()) {
      alert("من فضلك اكتبي اسمك أولاً");
      return;
    }

    sendWhatsApp(
      `مرحباً، أنا ${guestName} وأعتذر عن عدم تمكني من حضور حفل زفاف أحمد وسارة. أتمنى لهما حياة سعيدة. ❤️`
    );
  };

  // إرسال التهنئة
  const sendGreeting = () => {
    if (!greetingName.trim()) {
      alert("من فضلك اكتبي اسمك أولاً");
      return;
    }

    if (!greeting.trim()) {
      alert("من فضلك اكتبي رسالتك أولاً");
      return;
    }

    sendWhatsApp(`رسالة من: ${greetingName}\n\n${greeting}`);
  };

  // صور المعرض
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900",
      alt: "خاتم زواج",
    },
    {
      src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
      alt: "تفاصيل زفاف",
    },
    {
      src: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900",
      alt: "خواتم ومجوهرات",
    },
  ];

  return (
    <main className="wedding-page">
      <div className="gold-frame">

        {!opened ? (

          <section
            className={`envelope-section ${
              envelopeOpening ? "envelope-is-opening" : ""
            }`}
          >

            <p className="small-title">
              WEDDING INVITATION
            </p>

            <h1 className="envelope-heading">
              رسالة حب ودعوة فرح
            </h1>

            <p className="envelope-description">
              إلى من نحب، نهديكم دعوة لمشاركتنا أجمل أيام العمر
            </p>

            {/* الظرف */}

            <div className="envelope-wrapper">
              <div className="envelope">

                <div className="envelope-back"></div>

                <div className="letter-preview">
                  <span>دعوة زفاف</span>
                  <strong>أحمد & سارة</strong>
                  <small>بكل الحب ندعوكم</small>
                </div>

                <div className="envelope-pocket"></div>

                <div className="envelope-flap"></div>

                {/* ختم الشمع */}

                <button
                  className="wax-seal"
                  onClick={openInvitation}
                  disabled={envelopeOpening}
                  aria-label="افتح دعوة الزفاف"
                >
                  <span>A & S</span>
                  <small>♥</small>
                </button>

              </div>
            </div>

            <p className="click-instruction">
              اضغط على ختم الشمع لفتح رسالتك
            </p>

            <div className="envelope-names">
              أحمد <span>&</span> سارة
            </div>

            <div className="envelope-date">
              01 JANUARY 2027
            </div>

          </section>

        ) : (

          <section className="invitation">

            {/* الموسيقى */}

            {musicStarted && (
              <iframe
                title="Wedding Music"
                src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&controls=0&loop=1&playlist=${youtubeVideoId}&playsinline=1`}
                allow="autoplay; encrypted-media"
                style={{
                  position: "fixed",
                  width: "200px",
                  height: "200px",
                  opacity: 0,
                  pointerEvents: "none",
                  left: "-300px",
                  top: "-300px",
                  border: "none",
                }}
              />
            )}

            <p className="small-title reveal-one">
              TOGETHER WITH THEIR FAMILIES
            </p>

            <div className="bismillah reveal-two">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>

            <div className="quran-verse reveal-three">
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ
              أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
              ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
            </div>

            <h1 className="couple-names reveal-four">
              أحمد <span>&</span> سارة
            </h1>

            <div className="gold-line">✦</div>

            <p className="invitation-text">
              بكل الحب والسعادة
              <br />
              نتشرف بدعوتكم لمشاركتنا فرحة العمر
              <br />
              وحضور حفل زفافنا
            </p>

            {/* العد التنازلي */}

            <section className="countdown-section">

              <h2>الوقت المتبقي حتى فرحتنا</h2>

              <p className="countdown-subtitle">
                WE ARE COUNTING THE MOMENTS
              </p>

              {timeLeft ? (
                <div className="countdown">

                  <div className="count-box">
                    <strong>{timeLeft.days}</strong>
                    <span>يوم</span>
                  </div>

                  <div className="count-box">
                    <strong>{timeLeft.hours}</strong>
                    <span>ساعة</span>
                  </div>

                  <div className="count-box">
                    <strong>{timeLeft.minutes}</strong>
                    <span>دقيقة</span>
                  </div>

                  <div className="count-box">
                    <strong>{timeLeft.seconds}</strong>
                    <span>ثانية</span>
                  </div>

                </div>
              ) : (
                <p className="wedding-started">
                  اليوم يوم فرحتنا! ❤️
                </p>
              )}

            </section>

            {/* التاريخ */}

            <div className="date-card">
              <p>FRIDAY</p>
              <strong>01</strong>
              <p>JANUARY 2027</p>
            </div>

            {/* تفاصيل المناسبة */}

            <section className="event-details">

              <h2>تفاصيل المناسبة</h2>

              <div className="details-divider">✦</div>

              <div className="detail-item">
                <span className="detail-icon">◷</span>

                <div>
                  <h3>موعد الحفل</h3>
                  <p>الساعة 8:00 مساءً</p>
                  <p>الجمعة 1 يناير 2027</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">⌖</span>

                <div>
                  <h3>مكان الحفل</h3>
                  <p>قاعات السرايا - الزمالك</p>
                  <p>القاهرة – مصر</p>

                  <small>
                    المكان مقترح للتجربة لحين تأكيد القاعة
                  </small>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">♡</span>

                <div>
                  <h3>مناسبة العمر</h3>
                  <p>حفل زفاف أحمد وسارة</p>
                </div>
              </div>

            </section>

            {/* الخريطة */}

            <section className="map-section">

              <h2>موقع الحفل</h2>

              <p>
                يسعدنا وجودكم معنا في هذه المناسبة الجميلة
              </p>

              <div className="map-container">
                <iframe
                  title="Wedding Location"
                  src="https://www.google.com/maps?q=Al+Saraya+For+Parties+Zamalek+Cairo&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                ></iframe>
              </div>

              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="map-button"
              >
                افتح الموقع على Google Maps 📍
              </a>

            </section>

            {/* معرض الصور */}

            <section className="gallery-section">

              <p className="gallery-subtitle">
                OUR BEAUTIFUL MOMENTS
              </p>

              <h2>تفاصيل تجمع قلبين</h2>

              <p className="gallery-description">
                بداية حكاية حب وخاتم يرمز للأبد
              </p>

              <div className="gallery-grid">

                {galleryImages.map((image, index) => (
                  <div className="gallery-item" key={index}>

                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                    />

                    <div className="gallery-overlay">
                      <span>♡</span>
                    </div>

                  </div>
                ))}

              </div>

            </section>

            {/* تأكيد الحضور */}

            <section className="rsvp-section">

              <div className="section-ornament">✦</div>

              <h2>هل ستشاركوننا فرحتنا؟</h2>

              <p>
                يسعدنا معرفة حضوركم ومشاركتكم فرحتنا
              </p>

              <input
                type="text"
                className="guest-name-input"
                placeholder="اكتب اسمك هنا"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />

              <div className="rsvp-buttons">

                <button
                  className="confirm-button"
                  onClick={confirmAttendance}
                >
                  ✓ أؤكد حضوري
                </button>

                <button
                  className="decline-button"
                  onClick={declineAttendance}
                >
                  ✕ أعتذر عن الحضور
                </button>

              </div>

            </section>

            {/* رسائل التهنئة */}

            <section className="greeting-section">

              <div className="section-ornament">♡</div>

              <h2>اكتب رسالتك للعروسين</h2>

              <p>
                اكتب كلماتك وتهنئتك بطريقتك الخاصة ❤️
              </p>

              <input
                type="text"
                className="guest-name-input"
                placeholder="اكتب اسمك"
                value={greetingName}
                onChange={(e) => setGreetingName(e.target.value)}
              />

              <textarea
                className="greeting-input"
                placeholder="اكتب رسالتك هنا بطريقتك..."
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                rows="6"
              />

              <button
                className="greeting-button"
                onClick={sendGreeting}
              >
                💌 إرسال رسالتي للعروسين
              </button>

            </section>

            <p className="closing">
              حضوركم يزيد فرحتنا جمالاً
            </p>

            <button
              className="back-button"
              onClick={closeInvitation}
            >
              العودة للظرف
            </button>

          </section>

        )}

        {/* توقيع المصممة */}

        <footer>
          DESIGNED BY YOSRA ♡
        </footer>

      </div>
    </main>
  );
}

export default App;