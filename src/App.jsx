// import { useMemo, useState } from "react";
// import Confetti from "react-confetti";

import {BookValentine} from "./BookValentine";

// /** ---------------- COMPONENTS ---------------- */

// function Section({ title, subtitle, children }) {
//   return (
//     <div style={styles.section}>
//       <h2 style={styles.sectionTitle}>{title}</h2>
//       {subtitle && <p style={styles.sectionSubtitle}>{subtitle}</p>}
//       {children}
//     </div>
//   );
// }

// function Timeline({ items }) {
//   return (
//     <div style={styles.timeline}>
//       {items.map((item, idx) => (
//         <div key={idx} style={styles.timelineItem}>
//           <div style={styles.dot}></div>
//           <div style={styles.timelineContent}>
//             <h3 style={styles.timelineDate}>{item.date}</h3>
//             <p style={styles.timelineText}>{item.text}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function ReminderCards({ cards }) {
//   const [active, setActive] = useState(0);

//   const next = () => setActive((prev) => (prev + 1) % cards.length);
//   const prev = () => setActive((prev) => (prev - 1 + cards.length) % cards.length);

//   return (
//     <div style={styles.reminderWrapper}>
//       <div style={styles.reminderCard}>
//         <p style={styles.reminderText}>{cards[active]}</p>
//       </div>

//       <div style={styles.reminderButtons}>
//         <button style={styles.smallButton} onClick={prev}>
//           ←
//         </button>
//         <p style={styles.reminderCount}>
//           {active + 1} / {cards.length}
//         </p>
//         <button style={styles.smallButton} onClick={next}>
//           →
//         </button>
//       </div>
//     </div>
//   );
// }

// function PhotoGrid({ photos }) {
//   return (
//     <div style={styles.photoGrid}>
//       {photos.map((src, i) => (
//         <img key={i} src={src} alt="memory" style={styles.photo} />
//       ))}
//     </div>
//   );
// }

// function SorryModal({ onClose }) {
//   return (
//     <div style={styles.sorryOverlay}>
//       <div style={styles.sorryCard}>
//         <h2 style={styles.sorryTitle}>Hey… I’m sorry 🥺</h2>

//         <p style={styles.sorryText}>
//           I know things have been heavy lately. And I know I may have added to
//           it instead of making it easier.
//         </p>

//         <p style={styles.sorryText}>
//           If you’re angry right now, it’s okay.  
//           But before you decide anything…
//         </p>

//         <div style={styles.breathBox}>
//           <h3 style={styles.breathTitle}>Take a breath with me 🌿</h3>
//           <p style={styles.breathText}>
//             Inhale slowly…  
//             Hold for a second…  
//             Exhale.
//           </p>
//           <p style={styles.breathText}>
//             You’ve been carrying so much.  
//             Don’t decide while your heart feels tired.
//           </p>
//         </div>

//         <p style={styles.sorryText}>
//           Whatever you’re facing — studies, family, life pressure — I genuinely
//           admire you. You’re stronger than you realize.
//         </p>

//         <button style={styles.primaryButton} onClick={onClose}>
//           Okay… continue 💌
//         </button>
//       </div>
//     </div>
//   );
// }

// /** ---------------- MAIN APP ---------------- */

// export default function App() {
//   const [yesClicked, setYesClicked] = useState(false);
//   const [insideJoke, setInsideJoke] = useState(false);

//   const [showSorry, setShowSorry] = useState(false);
//   const [noEscapeCount, setNoEscapeCount] = useState(0);
//   const [noPos, setNoPos] = useState({ top: 0, left: 0 });

//   const journey = useMemo(
//     () => [
//       { date: "✨ First Talk", text: "The day my life started getting better." },
//       { date: "☕ First Meet", text: "I still remember your smile." },
//       { date: "💬 Late Night Chats", text: "We basically became addicted to each other." },
//       { date: "❤️ My Favorite Person", text: "Somehow you became home." },
//     ],
//     []
//   );

//   const jokeJourney = useMemo(
//     () => [
//       { date: "🤡 The Moment I Realized", text: "You're literally chaos but I love it." },
//       { date: "😂 Our Inside Joke", text: "That one moment we still laugh about..." },
//       { date: "📸 Evidence", text: "Yes, I saved the embarrassing photos." },
//     ],
//     []
//   );

//   const reminderCards = useMemo(
//     () => [
//       "You don’t have to do everything alone.",
//       "Even if today is hard, it doesn’t mean your future is.",
//       "You’re doing better than you think.",
//       "It’s okay to feel tired. Just don’t give up.",
//       "Small progress still counts.",
//     ],
//     []
//   );

//   const funnyPhotos = useMemo(
//     () => ["/funny/funny1.jpg", "/funny/funny2.jpg", "/funny/funny3.jpg"],
//     []
//   );

//   const moveNoButton = () => {
//     if (noEscapeCount >= 2) return;

//     setNoEscapeCount((prev) => prev + 1);

//     const randomTop = Math.floor(Math.random() * 160) - 70;
//     const randomLeft = Math.floor(Math.random() * 220) - 100;

//     setNoPos({ top: randomTop, left: randomLeft });
//   };

//   const handleNoClick = () => {
//     if (noEscapeCount < 2) {
//       moveNoButton();
//       return;
//     }
//     setShowSorry(true);
//   };

//   return (
//     <div style={styles.page}>
//       {yesClicked && <Confetti />}

//       {showSorry && <SorryModal onClose={() => setShowSorry(false)} />}

//       {!yesClicked ? (
//         <div style={styles.card}>
//           <div style={styles.header}>
//             <h1 style={styles.title}>Our Journey ✨</h1>
//             <p style={styles.subtitle}>
//               A small reminder of how special you are to me.
//             </p>

//             <button
//               style={{
//                 ...styles.toggleButton,
//                 background: insideJoke
//                   ? "rgba(255,255,255,0.7)"
//                   : "rgba(255,255,255,0.45)",
//               }}
//               onClick={() => setInsideJoke(!insideJoke)}
//             >
//               {insideJoke ? "Inside Joke Mode: ON 🤡" : "Inside Joke Mode 🤡"}
//             </button>
//           </div>

//           <Section
//             title={insideJoke ? "Our Funny Era 😂" : "How It Started"}
//             subtitle={
//               insideJoke
//                 ? "Okay listen... we are actually a comedy show."
//                 : "Some moments stay forever."
//             }
//           >
//             <Timeline items={insideJoke ? jokeJourney : journey} />
//           </Section>

//           {insideJoke && (
//             <Section
//               title="Evidence I Love You 😭"
//               subtitle="Yes, I kept these. No, I’m not deleting them."
//             >
//               <PhotoGrid photos={funnyPhotos} />
//             </Section>
//           )}

//           <Section
//             title="Proud of You 🌿"
//             subtitle="Not because everything is perfect… but because you keep going."
//           >
//             <p style={styles.paragraph}>
//               I know life has been tough — studies, family pressure, overthinking,
//               and days where it feels like too much.
//             </p>

//             <p style={styles.paragraph}>
//               But I notice your effort.  
//               Even when you don’t feel strong… you still show up.
//             </p>

//             <p style={styles.paragraphStrong}>
//               And honestly? That’s something to be proud of.
//             </p>
//           </Section>

//           <Section
//             title="Little Reminders 💭"
//             subtitle="For the days when your mind feels too loud."
//           >
//             <ReminderCards cards={reminderCards} />
//           </Section>

//           <Section
//             title="Future Vision ✨"
//             subtitle="Not fake positivity. Just real hope."
//           >
//             <p style={styles.paragraph}>
//               One day, you’ll look back at this phase and realize something:
//               it didn’t break you.
//             </p>

//             <p style={styles.paragraph}>
//               It shaped you. It trained you. It made you unstoppable.
//             </p>

//             <p style={styles.paragraphStrong}>
//               And I genuinely believe you’re meant for something beautiful.
//             </p>
//           </Section>

//           <div style={styles.questionBox}>
//             <h2 style={styles.question}>So... will you be my Valentine? 💌</h2>

//             <div style={styles.buttonRow}>
//               <button style={styles.yesButton} onClick={() => setYesClicked(true)}>
//                 Yes 💖
//               </button>

//               <button
//                 style={{
//                   ...styles.noButton,
//                   transform: `translate(${noPos.left}px, ${noPos.top}px)`,
//                   transition: "transform 0.25s ease",
//                 }}
//                 onMouseEnter={moveNoButton}
//                 onTouchStart={moveNoButton}
//                 onClick={handleNoClick}
//               >
//                 No 😔
//               </button>
//             </div>

//             {noEscapeCount >= 2 && (
//               <p style={styles.noHint}>
//                 If you’re upset… it’s okay. Tap “No” again.
//               </p>
//             )}
//           </div>
//         </div>
//       ) : (
//         <div style={styles.card}>
//           <h1 style={styles.bigYes}>YAYYYYY 💖</h1>

//           <p style={styles.subtitle}>
//             You just made me the happiest person alive 🥹
//           </p>

//           <div style={styles.finalMessage}>
//             <p style={styles.finalText}>
//               You are officially my Valentine 💌
//             </p>
//             <p style={styles.finalText}>
//               Now we need to plan our date 😏🍫
//             </p>
//           </div>

//           <PhotoGrid photos={["/photos/photo1.jpg", "/photos/photo2.jpg", "/photos/photo3.jpg"]} />

//           <video src="/videos/video1.mp4" controls style={styles.video} />
//         </div>
//       )}
//     </div>
//   );
// }

// /** ---------------- STYLES ---------------- */

// const styles = {
//   page: {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: "18px",
//     background: "linear-gradient(135deg, #f5f3ef, #ede7f6, #fdf2f8)",
//     fontFamily: "'Poppins', system-ui, sans-serif",
//   },

//   card: {
//     width: "100%",
//     maxWidth: "720px",
//     background: "rgba(255,255,255,0.55)",
//     borderRadius: "28px",
//     padding: "26px",
//     boxShadow: "0px 20px 50px rgba(0,0,0,0.12)",
//     backdropFilter: "blur(18px)",
//     border: "1px solid rgba(255,255,255,0.65)",
//     position: "relative",
//     overflow: "hidden",
//   },

//   header: {
//     textAlign: "center",
//     marginBottom: "18px",
//   },

//   title: {
//     fontSize: "2rem",
//     fontWeight: "800",
//     color: "#2b2b2b",
//     marginBottom: "8px",
//   },

//   subtitle: {
//     fontSize: "1rem",
//     color: "#555",
//     lineHeight: "1.5",
//     marginBottom: "14px",
//   },

//   toggleButton: {
//     padding: "10px 16px",
//     borderRadius: "14px",
//     border: "1px solid rgba(0,0,0,0.08)",
//     cursor: "pointer",
//     fontWeight: "600",
//     fontSize: "0.95rem",
//     color: "#333",
//   },

//   section: {
//     marginTop: "18px",
//     padding: "18px",
//     borderRadius: "22px",
//     background: "rgba(255,255,255,0.55)",
//     border: "1px solid rgba(0,0,0,0.05)",
//   },

//   sectionTitle: {
//     fontSize: "1.3rem",
//     fontWeight: "900",
//     color: "#222",
//     marginBottom: "6px",
//   },

//   sectionSubtitle: {
//     fontSize: "0.95rem",
//     color: "#666",
//     marginBottom: "14px",
//     lineHeight: "1.5",
//   },

//   paragraph: {
//     fontSize: "0.98rem",
//     color: "#555",
//     lineHeight: "1.7",
//     marginBottom: "12px",
//   },

//   paragraphStrong: {
//     fontSize: "1rem",
//     fontWeight: "700",
//     color: "#333",
//     lineHeight: "1.7",
//     marginBottom: "0px",
//   },

//   timeline: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "14px",
//   },

//   timelineItem: {
//     display: "flex",
//     gap: "14px",
//     alignItems: "flex-start",
//   },

//   dot: {
//     width: "12px",
//     height: "12px",
//     borderRadius: "50%",
//     background: "linear-gradient(135deg, #c4b5fd, #f9a8d4)",
//     marginTop: "6px",
//     flexShrink: 0,
//   },

//   timelineContent: {
//     background: "rgba(255,255,255,0.65)",
//     padding: "14px 16px",
//     borderRadius: "18px",
//     border: "1px solid rgba(0,0,0,0.05)",
//     width: "100%",
//   },

//   timelineDate: {
//     fontSize: "1rem",
//     fontWeight: "700",
//     color: "#2d2d2d",
//     marginBottom: "6px",
//   },

//   timelineText: {
//     fontSize: "0.95rem",
//     color: "#555",
//     margin: 0,
//     lineHeight: "1.5",
//   },

//   reminderWrapper: {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     gap: "12px",
//   },

//   reminderCard: {
//     width: "100%",
//     padding: "18px",
//     borderRadius: "18px",
//     background: "rgba(255,255,255,0.75)",
//     border: "1px solid rgba(0,0,0,0.05)",
//     textAlign: "center",
//   },

//   reminderText: {
//     fontSize: "1.05rem",
//     fontWeight: "700",
//     color: "#333",
//     lineHeight: "1.6",
//     margin: 0,
//   },

//   reminderButtons: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//   },

//   reminderCount: {
//     fontSize: "0.9rem",
//     color: "#666",
//     margin: 0,
//     fontWeight: "600",
//   },

//   smallButton: {
//     width: "44px",
//     height: "40px",
//     borderRadius: "14px",
//     border: "1px solid rgba(0,0,0,0.08)",
//     background: "rgba(255,255,255,0.7)",
//     cursor: "pointer",
//     fontWeight: "900",
//     fontSize: "1rem",
//   },

//   photoGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(3, 1fr)",
//     gap: "10px",
//   },

//   photo: {
//     width: "100%",
//     height: "115px",
//     objectFit: "cover",
//     borderRadius: "18px",
//     boxShadow: "0px 8px 20px rgba(0,0,0,0.10)",
//   },

//   questionBox: {
//     marginTop: "22px",
//     textAlign: "center",
//     padding: "20px",
//     borderRadius: "22px",
//     background: "rgba(255,255,255,0.55)",
//     border: "1px solid rgba(0,0,0,0.05)",
//     position: "relative",
//     overflow: "visible",
//   },

//   question: {
//     fontSize: "1.6rem",
//     fontWeight: "900",
//     color: "#222",
//     marginBottom: "16px",
//   },

//   buttonRow: {
//     display: "flex",
//     justifyContent: "center",
//     gap: "14px",
//     position: "relative",
//     flexWrap: "wrap",
//   },

//   yesButton: {
//     padding: "12px 22px",
//     borderRadius: "18px",
//     border: "none",
//     cursor: "pointer",
//     fontSize: "1rem",
//     fontWeight: "800",
//     color: "white",
//     background: "linear-gradient(135deg, #a78bfa, #f472b6)",
//     boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
//   },

//   noButton: {
//     padding: "12px 22px",
//     borderRadius: "18px",
//     border: "none",
//     cursor: "pointer",
//     fontSize: "1rem",
//     fontWeight: "800",
//     color: "#222",
//     background: "rgba(0,0,0,0.08)",
//     boxShadow: "0px 10px 25px rgba(0,0,0,0.08)",
//     position: "relative",
//   },

//   noHint: {
//     marginTop: "14px",
//     fontSize: "0.92rem",
//     color: "#666",
//     fontWeight: "600",
//   },

//   bigYes: {
//     fontSize: "2.8rem",
//     fontWeight: "900",
//     textAlign: "center",
//     color: "#7c3aed",
//     marginBottom: "14px",
//   },

//   finalMessage: {
//     marginTop: "16px",
//     marginBottom: "20px",
//     textAlign: "center",
//   },

//   finalText: {
//     fontSize: "1.1rem",
//     fontWeight: "600",
//     color: "#444",
//     marginBottom: "10px",
//   },

//   video: {
//     width: "100%",
//     marginTop: "18px",
//     borderRadius: "22px",
//     boxShadow: "0px 12px 30px rgba(0,0,0,0.12)",
//   },

//   // Sorry modal
//   sorryOverlay: {
//     position: "fixed",
//     inset: 0,
//     background: "rgba(0,0,0,0.35)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: "18px",
//     zIndex: 999,
//   },

//   sorryCard: {
//     width: "100%",
//     maxWidth: "560px",
//     background: "rgba(255,255,255,0.85)",
//     borderRadius: "26px",
//     padding: "22px",
//     backdropFilter: "blur(18px)",
//     border: "1px solid rgba(255,255,255,0.8)",
//     boxShadow: "0px 25px 60px rgba(0,0,0,0.2)",
//     textAlign: "center",
//   },

//   sorryTitle: {
//     fontSize: "1.8rem",
//     fontWeight: "900",
//     color: "#222",
//     marginBottom: "12px",
//   },

//   sorryText: {
//     fontSize: "1rem",
//     color: "#555",
//     lineHeight: "1.7",
//     marginBottom: "12px",
//   },

//   breathBox: {
//     marginTop: "14px",
//     marginBottom: "14px",
//     padding: "16px",
//     borderRadius: "20px",
//     background: "rgba(237, 233, 254, 0.7)",
//     border: "1px solid rgba(0,0,0,0.05)",
//   },

//   breathTitle: {
//     fontSize: "1.1rem",
//     fontWeight: "900",
//     marginBottom: "8px",
//     color: "#333",
//   },

//   breathText: {
//     fontSize: "0.98rem",
//     color: "#555",
//     lineHeight: "1.6",
//     marginBottom: "8px",
//   },

//   primaryButton: {
//     marginTop: "10px",
//     padding: "12px 20px",
//     borderRadius: "18px",
//     border: "none",
//     cursor: "pointer",
//     fontWeight: "800",
//     fontSize: "1rem",
//     background: "linear-gradient(135deg, #a78bfa, #f472b6)",
//     color: "white",
//     boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
//   },
// };
export const App = () => {
  return (
  <BookValentine />
  )
}