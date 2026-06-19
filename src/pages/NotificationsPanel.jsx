import React from 'react';

// Auto-generated from the original prototype board.
// Markup is kept as raw HTML (with the original CSS classes) so the
// pixel-accurate design from the prototype is preserved exactly.
const html = `<div class="frame desktop" data-name="Notifications Panel" style="width:560px;">
        <div style="padding:20px 24px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;">
          <div style="font-family:var(--font-display);font-weight:700;font-size:17px;">Notifications <span style="background:var(--brand);color:#fff;font-size:11px;padding:3px 9px;border-radius:999px;margin-left:8px;">4 new</span></div>
          <div style="font-size:12px;color:var(--brand);font-weight:700;">Mark all read</div>
        </div>
        <div>
          <div style="display:flex;gap:14px;padding:16px;border-bottom:1px solid var(--line);background:#f7f6ff;">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--green-soft);display:flex;align-items:center;justify-content:center;font-size:18px;flex:none;">✅</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:700;">Proposal approved by Mr. Asif Haroon</div><div style="font-size:12px;color:var(--muted);margin-top:2px;">Your FYP proposal has been approved. Milestones are now active.</div><div style="font-size:11px;color:var(--brand-dark);margin-top:4px;font-weight:600;">2 hours ago</div></div>
            <div style="width:8px;height:8px;border-radius:50%;background:var(--brand);margin-top:6px;flex:none;"></div>
          </div>
          <div style="display:flex;gap:14px;padding:16px;border-bottom:1px solid var(--line);background:#f7f6ff;">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--yellow-soft);display:flex;align-items:center;justify-content:center;font-size:18px;flex:none;">⏰</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:700;">Milestone deadline in 5 days</div><div style="font-size:12px;color:var(--muted);margin-top:2px;">SRS Document v2 is due on June 20, 2026. Upload your deliverable before the deadline.</div><div style="font-size:11px;color:var(--yellow);margin-top:4px;font-weight:600;">3 hours ago</div></div>
            <div style="width:8px;height:8px;border-radius:50%;background:var(--brand);margin-top:6px;flex:none;"></div>
          </div>
          <div style="display:flex;gap:14px;padding:16px;border-bottom:1px solid var(--line);background:#f7f6ff;">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--brand-soft);display:flex;align-items:center;justify-content:center;font-size:18px;flex:none;">📌</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:700;">New milestone added</div><div style="font-size:12px;color:var(--muted);margin-top:2px;">Mr. Asif Haroon added "SDS &amp; UI Prototypes" with a June 20 deadline.</div><div style="font-size:11px;color:var(--brand-dark);margin-top:4px;font-weight:600;">1 day ago</div></div>
            <div style="width:8px;height:8px;border-radius:50%;background:var(--brand);margin-top:6px;flex:none;"></div>
          </div>
          <div style="display:flex;gap:14px;padding:16px;border-bottom:1px solid var(--line);background:#f7f6ff;">
            <div style="width:38px;height:38px;border-radius:10px;background:var(--accent-soft);display:flex;align-items:center;justify-content:center;font-size:18px;flex:none;">💬</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:700;">Chatbot: SRS checklist ready</div><div style="font-size:12px;color:var(--muted);margin-top:2px;">Your requested SRS checklist template has been prepared by the AI assistant.</div><div style="font-size:11px;color:var(--accent);margin-top:4px;font-weight:600;">2 days ago</div></div>
            <div style="width:8px;height:8px;border-radius:50%;background:var(--brand);margin-top:6px;flex:none;"></div>
          </div>
          <div style="display:flex;gap:14px;padding:16px;border-bottom:1px solid var(--line);">
            <div style="width:38px;height:38px;border-radius:10px;background:#f4f4f8;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none;">📄</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:600;color:var(--muted);">Proposal submitted successfully</div><div style="font-size:12px;color:var(--muted);margin-top:2px;">Your proposal has been sent to Mr. Asif Haroon for review.</div><div style="font-size:11px;color:var(--muted);margin-top:4px;">4 days ago</div></div>
          </div>
          <div style="display:flex;gap:14px;padding:16px;">
            <div style="width:38px;height:38px;border-radius:10px;background:#f4f4f8;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none;">🎓</div>
            <div style="flex:1;"><div style="font-size:13px;font-weight:600;color:var(--muted);">Account verified</div><div style="font-size:12px;color:var(--muted);margin-top:2px;">Your UCP student email has been verified. Welcome to AdvisorMatch AI!</div><div style="font-size:11px;color:var(--muted);margin-top:4px;">6 days ago</div></div>
          </div>
        </div>
      </div>`;

export default function NotificationsPanel() {
  return (
    <div className="proto-page" dangerouslySetInnerHTML={{ __html: html }} />
  );
}
