import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";

export const BookValentine = () => {
  const [page, setPage] = useState(0);
  const [yesClicked, setYesClicked] = useState(false);

  // No button escape logic
  const [noPos, setNoPos] = useState({ top: 0, left: 0 });
  const [noEscapeCount, setNoEscapeCount] = useState(0);
  const [direction, setDirection] = useState(1);

  // window size for confetti
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const reminderCards = [
    "You don’t need to have everything figured out.",
    "You’re doing better than you think.",
    "Bad days don’t mean a bad life.",
    "Even if you feel stuck… you’re still moving.",
    "You’re allowed to rest without feeling guilty.",
    "I’m proud of you for still trying.",
  ];

  const funnyPhotos = [
    "/assets/photos/funny/funny1.jpeg",
    "/assets/photos/funny/funny2.jpeg",
    "/assets/photos/funny/funny3.jpeg",
    "/assets/photos/funny/funny4.jpeg",
  ];

  //   const nextPage = () => setPage((prev) => Math.min(prev + 1, pages.length - 1));
  //   const prevPage = () => setPage((prev) => Math.max(prev - 1, 0));

  const nextPage = () => {
    setDirection(1);
    setPage((prev) => Math.min(prev + 1, pages.length - 1));
  };

  const prevPage = () => {
    setDirection(-1);
    setPage((prev) => Math.max(prev - 1, 0));
  };

  const moveNoButton = () => {
    if (noEscapeCount >= 2) return;

    setNoEscapeCount((prev) => prev + 1);

    const randomTop = Math.floor(Math.random() * 160) - 80;
    const randomLeft = Math.floor(Math.random() * 200) - 100;

    setNoPos({ top: randomTop, left: randomLeft });
  };

  const handleNoClick = () => {
    setPage(6); // sorry page
  };

  const pageVariants = {
  enter: (direction) => ({
    rotateY: direction > 0 ? 90 : -90,
    opacity: 0,
    scale: 0.98,
    transformOrigin: direction > 0 ? "left center" : "right center",
  }),

  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },

  exit: (direction) => ({
    rotateY: direction > 0 ? -90 : 90,
    opacity: 0,
    scale: 0.98,
    transformOrigin: direction > 0 ? "right center" : "left center",
  }),
};


  const pages = [
    {
      title: "Our Story 📖",
      subtitle:
        "A little book of moments… and a reminder that you mean a lot to me.",
      content: (
        <div style={styles.centerText}>
          <p style={styles.paragraph}>This is not just a valentine website.</p>
          <p style={styles.paragraph}>
            It’s a small reminder that even when life feels heavy…
            <br />
            you’re still someone worth loving, choosing, and supporting.
          </p>
        </div>
      ),
    },

    {
      title: "Chapter 1 — The Start ✨",
      subtitle: "The day my life started getting brighter.",
      content: (
        <div>
          <p style={styles.paragraph}>
            I still remember the way things felt at the beginning.
          </p>
          <p style={styles.paragraph}>
            It wasn’t perfect, but it was real… and somehow it became something
            I didn’t want to lose.
          </p>

          <img src="/assets/photos/olds/olds.png" alt="memory" style={styles.photoWide} />
        </div>
      ),
    },

    {
      title: "Chapter 2 — My Favorite Person ❤️",
      subtitle: "Somehow… you became home.",
      content: (
        <div>
          <p style={styles.paragraph}>
            You became that person I want to tell everything to.
          </p>
          <p style={styles.paragraph}>
            Even the small things. Even the stupid things.
          </p>

          <p style={styles.paragraph}>And honestly… I still choose you.</p>
        </div>
      ),
    },

    {
      title: "Proud of You 🌙",
      subtitle: "I see you trying. I see you fighting.",
      content: (
        <div>
          <p style={styles.paragraph}>
            I know your studies are hard right now.
          </p>
          <p style={styles.paragraph}>
            I know family pressure and life struggles can feel like too much.
          </p>

          <div style={styles.quoteBox}>
            <p style={styles.quoteText}>
              But I need you to know something:
              <br />
              I’m proud of you.
            </p>
            <p style={styles.quoteText}>
              Not because everything is perfect…
              <br />
              but because you’re still standing.
            </p>
          </div>

          <img
            src="/assets/photos/proud/proud.jpg"
            alt="support"
            style={styles.photoWide}
          />
        </div>
      ),
    },

    {
      title: "Little Reminders 💌",
      subtitle: "Swipe these in your mind whenever life gets loud.",
      content: (
        <div style={styles.reminderGrid}>
          {reminderCards.map((text, idx) => (
            <div key={idx} style={styles.reminderCard}>
              <p style={styles.reminderText}>{text}</p>
            </div>
          ))}
        </div>
      ),
    },

    {
      title: "Future Vision ✨",
      subtitle: "This phase is not forever.",
      content: (
        <div>
          <p style={styles.paragraph}>
            One day you’ll look back at this version of yourself…
          </p>

          <div style={styles.quoteBox}>
            <p style={styles.quoteText}>
              and realize:
              <br />
              you survived what you thought would break you.
            </p>
          </div>

          <p style={styles.paragraph}>
            And you’ll be proud of yourself.
            <br />I already am.
          </p>

          {/* <video src="/videos/video1.mp4" controls style={styles.video} /> */}
        </div>
      ),
    },

    {
      title: "Hey… I’m Sorry 🥺",
      subtitle: "If you’re angry, you have every right to be.",
      content: (
        <div>
          <p style={styles.paragraph}>
            I know things haven’t been easy between us.
          </p>
          <p style={styles.paragraph}>
            And I know you’re carrying a lot already.
          </p>

          <div style={styles.quoteBox}>
            <p style={styles.quoteText}>
              I don’t want to add to your pain.
              <br />I want to be your peace.
            </p>
          </div>

          <div style={styles.breakBox}>
            <h3 style={styles.breakTitle}>Take a breath 🌿</h3>
            <p style={styles.breakText}>
              If you're angry, it’s okay.
              <br />
              Just breathe out slowly…
            </p>
            <p style={styles.breakText}>
              And look at everything with a calm heart.
              <br />
              Then decide.
            </p>
          </div>

          <button style={styles.softButton} onClick={() => setPage(7)}>
            Okay… continue 💌
          </button>
        </div>
      ),
    },

    {
      title: "Inside Joke Mode 🤡",
      subtitle: "Proof you’re chaos… and I love it.",
      content: (
        <div>
          <p style={styles.paragraph}>
            Life is stressful… so here’s a page dedicated to pure stupidity 😭
          </p>

          <div style={styles.photoGrid}>
            {funnyPhotos.map((src, i) => (
              <img key={i} src={src} alt="funny" style={styles.photo} />
            ))}
            <video src="/assets/videos/video2.mp4" autoPlay muted playsInline loop style={styles.video} />
            <video src="/assets/videos/video3.mp4" autoPlay muted playsInline loop style={styles.video} />
          </div>

          <p style={styles.funCaption}>
            Yes, I saved these. No, I’m not deleting them 😌
          </p>
        </div>
      ),
    },

    {
      title: "The Question 💌",
      subtitle: "Okay… one last thing.",
      content: (
        <div style={{ textAlign: "center" }}>
          <h2 style={styles.question}>Will you be my Valentine?</h2>

          <div style={styles.buttonRow}>
            <button
              style={styles.yesButton}
              onClick={() => setYesClicked(true)}
            >
              Yes 💖
            </button>

            <button
              style={{
                ...styles.noButton,
                transform: `translate(${noPos.left}px, ${noPos.top}px)`,
              }}
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={noEscapeCount >= 2 ? handleNoClick : moveNoButton}
            >
              No 😒
            </button>
          </div>

          <p style={styles.smallHint}>
            (No will stop running after 2 tries 😭)
          </p>
        </div>
      ),
    },
  ];

  if (yesClicked) {
    return (
      <div style={styles.page}>
        <Confetti width={windowSize.width} height={windowSize.height} />

        <div style={styles.book}>
          <div style={styles.pagePaper}>
            <h1 style={styles.bigYes}>YAYYYY 💖</h1>
            <p style={styles.subtitle}>
              You just made me the happiest person alive 🥹
            </p>

            <div style={styles.finalMessage}>
              <p style={styles.finalText}>
                Thank You 🎉 Sunshine 💌
              </p>
              <p style={styles.finalText}>Don't date but atleast meet when you get time 😏🍫</p>
            </div>

            <video src="/assets/videos/video1.mp4" autoPlay muted playsInline loop style={styles.video} />


            {/* <div style={styles.photoGrid}>
              <img src="/assets/photos/photo1.jpeg" alt="memory" style={styles.photo} />
              <img src="/assets/photos/photo1.jpeg" alt="memory" style={styles.photo} />
              <img src="/assets/photos/photo1.jpeg" alt="memory" style={styles.photo} />
            </div> */}

            <p style={styles.pageNumber}>The End ✨</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.book}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
            style={styles.pagePaper}
          >
            <h1 style={styles.title}>{pages[page].title}</h1>
            <p style={styles.subtitle}>{pages[page].subtitle}</p>

            <div style={styles.content}>{pages[page].content}</div>

            <div style={styles.navRow}>
              <button
                style={{
                  ...styles.navButton,
                  opacity: page === 0 ? 0.4 : 1,
                }}
                onClick={prevPage}
                disabled={page === 0}
              >
                ← Previous
              </button>

              <p style={styles.pageNumber}>
                Page {page + 1} / {pages.length}
              </p>

              <button
                style={{
                  ...styles.navButton,
                  opacity: page === pages.length - 1 ? 0.4 : 1,
                }}
                onClick={nextPage}
                disabled={page === pages.length - 1}
              >
                Next →
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    background: "linear-gradient(135deg, #f5f3ef, #ede7f6, #fdf2f8)",
    fontFamily: "'Poppins', system-ui, sans-serif",
  },

  book: {
    width: "100%",
    maxWidth: "720px",
    borderRadius: "30px",
    padding: "14px",
    background: "rgba(255,255,255,0.35)",
    boxShadow: "0px 20px 60px rgba(0,0,0,0.14)",
    border: "1px solid rgba(255,255,255,0.55)",
    backdropFilter: "blur(18px)",

    perspective: "1200px", // ⭐ REQUIRED for 3D flip
  },

  pagePaper: {
    borderRadius: "26px",
    padding: "28px",
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(250,245,235,0.85))",
    border: "1px solid rgba(0,0,0,0.06)",
    boxShadow: "0px 12px 30px rgba(0,0,0,0.12)",

    transformStyle: "preserve-3d", // ⭐ REQUIRED
    transformOrigin: "left center", // ⭐ flip from left side
  },

  title: {
    fontSize: "2rem",
    fontWeight: "900",
    color: "#222",
    marginBottom: "6px",
    textAlign: "center",
  },

  subtitle: {
    fontSize: "1rem",
    color: "#555",
    textAlign: "center",
    marginBottom: "20px",
    lineHeight: "1.6",
  },

  content: {
    marginTop: "8px",
  },

  paragraph: {
    fontSize: "1rem",
    color: "#444",
    lineHeight: "1.75",
    marginBottom: "14px",
  },

  centerText: {
    textAlign: "center",
  },

  quoteBox: {
    marginTop: "18px",
    marginBottom: "18px",
    padding: "16px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.6)",
    border: "1px solid rgba(0,0,0,0.05)",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.06)",
    textAlign: "center",
  },

  quoteText: {
    fontSize: "1rem",
    fontWeight: "700",
    color: "#333",
    lineHeight: "1.6",
    margin: 0,
  },

  reminderGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "12px",
  },

  reminderCard: {
    padding: "14px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.65)",
    border: "1px solid rgba(0,0,0,0.05)",
    boxShadow: "0px 10px 25px rgba(0,0,0,0.06)",
  },

  reminderText: {
    margin: 0,
    fontSize: "0.95rem",
    color: "#444",
    lineHeight: "1.5",
    fontWeight: "600",
  },

  breakBox: {
    marginTop: "18px",
    padding: "16px",
    borderRadius: "22px",
    background: "rgba(255,255,255,0.75)",
    border: "1px solid rgba(0,0,0,0.06)",
    textAlign: "center",
  },

  breakTitle: {
    margin: 0,
    marginBottom: "8px",
    fontSize: "1.2rem",
    fontWeight: "900",
    color: "#222",
  },

  breakText: {
    margin: 0,
    marginBottom: "8px",
    fontSize: "0.95rem",
    color: "#555",
    lineHeight: "1.6",
  },

  softButton: {
    marginTop: "14px",
    width: "100%",
    padding: "12px 18px",
    borderRadius: "18px",
    border: "none",
    cursor: "pointer",
    fontWeight: "800",
    fontSize: "1rem",
    background: "linear-gradient(135deg, #a78bfa, #f472b6)",
    color: "white",
    boxShadow: "0px 12px 30px rgba(0,0,0,0.12)",
  },

  photoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px",
    marginTop: "12px",
  },

  photo: {
    width: "100%",
    height: "130px",
    objectFit: "cover",
    borderRadius: "18px",
    boxShadow: "0px 10px 25px rgba(0,0,0,0.10)",
  },

  photoWide: {
    width: "100%",
    height: "190px",
    objectFit: "cover",
    borderRadius: "20px",
    marginTop: "12px",
    boxShadow: "0px 12px 30px rgba(0,0,0,0.12)",
  },

  video: {
    width: "100%",
    marginTop: "14px",
    borderRadius: "20px",
    boxShadow: "0px 12px 30px rgba(0,0,0,0.12)",
  },

  funCaption: {
    marginTop: "12px",
    fontSize: "0.95rem",
    textAlign: "center",
    color: "#666",
    fontWeight: "600",
  },

  question: {
    fontSize: "1.7rem",
    fontWeight: "900",
    color: "#222",
    marginBottom: "18px",
  },

  buttonRow: {
    display: "flex",
    justifyContent: "center",
    gap: "14px",
    position: "relative",
    flexWrap: "wrap",
  },

  yesButton: {
    padding: "12px 22px",
    borderRadius: "18px",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "900",
    color: "white",
    background: "linear-gradient(135deg, #a78bfa, #f472b6)",
    boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
  },

  noButton: {
    padding: "12px 22px",
    borderRadius: "18px",
    border: "none",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "900",
    color: "#222",
    background: "rgba(0,0,0,0.08)",
    boxShadow: "0px 10px 25px rgba(0,0,0,0.08)",
    transition: "transform 0.25s ease",
    position: "relative",
  },

  smallHint: {
    marginTop: "12px",
    fontSize: "0.85rem",
    color: "#666",
    fontWeight: "600",
  },

  navRow: {
    marginTop: "24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
  },

  navButton: {
    padding: "10px 16px",
    borderRadius: "16px",
    border: "1px solid rgba(0,0,0,0.08)",
    cursor: "pointer",
    fontWeight: "800",
    fontSize: "0.95rem",
    background: "rgba(255,255,255,0.7)",
    color: "#333",
  },

  pageNumber: {
    margin: 0,
    fontSize: "0.9rem",
    fontWeight: "800",
    color: "#666",
  },

  bigYes: {
    fontSize: "2.8rem",
    fontWeight: "900",
    textAlign: "center",
    color: "#7c3aed",
    marginBottom: "14px",
  },

  finalMessage: {
    marginTop: "16px",
    marginBottom: "18px",
    textAlign: "center",
  },

  finalText: {
    fontSize: "1.05rem",
    fontWeight: "700",
    color: "#444",
    marginBottom: "10px",
    lineHeight: "1.6",
  },
};
