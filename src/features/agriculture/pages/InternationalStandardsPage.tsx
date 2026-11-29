import React from "react";
import { PageHero } from "../components/layout";
import UsdaFarmAfricaAccelerator from "../components/UsdaFarmAfricaAccelerator";
import { Globe2, ShieldCheck, TreeDeciduous, ExternalLink, ArrowRight } from "lucide-react";

export default function InternationalStandardsPage() {
  return (
    <>
      <PageHero
        eyebrow="GLOBAL AGRICULTURAL STANDARDS · USDA & FARM AFRICA"
        title="International Agribusiness Standards & Action Hub"
        description="Bridge your agribusiness with world-class frameworks: interactive USDA Good Agricultural Practices (GAP/GHP) audits, Farm Africa Rabobank Acorn carbon credit monetization, USDA AMS grain quality grading, and Village Aggregation Center (VAC) bargaining."
      />
      <section className="section">
        <div className="container">
          <UsdaFarmAfricaAccelerator />

          {/* Quick links to official portals */}
          <div
            style={{
              marginTop: "40px",
              padding: "24px 28px",
              background: "#F8FAFC",
              borderRadius: "20px",
              border: "1.5px solid #E2E8F0",
            }}
          >
            <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0F172A", margin: "0 0 14px" }}>
              Official International Agricultural Portals &amp; Direct Sources
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "16px",
              }}
            >
              <a
                href="https://www.usda.gov/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px",
                  background: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "14px",
                  textDecoration: "none",
                  color: "#0F172A",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 800, color: "#034E32" }}>
                    United States Department of Agriculture
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748B", marginTop: "2px" }}>
                    USDA.gov · Food Safety, FAS &amp; AMS
                  </div>
                </div>
                <ExternalLink size={16} color="#059669" />
              </a>

              <a
                href="https://www.farmafrica.org/our-work/countries-we-work-in/kenya/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px",
                  background: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "14px",
                  textDecoration: "none",
                  color: "#0F172A",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 800, color: "#034E32" }}>
                    Farm Africa Kenya Country Program
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748B", marginTop: "2px" }}>
                    farmafrica.org · Regenerative &amp; ASAL Projects
                  </div>
                </div>
                <ExternalLink size={16} color="#059669" />
              </a>

              <a
                href="https://www.ams.usda.gov/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px",
                  background: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "14px",
                  textDecoration: "none",
                  color: "#0F172A",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 800, color: "#034E32" }}>
                    USDA Agricultural Marketing Service
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748B", marginTop: "2px" }}>
                    Commodity Grading, Harmonized GAP &amp; GHP
                  </div>
                </div>
                <ExternalLink size={16} color="#059669" />
              </a>

              <a
                href="https://www.kephis.go.ke/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px",
                  background: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "14px",
                  textDecoration: "none",
                  color: "#0F172A",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 800, color: "#034E32" }}>
                    KEPHIS Kenya Plant Health
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748B", marginTop: "2px" }}>
                    Phytosanitary Certification &amp; KS-1758 Audits
                  </div>
                </div>
                <ExternalLink size={16} color="#059669" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
