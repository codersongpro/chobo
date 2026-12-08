import {config} from './config.js';
export const name='Firebase Authentication + Cloud Firestore';
let auth,db,A,D;
export async function setup(){
  if(Object.values(config).some(v=>typeof v!=='string'||!v||v.includes('YOUR_')))throw Error('설정을 먼저 입력하세요.');
  const appModule=await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js');
  A=await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js');
  D=await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js');
  const app=appModule.initializeApp(config);auth=A.getAuth(app);db=D.getFirestore(app);
  // 인증 세션은 현재 탭에만 보관합니다. 메모 원문·암구호는 저장하지 않습니다.
  await A.setPersistence(auth,A.browserSessionPersistence);
}
export async function signup(email,password){
  const result=await A.createUserWithEmailAndPassword(auth,email,password);
  try{await A.sendEmailVerification(result.user);}finally{await A.signOut(auth);}
}
export async function signin(email,password){
  const result=await A.signInWithEmailAndPassword(auth,email,password);
  if(!result.user.emailVerified){await A.signOut(auth);const e=Error('확인 대기');e.userMessage='이메일 확인 후 다시 로그인하세요.';throw e;}
}
export async function signout(){await A.signOut(auth);}
export async function reset(email){await A.sendPasswordResetEmail(auth,email);}
export async function changePassword(password){await A.updatePassword(auth.currentUser,password);}
export function watch(callback){A.onAuthStateChanged(auth,user=>callback(user&&user.emailVerified?{id:user.uid,email:user.email}:null));}
const notes=owner=>D.collection(db,'users',owner,'notes');
export async function list(owner){const result=await D.getDocs(D.query(notes(owner),D.orderBy('created_at','desc'),D.limit(20)));return result.docs.map(doc=>({id:doc.id,...doc.data()}));}
export async function add(owner,payload){await D.addDoc(notes(owner),{...payload,created_at:D.serverTimestamp()});}
export async function update(owner,id,payload){await D.updateDoc(D.doc(notes(owner),id),payload);}
export async function remove(owner,id){await D.deleteDoc(D.doc(notes(owner),id));}
