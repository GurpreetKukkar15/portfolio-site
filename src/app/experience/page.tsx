import NavBar           from "@/components/NavBar";
import Footer           from "@/components/Footer";
import ExternshipSection from "@/components/ExternshipSection";
import SkillsSection    from "@/components/SkillsSection";

export default function ExperiencePage() {
  return (
    <>
      <NavBar />

      <main style={{
        maxWidth:      "800px",
        margin:        "0 auto",
        padding:       "0 clamp(20px, 5vw, 56px)",
        paddingTop:    "80px",
        paddingBottom: "80px",
      }}>

        {/* Page intro */}
        <div style={{ paddingTop: "clamp(40px, 6vh, 72px)", marginBottom: "52px" }}>
          <h1 style={{
            fontFamily:    "var(--font-sans)",
            fontSize:      "clamp(32px, 5vw, 48px)",
            fontWeight:    700,
            letterSpacing: "-0.025em",
            color:         "var(--text)",
            marginBottom:  "12px",
          }}>
            Experience
          </h1>
          <p style={{ fontSize: "15px", color: "var(--dim)", maxWidth: "520px", lineHeight: 1.7 }}>
            AI externship at Outamation building production document-intelligence systems,
            and the technical toolkit that got me there.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
          <ExternshipSection />
          <SkillsSection />
        </div>

      </main>

      <Footer />
    </>
  );
}
