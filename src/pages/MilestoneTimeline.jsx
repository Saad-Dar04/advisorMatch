import React from 'react';

// Auto-generated from the original prototype board.
// Markup is kept as raw HTML (with the original CSS classes) so the
// pixel-accurate design from the prototype is preserved exactly.
const html = `<div class="frame desktop" data-name="Milestone Timeline" style="width:680px;">
        <div class="nav" style="padding:16px 28px;">
          <div class="brandname" style="font-size:15px;">Milestones <span style="font-weight:400; color:var(--muted); font-size:12px;">/ AdvisorMatch AI Project</span></div>
          <button class="btn btn-soft" style="padding:8px 14px; font-size:12px;">+ Request milestone</button>
        </div>
        <div style="padding:26px 32px;">
          <div class="timeline">
            <div class="t-item">
              <div class="t-dot done">✓</div>
              <div class="t-card">
                <div class="head"><div class="nm">Idea Defence &amp; Phase I Approval</div><div class="due">Completed · Jan 2026</div></div>
                <div class="desc">Scope approved by Mr. Asif Haroon. Action: strengthen NLP matching section, include mobile architecture.</div>
              </div>
            </div>
            <div class="t-item">
              <div class="t-dot done">✓</div>
              <div class="t-card">
                <div class="head"><div class="nm">Architecture &amp; Auth Design</div><div class="due">Completed · Feb 2026</div></div>
                <div class="desc">Layered microservices architecture finalised. JWT/OAuth2 auth module scaffolded.</div>
              </div>
            </div>
            <div class="t-item">
              <div class="t-dot done">✓</div>
              <div class="t-card">
                <div class="head"><div class="nm">NLP Matching Engine</div><div class="due">Completed · Mar 2026</div></div>
                <div class="desc">BERT + TF-IDF embeddings with cosine similarity ranking, workload balancing added.</div>
              </div>
            </div>
            <div class="t-item">
              <div class="t-dot active">●</div>
              <div class="t-card" style="border-color:var(--brand); background:var(--brand-soft);">
                <div class="head"><div class="nm">SDS &amp; UI/UX Prototypes</div><div class="due alert">Due in 5 days</div></div>
                <div class="desc">Submit SDS document, wireframes, UML diagrams and API contracts for Phase II review.</div>
              </div>
            </div>
            <div class="t-item">
              <div class="t-dot future">4</div>
              <div class="t-card">
                <div class="head"><div class="nm">Proposal &amp; Milestone Workflow</div><div class="due">Sprint 3 · Apr 2026</div></div>
                <div class="desc">Document upload via S3, advisor review/approval flow, notification triggers.</div>
              </div>
            </div>
            <div class="t-item">
              <div class="t-dot future">5</div>
              <div class="t-card">
                <div class="head"><div class="nm">Chatbot, Notifications &amp; Mobile</div><div class="due">Sprint 4 · May 2026</div></div>
                <div class="desc">15+ intent chatbot, FCM push notifications, React Native screens, ratings system.</div>
              </div>
            </div>
          </div>
        </div>
      </div>`;

export default function MilestoneTimeline() {
  return (
    <div className="proto-page" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
