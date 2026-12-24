/* ═══════════════════════════════════════════════════════════════
   YELLOWTECH & ICT CENTER / MJ GLOBAL TECHNOLOGY, JEGA (2nd Branch)
   Official Branded PDF Document Generator (jsPDF)
   Generates:
   1. Registration Acknowledgement PDF (Training & SIWES)
   2. Official Training Approval / Admission Letter PDF
   3. Official SIWES Acceptance Letter PDF
   All student downloads are strictly locked until Admin approves.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  function requireJsPdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      alert('PDF library is still loading. Please check your internet connection and try again.');
      return null;
    }
    return window.jspdf.jsPDF;
  }

  function isApproved(stu, allowAdminOverride) {
    if (allowAdminOverride) return true;
    return Boolean(stu && (stu.status === 'active' || stu.status === 'completed'));
  }

  function fmt(d) {
    return window.YT ? window.YT.fmtDate(d) : (d || '—');
  }

  function safe(v, fallback = '—') {
    const s = String(v == null ? '' : v).trim();
    return s || fallback;
  }

  function drawLetterhead(doc, titleText, subtitleText, stu) {
    const W = doc.internal.pageSize.getWidth();
    const b = window.YELLOWTECH_CONFIG.brand;

    // Top dark header band
    doc.setFillColor(11, 13, 17);
    doc.rect(0, 0, W, 38, 'F');
    // Gold accent stripe
    doc.setFillColor(245, 184, 0);
    doc.rect(0, 38, W, 2.8, 'F');

    // Gold emblem circle "YT"
    doc.setFillColor(245, 184, 0);
    doc.circle(22, 19, 10, 'F');
    doc.setTextColor(11, 13, 17);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('YT', 22, 22.8, { align: 'center' });

    // Brand text
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('YELLOWTECH & ICT CENTER', 37, 15.5);

    doc.setTextColor(245, 184, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('SECOND BRANCH: MJ GLOBAL TECHNOLOGY, JEGA', 37, 21.5);

    doc.setTextColor(210, 214, 220);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.text(`${b.address}`, 37, 27);
    doc.text(`Tel/WhatsApp: ${b.phone}   |   Email: ${b.email}`, 37, 32);

    // Subtle page border
    doc.setDrawColor(230, 226, 214);
    doc.setLineWidth(0.5);
    doc.rect(8, 45, W - 16, 244);

    // Title block
    doc.setTextColor(11, 13, 17);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(titleText.toUpperCase(), W / 2, 54, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 106, 118);
    doc.text(subtitleText, W / 2, 59.5, { align: 'center' });

    // Ref & date strip
    doc.setFillColor(247, 245, 239);
    doc.rect(14, 64, W - 28, 12, 'F');
    doc.setDrawColor(245, 184, 0);
    doc.setLineWidth(0.6);
    doc.line(14, 64, 14, 76);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(11, 13, 17);
    doc.text(`REF NO: ${safe(stu.refCode)}`, 18, 69.2);
    doc.text(`STATUS: ${safe(stu.status, 'PENDING').toUpperCase()}`, 18, 73.8);

    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    doc.text(`DATE ISSUED: ${today}`, W - 18, 69.2, { align: 'right' });
    doc.text(`APPROVED: ${fmt(stu.approvedAt)}`, W - 18, 73.8, { align: 'right' });

    // Embed student passport photo if present
    if (stu.photoDataUrl && String(stu.photoDataUrl).startsWith('data:image/')) {
      try {
        doc.setDrawColor(245, 184, 0);
        doc.setLineWidth(0.8);
        doc.rect(W - 43, 81, 29, 32);
        const imgType = stu.photoDataUrl.includes('image/png') ? 'PNG' : 'JPEG';
        doc.addImage(stu.photoDataUrl, imgType, W - 42, 82, 27, 30);
      } catch (e) {
        console.warn('Could not embed photo in PDF:', e);
      }
    }
  }

  function drawRow(doc, label, value, x, y, maxW) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.setTextColor(95, 100, 110);
    doc.text(label, x, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(17, 19, 24);
    const lines = doc.splitTextToSize(safe(value), maxW);
    doc.text(lines, x + 46, y);
    return y + Math.max(6.2, lines.length * 4.5 + 1.5);
  }

  function drawSignatures(doc, y) {
    const W = doc.internal.pageSize.getWidth();
    const safeY = Math.min(Math.max(y, 212), 248);

    // Non-refundable policy footer notice
    doc.setFillColor(255, 248, 225);
    doc.rect(14, safeY - 12, W - 28, 9, 'F');
    doc.setTextColor(124, 90, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.text('IMPORTANT: Training & SIWES are strictly PHYSICAL/ON-SITE. All fees paid are NON-REFUNDABLE.', W / 2, safeY - 6.3, { align: 'center' });

    // Left signature — Ibrahim Nasir
    doc.setDrawColor(11, 13, 17);
    doc.setLineWidth(0.4);
    doc.line(20, safeY + 14, 88, safeY + 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(11, 13, 17);
    doc.text('IBRAHIM NASIR', 54, safeY + 19, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(90, 96, 106);
    doc.text('Manager & Lead Instructor (Yellowtech)', 54, safeY + 23.5, { align: 'center' });
    doc.text('CEO, MJ GLOBAL TECHNOLOGY, JEGA (2nd Branch)', 54, safeY + 27.5, { align: 'center' });

    // Right signature — Dr. Mudassir Nasir
    doc.line(W - 88, safeY + 14, W - 20, safeY + 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(11, 13, 17);
    doc.text('DR. MUDASSIR NASIR', W - 54, safeY + 19, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(90, 96, 106);
    doc.text('Founder, CEO & Owner', W - 54, safeY + 23.5, { align: 'center' });
    doc.text('YELLOWTECH & ICT CENTER, JEGA', W - 54, safeY + 27.5, { align: 'center' });

    // Stamp seal
    doc.setDrawColor(245, 184, 0);
    doc.setLineWidth(0.7);
    doc.circle(W / 2, safeY + 15, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(184, 134, 11);
    doc.text('OFFICIAL', W / 2, safeY + 13.5, { align: 'center' });
    doc.text('APPROVED', W / 2, safeY + 17.5, { align: 'center' });

    // Bottom bar
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(130, 134, 142);
    doc.text('Electronically generated by YELLOWTECH & ICT CENTER Portal · Verify using Reference Number at Ginga Plaza, Sabongari, Jega.', W / 2, 285, { align: 'center' });
  }

  /* ── 1. REGISTRATION ACKNOWLEDGEMENT PDF ─────────────────── */
  function downloadAcknowledgementPDF(stu, allowAdminOverride) {
    if (!isApproved(stu, allowAdminOverride)) {
      alert('Acknowledgement PDF is only available after Admin approves your enrollment.');
      return;
    }
    const JsPDF = requireJsPdf();
    if (!JsPDF) return;
    const doc = new JsPDF('p', 'mm', 'a4');
    const isSiwes = stu.studentType === 'siwes';

    drawLetterhead(
      doc,
      'Registration Acknowledgement Slip',
      isSiwes ? 'SIWES Industrial Training Registration Record' : 'Physical ICT Training Registration Record',
      stu
    );

    let y = 84;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(184, 134, 11);
    doc.text('A. APPLICANT DETAILS', 16, y);
    y += 6.5;

    const infoW = stu.photoDataUrl ? 92 : 128;
    y = drawRow(doc, 'Full Name:', stu.name, 16, y, infoW);
    y = drawRow(doc, 'Category:', isSiwes ? 'SIWES Student (Attachment)' : 'Training Student (Physical)', 16, y, infoW);
    y = drawRow(doc, 'Program / Track:', isSiwes ? 'SIWES Industrial Training (No Term Course)' : stu.program, 16, y, infoW);
    y = drawRow(doc, 'Email Address:', stu.email, 16, y, infoW);
    y = drawRow(doc, 'Phone / WhatsApp:', stu.phone, 16, y, infoW);
    y = drawRow(doc, 'Gender / DOB:', `${safe(stu.personal?.gender)} / ${safe(stu.personal?.dob)}`, 16, y, infoW);
    y = drawRow(doc, 'Address / State:', `${safe(stu.personal?.address || stu.location)} (${safe(stu.personal?.state, 'Kebbi')})`, 16, y, 128);

    if (isSiwes && stu.siwes) {
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(184, 134, 11);
      doc.text('B. SIWES INSTITUTION DETAILS', 16, y);
      y += 6.5;
      y = drawRow(doc, 'Institution:', stu.siwes.institution, 16, y, 128);
      y = drawRow(doc, 'Department:', stu.siwes.department, 16, y, 128);
      y = drawRow(doc, 'Matric No. / Level:', `${safe(stu.siwes.matricNo)}  |  ${safe(stu.siwes.level)}`, 16, y, 128);
      y = drawRow(doc, 'Duration / Dates:', `${safe(stu.siwes.duration)}  (${safe(stu.siwes.startDate)} to ${safe(stu.siwes.endDate)})`, 16, y, 128);
    }

    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(184, 134, 11);
    doc.text(isSiwes ? 'C. PAYMENT & REFEREE DETAILS' : 'B. PAYMENT & REFEREE DETAILS', 16, y);
    y += 6.5;
    y = drawRow(doc, 'Payment Account:', 'OPAY · 8032744666 · MJ GLOBAL TECHNOLOGY, JEGA', 16, y, 128);
    y = drawRow(doc, 'Fee / Reference:', `${safe(stu.amount, isSiwes ? '₦10,000' : 'Per Course')}  |  Ref: ${safe(stu.paymentRef)}`, 16, y, 128);
    y = drawRow(doc, 'Payment Status:', stu.paymentConfirmed ? 'CONFIRMED / VERIFIED (Non-Refundable)' : 'Pending Verification (Non-Refundable)', 16, y, 128);
    y = drawRow(doc, 'Next of Kin:', `${safe(stu.nextOfKin?.name)} (${safe(stu.nextOfKin?.relationship)}) — ${safe(stu.nextOfKin?.phone)}`, 16, y, 128);
    y = drawRow(doc, 'Referee:', `${safe(stu.referee?.name)} (${safe(stu.referee?.organization || stu.referee?.relationship)}) — ${safe(stu.referee?.phone)}`, 16, y, 128);

    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(80, 86, 96);
    const note = 'This slip officially acknowledges that the above applicant has been registered and approved at YELLOWTECH & ICT CENTER (2nd Branch: MJ GLOBAL TECHNOLOGY, JEGA). All training and SIWES sessions hold physically at Ginga Plaza, Sabongari, Jega. Fees paid are strictly non-refundable.';
    doc.text(doc.splitTextToSize(note, 178), 16, y);

    drawSignatures(doc, y + 26);
    doc.save(`${safe(stu.refCode, 'YT-ACK')}-Acknowledgement.pdf`);
  }

  /* ── 2. OFFICIAL TRAINING APPROVAL / ADMISSION LETTER PDF ── */
  function downloadApprovalLetterPDF(stu, allowAdminOverride) {
    if (!isApproved(stu, allowAdminOverride)) {
      alert('Approval Letter PDF is only available after Admin approves your enrollment.');
      return;
    }
    const JsPDF = requireJsPdf();
    if (!JsPDF) return;
    const doc = new JsPDF('p', 'mm', 'a4');
    const course = (window.YELLOWTECH_CONFIG.courses || []).find((c) => c.name === stu.program);

    drawLetterhead(
      doc,
      'Letter of Admission & Approval',
      'Official Approval for Physical ICT Training',
      stu
    );

    let y = 86;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 19, 24);
    doc.text(`Dear ${safe(stu.name)},`, 16, y);
    y += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text('RE: OFFICIAL APPROVAL & ADMISSION INTO ICT TRAINING PROGRAM', 16, y);
    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.6);
    doc.setTextColor(40, 44, 52);
    const body1 = `We are pleased to inform you that your application to study at YELLOWTECH & ICT CENTER (Second Branch: MJ GLOBAL TECHNOLOGY, JEGA) has been reviewed and OFFICIALLY APPROVED.`;
    const b1Lines = doc.splitTextToSize(body1, stu.photoDataUrl ? 140 : 178);
    doc.text(b1Lines, 16, y);
    y += b1Lines.length * 5.2 + 5;

    doc.setFillColor(247, 245, 239);
    doc.rect(16, y, 178, 36, 'F');
    let sy = y + 7;
    sy = drawRow(doc, 'Approved Program:', stu.program, 20, sy, 120);
    sy = drawRow(doc, 'Duration / Fee:', `${course ? course.duration : 'As scheduled'}  |  ${safe(stu.amount, course ? course.fee : '—')} (Non-Refundable)`, 20, sy, 120);
    sy = drawRow(doc, 'Mode of Training:', 'PHYSICAL / ON-SITE ONLY', 20, sy, 120);
    sy = drawRow(doc, 'Training Venue:', 'Ginga Plaza, Sabongari, Jega, Kebbi State', 20, sy, 120);
    sy = drawRow(doc, 'Payment Status:', stu.paymentConfirmed ? 'Verified (OPAY 8032744666)' : 'Approved — Complete/Verify Transfer', 20, sy, 120);
    y += 43;

    const terms = [
      '1. Attendance & Conduct: Training is conducted physically on-site. You are expected to attend scheduled practical sessions punctually and follow center lab rules.',
      '2. Non-Refundable Fee Policy: Please note that all tuition and training fees paid to MJ GLOBAL TECHNOLOGY, JEGA (OPAY: 8032744666) are strictly non-refundable.',
      '3. Profile & Verification: Ensure your passport photo, personal data, and referee details remain up to date in your Student Dashboard.',
      '4. Certification: Upon successful completion of all required modules and practical assessment, you will be issued a recognized certificate.'
    ];
    doc.setFontSize(9.2);
    terms.forEach((t) => {
      const ls = doc.splitTextToSize(t, 178);
      doc.text(ls, 16, y);
      y += ls.length * 4.8 + 3;
    });

    doc.text('We congratulate you and look forward to welcoming you at our center.', 16, y + 3);
    drawSignatures(doc, y + 22);
    doc.save(`${safe(stu.refCode, 'YT-APPROVAL')}-Approval-Letter.pdf`);
  }

  /* ── 3. OFFICIAL SIWES ACCEPTANCE LETTER PDF ─────────────── */
  function downloadSiwesAcceptancePDF(stu, allowAdminOverride) {
    if (!isApproved(stu, allowAdminOverride)) {
      alert('SIWES Acceptance Letter PDF is locked until Admin approves your SIWES application.');
      return;
    }
    const JsPDF = requireJsPdf();
    if (!JsPDF) return;
    const doc = new JsPDF('p', 'mm', 'a4');
    const sw = stu.siwes || {};

    drawLetterhead(
      doc,
      'SIWES Acceptance Letter',
      'Students Industrial Work Experience Scheme — Official Placement Confirmation',
      stu
    );

    let y = 85;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 19, 24);
    doc.text('TO:', 16, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.text('The Head of Department / SIWES Coordinator,', 16, y); y += 5;
    doc.text(safe(sw.department, 'Department of Computer Science / ICT') + ',', 16, y); y += 5;
    doc.text(safe(sw.institution, 'Student Institution') + '.', 16, y); y += 9;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.text(`RE: ACCEPTANCE OF ${safe(stu.name).toUpperCase()} FOR SIWES INDUSTRIAL TRAINING`, 16, y);
    y += 7.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.4);
    doc.setTextColor(38, 42, 50);
    const intro = `I am writing to formally confirm that ${safe(stu.name)} (Matric No: ${safe(sw.matricNo)}, Level: ${safe(sw.level)}) of ${safe(sw.institution)} has been ACCEPTED to undertake the Students Industrial Work Experience Scheme (SIWES) at YELLOWTECH & ICT CENTER (Second Branch: MJ GLOBAL TECHNOLOGY, JEGA).`;
    const iLines = doc.splitTextToSize(intro, stu.photoDataUrl ? 140 : 178);
    doc.text(iLines, 16, y);
    y += iLines.length * 5 + 5;

    doc.setFillColor(247, 245, 239);
    doc.rect(16, y, 178, 39, 'F');
    let sy = y + 6.8;
    sy = drawRow(doc, 'Student Name:', stu.name, 20, sy, 120);
    sy = drawRow(doc, 'Matric No. / Level:', `${safe(sw.matricNo)}   |   ${safe(sw.level)}`, 20, sy, 120);
    sy = drawRow(doc, 'Department:', sw.department, 20, sy, 120);
    sy = drawRow(doc, 'SIWES Duration:', `${safe(sw.duration)}  (${safe(sw.startDate)} to ${safe(sw.endDate)})`, 20, sy, 120);
    sy = drawRow(doc, 'Assigned Unit:', safe(sw.unit, 'General ICT & Technical Operations'), 20, sy, 120);
    sy = drawRow(doc, 'Attachment Fee:', `₦10,000 (Non-Refundable) — ${stu.paymentConfirmed ? 'Verified' : 'Pending Check'}`, 20, sy, 120);
    y += 45;

    const obligations = [
      'Placement Terms & Requirements Before SIWES Completion:',
      '• Attendance: Training is strictly PHYSICAL/ON-SITE at Ginga Plaza, Sabongari, Jega, Kebbi State.',
      '• Documentation: The student must submit their school introductory letter and official SIWES logbook physically upon resumption.',
      '• Supervision & Logbook: Daily logbook entries, assigned practical ICT projects, and weekly reviews must be completed before final stamping and signing.',
      '• Fee Policy: The ₦10,000 SIWES registration fee paid to OPAY (8032744666 — MJ GLOBAL TECHNOLOGY, JEGA) is strictly non-refundable.',
      '• Clearance: Official SIWES clearance and logbook endorsement will be issued only after satisfactory physical attendance and project completion.'
    ];
    doc.setFontSize(8.9);
    obligations.forEach((line, idx) => {
      doc.setFont('helvetica', idx === 0 ? 'bold' : 'normal');
      const ls = doc.splitTextToSize(line, 178);
      doc.text(ls, 16, y);
      y += ls.length * 4.5 + 2.2;
    });

    drawSignatures(doc, y + 18);
    doc.save(`${safe(stu.refCode, 'YT-SIWES')}-Acceptance-Letter.pdf`);
  }

  window.YTPDF = {
    downloadAcknowledgementPDF,
    downloadApprovalLetterPDF,
    downloadSiwesAcceptancePDF
  };
})();
