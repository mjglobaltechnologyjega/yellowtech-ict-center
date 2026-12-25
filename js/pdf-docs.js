/* ═══════════════════════════════════════════════════════════════
   YELLOWTECH & ICT CENTER / MJ GLOBAL TECHNOLOGY, JEGA (2nd Branch)
   Official Branded PDF Document Generator (jsPDF)
   - Embeds the humanized Yellowtech logo mark (assets/images/brand/logo-mark.png)
   - Shows CEO Dr. Mudassir Nasir's number (08032915882) & Manager's line
   - SIWES Acceptance Letter contains NO fees, NO prices, NO bank account
   - All student downloads are strictly locked until Admin approves
   ═══════════════════════════════════════════════════════════════ */
(function () {
  const LOGO_PATH = 'assets/images/brand/logo-mark.png';
  let cachedLogoDataUrl = null;

  function loadLogoDataUrl() {
    if (cachedLogoDataUrl) return Promise.resolve(cachedLogoDataUrl);
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 256;
          canvas.height = 256;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, 256, 256);
          cachedLogoDataUrl = canvas.toDataURL('image/png');
          resolve(cachedLogoDataUrl);
        } catch (e) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = LOGO_PATH;
    });
  }

  // Warm cache on page load
  if (typeof window !== 'undefined') loadLogoDataUrl();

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

  function drawLetterhead(doc, titleText, subtitleText, stu, logoDataUrl) {
    const W = doc.internal.pageSize.getWidth();
    const b = window.YELLOWTECH_CONFIG.brand;
    const ceoPhone = b.ceoPhone || '08032915882';

    // Top obsidian header band
    doc.setFillColor(11, 13, 17);
    doc.rect(0, 0, W, 40, 'F');
    // Gold accent stripe
    doc.setFillColor(245, 184, 0);
    doc.rect(0, 40, W, 2.8, 'F');

    // Embed humanized logo mark (fallback to gold circle if offline image blocked)
    if (logoDataUrl) {
      try {
        doc.addImage(logoDataUrl, 'PNG', 12, 6, 28, 28);
      } catch (e) {
        doc.setFillColor(245, 184, 0);
        doc.circle(26, 20, 11, 'F');
      }
    } else {
      doc.setFillColor(245, 184, 0);
      doc.circle(26, 20, 11, 'F');
      doc.setTextColor(11, 13, 17);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text('YT', 26, 23.8, { align: 'center' });
    }

    // Brand text
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text('YELLOWTECH & ICT CENTER', 44, 15.5);

    doc.setTextColor(245, 184, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.text('SECOND BRANCH: MJ GLOBAL TECHNOLOGY, JEGA', 44, 21.5);

    doc.setTextColor(214, 218, 224);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.text(`${b.address}`, 44, 27);
    doc.text(`CEO Tel: ${ceoPhone}   |   Manager/WhatsApp: ${b.phone}   |   ${b.email}`, 44, 32.5);

    // Subtle page frame border
    doc.setDrawColor(230, 226, 214);
    doc.setLineWidth(0.5);
    doc.rect(8, 46, W - 16, 243);

    // Document title
    doc.setTextColor(11, 13, 17);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(titleText.toUpperCase(), W / 2, 55.5, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 106, 118);
    doc.text(subtitleText, W / 2, 60.8, { align: 'center' });

    // Ref & date bar
    doc.setFillColor(247, 245, 239);
    doc.rect(14, 65, W - 28, 12, 'F');
    doc.setDrawColor(245, 184, 0);
    doc.setLineWidth(0.6);
    doc.line(14, 65, 14, 77);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(11, 13, 17);
    doc.text(`REF NO: ${safe(stu.refCode)}`, 18, 70.2);
    doc.text(`STATUS: ${safe(stu.status, 'PENDING').toUpperCase()}`, 18, 74.8);

    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    doc.text(`DATE ISSUED: ${today}`, W - 18, 70.2, { align: 'right' });
    doc.text(`APPROVED: ${fmt(stu.approvedAt)}`, W - 18, 74.8, { align: 'right' });

    // Subtle faded watermark logo in background center
    if (logoDataUrl) {
      try {
        if (doc.setGState && doc.GState) {
          doc.saveGraphicsState();
          doc.setGState(new doc.GState({ opacity: 0.05 }));
          doc.addImage(logoDataUrl, 'PNG', W / 2 - 42, 128, 84, 84);
          doc.restoreGraphicsState();
        }
      } catch (e) { /* ignore if GState unavailable */ }
    }

    // Student passport photo if uploaded
    if (stu.photoDataUrl && String(stu.photoDataUrl).startsWith('data:image/')) {
      try {
        doc.setDrawColor(245, 184, 0);
        doc.setLineWidth(0.8);
        doc.rect(W - 43, 82, 29, 32);
        const imgType = stu.photoDataUrl.includes('image/png') ? 'PNG' : 'JPEG';
        doc.addImage(stu.photoDataUrl, imgType, W - 42, 83, 27, 30);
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

  function drawSignatures(doc, y, opts) {
    const W = doc.internal.pageSize.getWidth();
    const b = window.YELLOWTECH_CONFIG.brand;
    const ceoPhone = b.ceoPhone || '08032915882';
    const hideFeeNotice = Boolean(opts && opts.hideFeeNotice);
    const safeY = Math.min(Math.max(y, 212), 246);

    // Notice bar (NO fee/money mention on SIWES Acceptance Letter!)
    doc.setFillColor(255, 248, 225);
    doc.rect(14, safeY - 12, W - 28, 9, 'F');
    doc.setTextColor(124, 90, 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    const noticeText = hideFeeNotice
      ? 'MODE OF PLACEMENT: Physical / On-Site Industrial Training at Ginga Plaza, Sabongari, Jega, Kebbi State.'
      : 'IMPORTANT: Training & SIWES are strictly PHYSICAL/ON-SITE. All fees paid are NON-REFUNDABLE.';
    doc.text(noticeText, W / 2, safeY - 6.3, { align: 'center' });

    // Left signature — Ibrahim Nasir
    doc.setDrawColor(11, 13, 17);
    doc.setLineWidth(0.4);
    doc.line(20, safeY + 14, 88, safeY + 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(11, 13, 17);
    doc.text('IBRAHIM NASIR', 54, safeY + 19, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(90, 96, 106);
    doc.text('Manager & Lead Instructor (Yellowtech)', 54, safeY + 23.2, { align: 'center' });
    doc.text('CEO, MJ GLOBAL TECHNOLOGY, JEGA (2nd Branch)', 54, safeY + 27, { align: 'center' });
    doc.text(`Tel: ${b.phone}`, 54, safeY + 30.8, { align: 'center' });

    // Right signature — Dr. Mudassir Nasir (CEO with 08032915882)
    doc.line(W - 88, safeY + 14, W - 20, safeY + 14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(11, 13, 17);
    doc.text('DR. MUDASSIR NASIR', W - 54, safeY + 19, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(90, 96, 106);
    doc.text('Founder, CEO & Owner', W - 54, safeY + 23.2, { align: 'center' });
    doc.text('YELLOWTECH & ICT CENTER, JEGA', W - 54, safeY + 27, { align: 'center' });
    doc.text(`Tel: ${ceoPhone}`, W - 54, safeY + 30.8, { align: 'center' });

    // Official seal
    doc.setDrawColor(245, 184, 0);
    doc.setLineWidth(0.7);
    doc.circle(W / 2, safeY + 15, 11);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(184, 134, 11);
    doc.text('OFFICIAL', W / 2, safeY + 13.5, { align: 'center' });
    doc.text('APPROVED', W / 2, safeY + 17.5, { align: 'center' });

    // Bottom footer
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7);
    doc.setTextColor(130, 134, 142);
    doc.text('Electronically generated by YELLOWTECH & ICT CENTER Portal · Verify using Reference Number at Ginga Plaza, Sabongari, Jega.', W / 2, 285, { align: 'center' });
  }

  /* ── 1. REGISTRATION ACKNOWLEDGEMENT PDF ─────────────────── */
  async function downloadAcknowledgementPDF(stu, allowAdminOverride) {
    if (!isApproved(stu, allowAdminOverride)) {
      alert('Acknowledgement PDF is only available after Admin approves your enrollment.');
      return;
    }
    const JsPDF = requireJsPdf();
    if (!JsPDF) return;
    const logoDataUrl = await loadLogoDataUrl();
    const doc = new JsPDF('p', 'mm', 'a4');
    const isSiwes = stu.studentType === 'siwes';

    drawLetterhead(
      doc,
      'Registration Acknowledgement Slip',
      isSiwes ? 'SIWES Industrial Training Registration Record' : 'Physical ICT Training Registration Record',
      stu,
      logoDataUrl
    );

    let y = 85;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(184, 134, 11);
    doc.text('A. APPLICANT DETAILS', 16, y);
    y += 6.5;

    const infoW = stu.photoDataUrl ? 92 : 128;
    y = drawRow(doc, 'Full Name:', stu.name, 16, y, infoW);
    y = drawRow(doc, 'Category:', isSiwes ? 'SIWES Student (Attachment)' : 'Training Student (Physical)', 16, y, infoW);
    y = drawRow(doc, 'Program / Track:', isSiwes ? 'SIWES Industrial Training' : stu.program, 16, y, infoW);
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

    drawSignatures(doc, y + 25, { hideFeeNotice: false });
    doc.save(`${safe(stu.refCode, 'YT-ACK')}-Acknowledgement.pdf`);
  }

  /* ── 2. OFFICIAL TRAINING APPROVAL / ADMISSION LETTER PDF ── */
  async function downloadApprovalLetterPDF(stu, allowAdminOverride) {
    if (!isApproved(stu, allowAdminOverride)) {
      alert('Approval Letter PDF is only available after Admin approves your enrollment.');
      return;
    }
    const JsPDF = requireJsPdf();
    if (!JsPDF) return;
    const logoDataUrl = await loadLogoDataUrl();
    const doc = new JsPDF('p', 'mm', 'a4');
    const course = (window.YELLOWTECH_CONFIG.courses || []).find((c) => c.name === stu.program);

    drawLetterhead(
      doc,
      'Letter of Admission & Approval',
      'Official Approval for Physical ICT Training',
      stu,
      logoDataUrl
    );

    let y = 87;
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
    const body1 = 'We are pleased to inform you that your application to study at YELLOWTECH & ICT CENTER (Second Branch: MJ GLOBAL TECHNOLOGY, JEGA) has been reviewed and OFFICIALLY APPROVED.';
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
    drawSignatures(doc, y + 22, { hideFeeNotice: false });
    doc.save(`${safe(stu.refCode, 'YT-APPROVAL')}-Approval-Letter.pdf`);
  }

  /* ── 3. OFFICIAL SIWES ACCEPTANCE LETTER PDF ───────────────
     STRICTLY NO FEE, NO PRICE, NO PAYMENT AMOUNT, NO OPAY NUMBER! */
  async function downloadSiwesAcceptancePDF(stu, allowAdminOverride) {
    if (!isApproved(stu, allowAdminOverride)) {
      alert('SIWES Acceptance Letter PDF is locked until Admin approves your SIWES application.');
      return;
    }
    const JsPDF = requireJsPdf();
    if (!JsPDF) return;
    const logoDataUrl = await loadLogoDataUrl();
    const doc = new JsPDF('p', 'mm', 'a4');
    const sw = stu.siwes || {};

    drawLetterhead(
      doc,
      'SIWES Acceptance Letter',
      'Students Industrial Work Experience Scheme — Official Placement Confirmation',
      stu,
      logoDataUrl
    );

    let y = 86;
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

    // Clean placement table — NO fee/price/bank rows!
    doc.setFillColor(247, 245, 239);
    doc.rect(16, y, 178, 39, 'F');
    let sy = y + 6.8;
    sy = drawRow(doc, 'Student Name:', stu.name, 20, sy, 120);
    sy = drawRow(doc, 'Matric No. / Level:', `${safe(sw.matricNo)}   |   ${safe(sw.level)}`, 20, sy, 120);
    sy = drawRow(doc, 'Department:', sw.department, 20, sy, 120);
    sy = drawRow(doc, 'SIWES Duration:', `${safe(sw.duration)}  (${safe(sw.startDate)} to ${safe(sw.endDate)})`, 20, sy, 120);
    sy = drawRow(doc, 'Assigned Unit:', safe(sw.unit, 'General ICT & Technical Operations'), 20, sy, 120);
    sy = drawRow(doc, 'Placement Venue:', 'Ginga Plaza, Sabongari, Jega, Kebbi State (Physical)', 20, sy, 120);
    y += 46;

    const obligations = [
      'Placement Terms & Requirements Before SIWES Completion:',
      '• Attendance: Industrial training is conducted strictly physically on-site at Ginga Plaza, Sabongari, Jega, Kebbi State.',
      '• Documentation: The student must submit their official school introductory letter and SIWES logbook physically upon resumption.',
      '• Conduct & Safety: The student is expected to maintain good discipline, punctuality, and adhere to all center laboratory rules.',
      '• Supervision & Logbook: Daily logbook entries, assigned practical ICT projects, and weekly reviews must be completed before final endorsement.',
      '• Clearance: Official SIWES clearance, logbook stamping, and signing will be issued upon satisfactory completion of the attachment period.'
    ];
    doc.setFontSize(9);
    obligations.forEach((line, idx) => {
      doc.setFont('helvetica', idx === 0 ? 'bold' : 'normal');
      const ls = doc.splitTextToSize(line, 178);
      doc.text(ls, 16, y);
      y += ls.length * 4.6 + 2.4;
    });

    doc.text('We assure your institution of our commitment to providing practical mentorship and meaningful industrial exposure.', 16, y + 3);
    // hideFeeNotice: true — guarantees ZERO mention of money/prices anywhere on SIWES Acceptance Letter
    drawSignatures(doc, y + 20, { hideFeeNotice: true });
    doc.save(`${safe(stu.refCode, 'YT-SIWES')}-Acceptance-Letter.pdf`);
  }

  window.YTPDF = {
    downloadAcknowledgementPDF,
    downloadApprovalLetterPDF,
    downloadSiwesAcceptancePDF
  };
})();
