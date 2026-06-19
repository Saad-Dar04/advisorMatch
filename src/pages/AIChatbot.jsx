import React from 'react';

// Auto-generated from the original prototype board.
// Markup is kept as raw HTML (with the original CSS classes) so the
// pixel-accurate design from the prototype is preserved exactly.
const html = `<div class="frame desktop" data-name="AI Chatbot" style="width:420px;">
        <div class="chat-window">
          <div class="chat-head">
            <div class="ic">🤖</div>
            <div>
              <div class="nm">AdvisorMatch Assistant</div>
              <div class="status">● Online · Academic guidance</div>
            </div>
          </div>
          <div class="chat-body">
            <div class="msg bot">Hi Nawal! 👋 I can help with proposal formats, deadlines, advisor info or milestone questions. What do you need?</div>
            <div class="msg user">When is my SRS document due?</div>
            <div class="msg bot">Your <b>SRS Document v2</b> is due in <b>5 days</b>. I've scheduled a reminder 48 hours before the deadline. Want tips on the SRS structure?</div>
            <div class="msg user">Yes please</div>
            <div class="msg bot">Sure — a strong SRS usually covers: functional &amp; non-functional requirements, use cases, data flow diagrams, and constraints. Want a checklist template?</div>
            <div class="msg bot suggestions">
              <div class="suggestion-chip">📄 Send me the SRS checklist</div>
              <div class="suggestion-chip">🧑‍🏫 Show my advisor's office hours</div>
              <div class="suggestion-chip">📌 View all milestones</div>
            </div>
          </div>
          <div class="chat-input">
            <input placeholder="Ask about proposals, deadlines, advisors...">
            <button class="send">➤</button>
          </div>
        </div>
      </div>`;

export default function AIChatbot() {
  return (
    <div className="proto-page" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
