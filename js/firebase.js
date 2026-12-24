/* ═══════════════════════════════════════════════════════════════
   YELLOWTECH & ICT CENTER — Firebase Service + Auth Guards
   Supports both Training Students & SIWES Students (₦10,000),
   passport photo uploads (compressed DataURL), personal + next-of-kin
   + referee records, and live cross-device Admin approval.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  const DEMO_KEYS = {
    students: 'yt_demo_students',
    payments: 'yt_demo_payments',
    gallery: 'yt_demo_gallery',
    team: 'yt_demo_team',
    announcements: 'yt_demo_announcements',
    lessons: 'yt_demo_lessons',
    messages: 'yt_demo_messages',
    logs: 'yt_demo_audit_logs',
    session: 'yt_demo_session'
  };

  let app = null;
  let auth = null;
  let db = null;
  let storage = null;
  const isLive = Boolean(window.isFirebaseConfigured && window.isFirebaseConfigured() && typeof window.firebase !== 'undefined');

  if (isLive) {
    try {
      app = firebase.apps.length ? firebase.app() : firebase.initializeApp(window.YELLOWTECH_CONFIG.firebase);
      auth = firebase.auth();
      db = firebase.firestore();
      if (firebase.storage) storage = firebase.storage();
    } catch (e) {
      console.error('Firebase initialization failed:', e);
    }
  }

  function readDemo(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeDemo(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      window.dispatchEvent(new CustomEvent('yt-demo-update', { detail: { key } }));
    } catch (e) {
      console.warn('localStorage write error:', e);
    }
  }

  function nowIso() { return new Date().toISOString(); }
  function uid() { return 'yt-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8); }
  function refCode(studentType) {
    const prefix = studentType === 'siwes' ? 'YT-SIWES-' : 'YT-TRN-';
    return prefix + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
  }

  function fmtDate(val) {
    if (!val) return '—';
    try {
      const d = val.toDate ? val.toDate() : new Date(val);
      return isNaN(d.getTime()) ? String(val) : d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch (e) {
      return String(val);
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Resize/compress uploaded passport photo into compact JPEG DataURL (< ~45 KB)
     so it stores cleanly in Firestore even without Firebase Storage Blaze plan. */
  function compressImageToDataUrl(file, maxDim = 320, quality = 0.78) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please choose a valid image file (JPG, PNG, or WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read image file.'));
      reader.onload = (ev) => {
        const img = new Image();
        img.onerror = () => reject(new Error('Could not process image.'));
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round(h * (maxDim / w)); w = maxDim; }
            else { w = Math.round(w * (maxDim / h)); h = maxDim; }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function isProfileComplete(stu) {
    if (!stu) return false;
    const hasPhoto = Boolean(stu.photoDataUrl);
    const hasPersonal = Boolean(stu.personal && stu.personal.dob && stu.personal.gender && stu.personal.address);
    const hasReferee = Boolean(stu.referee && stu.referee.name && stu.referee.phone);
    if (stu.studentType === 'siwes') {
      const hasSiwes = Boolean(stu.siwes && stu.siwes.institution && stu.siwes.department && stu.siwes.matricNo);
      return hasPhoto && hasPersonal && hasReferee && hasSiwes;
    }
    return hasPhoto && hasPersonal && hasReferee;
  }

  function renderDemoBanner(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (isLive) { el.innerHTML = ''; return; }
    el.innerHTML = `
      <div class="yt-alert yt-alert-warn" style="display:flex;align-items:flex-start;gap:.75rem;flex-wrap:wrap;justify-content:space-between;">
        <div>
          <strong>Local Preview Mode:</strong> Firebase is not connected yet, so data is saved in this browser only (syncs across tabs for testing). To sync Admin approval, SIWES letters &amp; student uploads across <strong>all devices</strong>, paste your Firebase config into <code>js/config.js</code>.
        </div>
        <a href="FIREBASE_SETUP.md" target="_blank" class="yt-btn yt-btn-outline yt-btn-sm">Setup Guide</a>
      </div>
    `;
  }

  function seedDemoData() {
    if (isLive) return;
    if (!localStorage.getItem(DEMO_KEYS.announcements)) {
      writeDemo(DEMO_KEYS.announcements, [
        {
          id: 'ann-1',
          title: 'Physical Training & SIWES Orientation',
          body: 'All training and SIWES sessions hold physically at Ginga Plaza, Sabongari, Jega. Bring your school introductory letter & logbook (for SIWES) and note that all fees are non-refundable.',
          createdAt: nowIso()
        }
      ]);
    }
    if (!localStorage.getItem(DEMO_KEYS.lessons)) {
      writeDemo(DEMO_KEYS.lessons, [
        { id: 'les-1', course: 'All Programs', title: 'Center Orientation & Physical Lab Rules', type: 'Guide', url: 'training.html', createdAt: nowIso() },
        { id: 'les-2', course: 'SIWES Attachment', title: 'SIWES Logbook Writing & Daily Report Guide', type: 'SIWES Guide', url: 'student-dashboard.html', createdAt: nowIso() },
        { id: 'les-3', course: 'Web Development', title: 'HTML5 & CSS3 Starter Roadmap', type: 'Module 1', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development', createdAt: nowIso() }
      ]);
    }
  }
  seedDemoData();

  /* ── Session helpers ─────────────────────────────────────── */
  function getDemoSession() { return readDemo(DEMO_KEYS.session, null); }
  function setDemoSession(s) { writeDemo(DEMO_KEYS.session, s); }
  function clearDemoSession() { localStorage.removeItem(DEMO_KEYS.session); }

  async function isUserAdmin(userUid) {
    if (!userUid) return false;
    if (isLive && db) {
      const snap = await db.collection('admins').doc(userUid).get();
      return snap.exists;
    }
    const sess = getDemoSession();
    return Boolean(sess && sess.role === 'admin' && sess.uid === userUid);
  }

  function buildStudentRecord(userUid, payload) {
    const type = payload.studentType === 'siwes' ? 'siwes' : 'training';
    const isSiwes = type === 'siwes';
    return {
      uid: userUid,
      refCode: refCode(type),
      studentType: type,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      program: isSiwes ? 'SIWES Industrial Training' : (payload.program || ''),
      location: payload.location || '',
      bio: payload.bio || '',
      amount: isSiwes ? '₦10,000' : (payload.amount || ''),
      paymentMethod: 'OPAY Transfer',
      paymentRef: payload.paymentRef || '',
      nonRefundableAgreed: Boolean(payload.nonRefundableAgreed),
      physicalTrainingAgreed: Boolean(payload.physicalTrainingAgreed),
      photoDataUrl: payload.photoDataUrl || '',
      personal: payload.personal || { dob: '', gender: '', state: 'Kebbi', address: '' },
      nextOfKin: payload.nextOfKin || { name: '', relationship: '', phone: '' },
      referee: payload.referee || { name: '', relationship: '', organization: '', phone: '', email: '', address: '' },
      siwes: isSiwes ? (payload.siwes || {
        institution: '', department: '', matricNo: '', level: '',
        duration: '', startDate: '', endDate: '', unit: '',
        coordinatorName: '', coordinatorPhone: '', coordinatorEmail: ''
      }) : null,
      siwesMilestones: isSiwes ? {
        introLetter: false,
        attendance: false,
        project: false,
        clearance: false
      } : null,
      role: 'student',
      status: 'pending',
      rejectionReason: '',
      paymentConfirmed: false,
      approvedBy: null,
      approvedAt: null,
      source: payload.source || (isLive ? 'email' : 'demo')
    };
  }

  /* ── Registration ────────────────────────────────────────── */
  async function registerStudent(payload) {
    if (isLive && auth && db) {
      const cred = await auth.createUserWithEmailAndPassword(payload.email, payload.password);
      const userUid = cred.user.uid;
      if (payload.name) {
        await cred.user.updateProfile({ displayName: payload.name }).catch(() => {});
      }
      const docData = {
        ...buildStudentRecord(userUid, { ...payload, source: 'email' }),
        registeredAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await db.collection('students').doc(userUid).set(docData);
      if (payload.paymentRef) {
        await db.collection('payments').add({
          studentUid: userUid,
          studentName: docData.name,
          studentType: docData.studentType,
          program: docData.program,
          amount: docData.amount,
          reference: payload.paymentRef,
          status: 'pending',
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      return docData;
    }

    const students = readDemo(DEMO_KEYS.students, []);
    if (students.some((s) => (s.email || '').toLowerCase() === payload.email.toLowerCase())) {
      throw new Error('An account with this email already exists in preview mode. Please sign in.');
    }
    const newStudent = {
      ...buildStudentRecord(uid(), { ...payload, source: 'demo' }),
      password: payload.password, // demo-only! never stored in live Firestore
      registeredAt: nowIso()
    };
    students.unshift(newStudent);
    writeDemo(DEMO_KEYS.students, students);
    if (payload.paymentRef) {
      const payments = readDemo(DEMO_KEYS.payments, []);
      payments.unshift({
        id: uid(),
        studentUid: newStudent.uid,
        studentName: newStudent.name,
        studentType: newStudent.studentType,
        program: newStudent.program,
        amount: newStudent.amount,
        reference: payload.paymentRef,
        status: 'pending',
        createdAt: nowIso()
      });
      writeDemo(DEMO_KEYS.payments, payments);
    }
    setDemoSession({ uid: newStudent.uid, email: newStudent.email, name: newStudent.name, role: 'student' });
    return newStudent;
  }

  async function completeGoogleEnrollment(user, payload) {
    if (!isLive || !db) throw new Error('Google Sign-In requires Firebase to be configured.');
    const refDoc = db.collection('students').doc(user.uid);
    const existing = await refDoc.get();
    if (existing.exists) return { uid: user.uid, ...existing.data() };
    const docData = {
      ...buildStudentRecord(user.uid, { ...payload, email: user.email, source: 'google' }),
      registeredAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    await refDoc.set(docData);
    return docData;
  }

  async function loginWithEmail(email, password) {
    if (isLive && auth) {
      const cred = await auth.signInWithEmailAndPassword(email, password);
      return cred.user;
    }
    const students = readDemo(DEMO_KEYS.students, []);
    const found = students.find((s) => (s.email || '').toLowerCase() === email.toLowerCase() && s.password === password);
    if (!found) throw new Error('Invalid email or password (preview mode). Please register first.');
    const sess = { uid: found.uid, email: found.email, name: found.name, role: 'student' };
    setDemoSession(sess);
    return sess;
  }

  async function signOut() {
    if (isLive && auth) await auth.signOut();
    clearDemoSession();
  }

  function sendPasswordReset(email) {
    if (isLive && auth) return auth.sendPasswordResetEmail(email);
    return Promise.reject(new Error('Password reset emails require Firebase to be configured.'));
  }

  function onAuthReady(cb) {
    if (isLive && auth) return auth.onAuthStateChanged(cb);
    setTimeout(() => cb(getDemoSession()), 0);
    return () => {};
  }

  async function getStudent(userUid) {
    if (!userUid) return null;
    if (isLive && db) {
      const snap = await db.collection('students').doc(userUid).get();
      return snap.exists ? { uid: snap.id, ...snap.data() } : null;
    }
    const students = readDemo(DEMO_KEYS.students, []);
    return students.find((s) => s.uid === userUid || s.id === userUid) || null;
  }

  function subscribeStudent(userUid, cb) {
    if (isLive && db) {
      return db.collection('students').doc(userUid).onSnapshot(
        (snap) => cb(snap.exists ? { uid: snap.id, ...snap.data() } : null),
        (err) => console.error('Student listener error:', err)
      );
    }
    const emit = () => {
      const students = readDemo(DEMO_KEYS.students, []);
      cb(students.find((s) => s.uid === userUid || s.id === userUid) || null);
    };
    emit();
    const onStorage = (e) => { if (e.key === DEMO_KEYS.students) emit(); };
    const onCustom = (e) => { if (e.detail && e.detail.key === DEMO_KEYS.students) emit(); };
    window.addEventListener('storage', onStorage);
    window.addEventListener('yt-demo-update', onCustom);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('yt-demo-update', onCustom);
    };
  }

  async function updateStudentData(userUid, patch) {
    const allowed = ['name', 'phone', 'location', 'bio', 'paymentRef', 'photoDataUrl', 'personal', 'nextOfKin', 'referee', 'siwes'];
    const safe = {};
    allowed.forEach((k) => { if (patch[k] !== undefined) safe[k] = patch[k]; });
    if (isLive && db) {
      await db.collection('students').doc(userUid).update(safe);
      return;
    }
    const students = readDemo(DEMO_KEYS.students, []);
    writeDemo(DEMO_KEYS.students, students.map((s) => (s.uid === userUid ? { ...s, ...safe } : s)));
  }

  async function submitPaymentProof(payload) {
    if (isLive && db) {
      await db.collection('payments').add({
        studentUid: payload.studentUid,
        studentName: payload.studentName,
        studentType: payload.studentType || 'training',
        program: payload.program,
        amount: payload.amount || '',
        reference: payload.reference,
        status: 'pending',
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      await db.collection('students').doc(payload.studentUid).update({ paymentRef: payload.reference });
      return;
    }
    const payments = readDemo(DEMO_KEYS.payments, []);
    payments.unshift({
      id: uid(),
      studentUid: payload.studentUid,
      studentName: payload.studentName,
      studentType: payload.studentType || 'training',
      program: payload.program,
      amount: payload.amount || '',
      reference: payload.reference,
      status: 'pending',
      createdAt: nowIso()
    });
    writeDemo(DEMO_KEYS.payments, payments);
    const students = readDemo(DEMO_KEYS.students, []);
    writeDemo(DEMO_KEYS.students, students.map((s) => (s.uid === payload.studentUid ? { ...s, paymentRef: payload.reference } : s)));
  }

  async function saveContactMessage(msg) {
    if (isLive && db) {
      await db.collection('messages').add({ ...msg, status: 'new', createdAt: firebase.firestore.FieldValue.serverTimestamp() });
      return;
    }
    const list = readDemo(DEMO_KEYS.messages, []);
    list.unshift({ id: uid(), ...msg, status: 'new', createdAt: nowIso() });
    writeDemo(DEMO_KEYS.messages, list);
  }

  window.YT = {
    isLive,
    auth,
    db,
    storage,
    DEMO_KEYS,
    readDemo,
    writeDemo,
    nowIso,
    uid,
    fmtDate,
    escapeHtml,
    compressImageToDataUrl,
    isProfileComplete,
    renderDemoBanner,
    getDemoSession,
    setDemoSession,
    clearDemoSession,
    isUserAdmin,
    registerStudent,
    completeGoogleEnrollment,
    loginWithEmail,
    signOut,
    sendPasswordReset,
    onAuthReady,
    getStudent,
    subscribeStudent,
    updateStudentData,
    submitPaymentProof,
    saveContactMessage
  };
})();
