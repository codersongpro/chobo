import * as backend from './backend.js';
import {encryptMemo,decryptMemo} from './crypto.mjs';
const $ = id => document.getElementById(id);
let user = null;
let passphrase = '';
let editingId = null;
let busy = false;
let ready = false;
let authEpoch = 0;
const noteCache = new Map();
const status = text => { $('status').textContent = text; };
function lock() {
  passphrase = ''; editingId = null; noteCache.clear();
  $('passphrase').value = ''; $('memo').value = ''; $('memos').replaceChildren();
  $('save').textContent = '암호화해서 저장';
}
function setUser(next, recovery = false) {
  // 같은 계정의 토큰 갱신만으로 작성 중인 메모를 지우지 않습니다.
  if (user && next && user.id === next.id && !recovery) return;
  authEpoch++;
  lock(); user = next;
  $('password').value = '';
  $('auth-panel').classList.toggle('hidden',!!user);
  $('account').classList.toggle('hidden',!user);
  $('memo-panel').classList.toggle('hidden',!user || recovery);
  $('recovery').classList.toggle('hidden',!recovery);
  $('signed-user').textContent = user ? `로그인: ${user.email}` : '';
  status(recovery ? '재설정 링크를 확인했습니다. 새 비밀번호를 입력하세요.' : user ? '로그인했습니다. 메모 암구호를 입력하세요.' : '이메일을 확인한 계정으로 로그인하세요.');
}
async function run(action) {
  if (busy || !ready) return;
  busy = true; document.querySelectorAll('button').forEach(b => b.disabled = true);
  try { await action(); }
  catch (error) {
    // 서비스 응답 원문이나 인증 토큰을 화면·로그로 출력하지 않습니다.
    status(error.userMessage || '요청에 실패했습니다. 로그인·이메일 확인·DB 권한·설정값을 점검하세요.');
  } finally { busy = false; document.querySelectorAll('button').forEach(b => b.disabled = !ready); }
}
async function load() {
  if (!user || !passphrase) return;
  const epoch = authEpoch;
  const owner = user.id;
  const phrase = passphrase;
  const rows = await backend.list(owner);
  const fragment = document.createDocumentFragment();
  noteCache.clear();
  for (const row of rows) {
    const item = document.createElement('article'); item.className = 'item';
    const text = document.createElement('p');
    try { text.textContent = await decryptMemo(row, phrase, owner); noteCache.set(row.id,text.textContent); }
    catch { text.textContent = '이 암구호로 읽을 수 없는 메모입니다. 기존 메모를 덮어쓰지 마세요.'; }
    item.append(text);
    if (noteCache.has(row.id)) {
      const edit = document.createElement('button'); edit.type = 'button'; edit.textContent = '수정';
      edit.onclick = () => { editingId=row.id; $('memo').value=noteCache.get(row.id); $('save').textContent='수정 내용 암호화해서 저장'; $('memo').focus(); };
      const remove = document.createElement('button'); remove.type='button'; remove.textContent='삭제'; remove.className='muted';
      remove.onclick=()=>{ if(confirm('이 메모를 영구 삭제할까요?')) run(async()=>{await backend.remove(user.id,row.id);await load();status('삭제했습니다.');}); };
      const actions = document.createElement('div'); actions.className='actions';actions.append(edit,remove);item.append(actions);
    }
    fragment.append(item);
  }
  // 조회 중 로그아웃하거나 계정이 바뀌면 이전 계정 데이터를 표시하지 않습니다.
  if (epoch !== authEpoch || !user || user.id !== owner) { noteCache.clear(); return; }
  $('memos').replaceChildren(fragment);
  if (!rows.length) $('memos').textContent='아직 저장한 메모가 없습니다.';
}
$('auth-form').onsubmit = event => {event.preventDefault();run(async()=>{await backend.signin($('email').value.trim(),$('password').value);$('password').value='';});};
$('signup').onclick = () => {if(!$('auth-form').reportValidity())return;run(async()=>{await backend.signup($('email').value.trim(),$('password').value);$('password').value='';status('확인 메일을 확인하고 로그인하세요. 메일은 잠시 걸릴 수 있습니다.');});};
$('reset').onclick = () => {if(!$('email').reportValidity())return;run(async()=>{await backend.reset($('email').value.trim());status('등록된 계정이라면 재설정 메일이 발송됩니다. 받은 편지함과 스팸함을 확인하세요.');});};
$('recovery-form').onsubmit=event=>{event.preventDefault();run(async()=>{await backend.changePassword($('new-password').value);$('new-password').value='';await backend.signout();status('비밀번호를 변경했습니다. 다시 로그인하세요.');});};
$('signout').onclick=()=>run(async()=>{await backend.signout();setUser(null);});
$('unlock-form').onsubmit=event=>{event.preventDefault();run(async()=>{passphrase=$('passphrase').value;await load();status('조회했습니다. 읽히지 않는 항목은 암구호를 확인하세요.');});};
$('lock').onclick=()=>{authEpoch++;lock();status('메모를 잠갔습니다. 다시 암구호를 입력하면 읽을 수 있습니다.');};
$('cancel').onclick=()=>{editingId=null;$('memo').value='';$('save').textContent='암호화해서 저장';};
$('memo-form').onsubmit=event=>{event.preventDefault();run(async()=>{
  if(!user)return;
  const phrase=$('passphrase').value;
  if(phrase.length<16){status('16자 이상의 메모 암구호를 입력하세요.');return;}
  const plain=$('memo').value.trim();
  if(!plain || plain.length>1000){status('메모는 1~1000자로 입력하세요.');return;}
  const payload=await encryptMemo(plain,phrase,user.id);
  if(editingId)await backend.update(user.id,editingId,payload);else await backend.add(user.id,payload);
  passphrase=phrase;editingId=null;$('memo').value='';$('save').textContent='암호화해서 저장';
  await load();status('암호화한 메모를 저장했습니다.');
});};
document.querySelectorAll('button').forEach(b=>b.disabled=true);
$('provider').textContent=backend.name;
try {
  await backend.setup();
  if(!window.isSecureContext || !crypto.subtle)throw Error('HTTPS가 필요합니다.');
  ready=true;document.querySelectorAll('button').forEach(b=>b.disabled=false);
  backend.watch(setUser);
} catch { status('연결 전입니다. README대로 config.js·HTTPS·서비스 설정을 확인하세요. 설정 전에는 인증·저장을 실행하지 않습니다.'); }
