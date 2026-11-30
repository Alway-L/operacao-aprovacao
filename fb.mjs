import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, deleteDoc, collection, query, orderBy, limit, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
try {
  const app = initializeApp(window.FIREBASE_CFG), auth = getAuth(app), fs = getFirestore(app);
  auth.languageCode = 'pt';
  const mapPath = p => p.replace(/^data\/users\/([^/]+)\/estado$/, 'usuarios/$1');
  const mkQ = (p, cons) => ({
    orderBy: (f, d) => mkQ(p, cons.concat([orderBy(f, d || 'asc')])),
    where: (f, op, v) => mkQ(p, cons.concat([where(f, op, v)])),
    limit: n => mkQ(p, cons.concat([limit(n)])),
    get: async () => { const s = await getDocs(query(collection(fs, p), ...cons)); return { docs: s.docs.map(d => ({ id: d.id, exists: true, data: () => d.data() })) }; }
  });
  const db = {
    doc: p => { const r = doc(fs, mapPath(p)); return {
      get: async () => { const s = await getDoc(r); return { exists: s.exists(), data: () => s.data() }; },
      set: d => setDoc(r, JSON.parse(JSON.stringify(d))),
      delete: () => deleteDoc(r) }; },
    collection: p => mkQ(p, [])
  };
  const user = {
    id: async () => auth.currentUser ? auth.currentUser.uid : null,
    canEdit: async () => !!auth.currentUser, isOwner: async () => !!auth.currentUser,
    profiles: async () => ({}),
    displayName: () => ((auth.currentUser && auth.currentUser.displayName) || '').split(' ')[0]
  };
  const provider = new GoogleAuthProvider();
  getRedirectResult(auth).catch(() => {});
  window.__fbResolve({
    db, user,
    onChange: cb => onAuthStateChanged(auth, cb),
    signIn: () => signInWithPopup(auth, provider).catch(e => {
      if (e && /popup-blocked|operation-not-supported|popup-closed-by-user/.test(e.code || '')) { if (e.code !== 'auth/popup-closed-by-user') return signInWithRedirect(auth, provider); return; }
      throw e; }),
    signOut: () => signOut(auth)
  });
} catch (e) { console.error(e); window.__fbResolve(null); }
