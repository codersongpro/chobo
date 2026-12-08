import {config} from './config.js';
export const name='Supabase Auth + PostgreSQL';
let client;
export async function setup(){
  const url=new URL(config.url);
  if(url.protocol!=='https:' || !url.hostname.endsWith('.supabase.co') || config.url.includes('YOUR_') || !config.publishableKey.startsWith('sb_publishable_') || config.publishableKey.includes('YOUR_'))throw Error('설정을 먼저 입력하세요.');
  // 학습 재현을 위해 버전을 고정합니다. 업그레이드할 때 공식 변경 내역을 확인하세요.
  const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm');
  client=createClient(config.url,config.publishableKey,{auth:{storage:sessionStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
}
function check(result){if(result.error)throw result.error;return result.data;}
const redirect=()=>location.origin+location.pathname;
export async function signup(email,password){check(await client.auth.signUp({email,password,options:{emailRedirectTo:redirect()}}));}
export async function signin(email,password){check(await client.auth.signInWithPassword({email,password}));}
export async function signout(){check(await client.auth.signOut());}
export async function reset(email){check(await client.auth.resetPasswordForEmail(email,{redirectTo:redirect()}));}
export async function changePassword(password){check(await client.auth.updateUser({password}));}
export function watch(callback){client.auth.onAuthStateChange((event,session)=>{callback(session?.user?{id:session.user.id,email:session.user.email}:null,event==='PASSWORD_RECOVERY');});}
export async function list(owner){return check(await client.from('notes').select('id,ciphertext,iv,salt,created_at').eq('owner_id',owner).order('created_at',{ascending:false}).limit(20));}
export async function add(owner,payload){check(await client.from('notes').insert({...payload,owner_id:owner}));}
export async function update(owner,id,payload){const rows=check(await client.from('notes').update(payload).eq('id',id).eq('owner_id',owner).select('id'));if(rows.length!==1)throw Error('수정이 거절되었습니다.');}
export async function remove(owner,id){const rows=check(await client.from('notes').delete().eq('id',id).eq('owner_id',owner).select('id'));if(rows.length!==1)throw Error('삭제가 거절되었습니다.');}
