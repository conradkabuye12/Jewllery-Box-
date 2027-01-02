(function(){
  const url=window.REVEDORE_SUPABASE_URL;
  const key=window.REVEDORE_SUPABASE_ANON_KEY;
  if(window.supabase && url && key && !url.includes('PASTE_') && !key.includes('PASTE_')){
    window.revedoreSupabase=window.supabase.createClient(url,key);
  } else { window.revedoreSupabase=null; }
})();

async function loadLiveProducts(){
  const client=window.revedoreSupabase;
  if(!client || typeof PRODUCTS==='undefined') return;
  try{
    const {data,error}=await client.from('products').select('*').eq('is_active',true).order('created_at',{ascending:false});
    if(error) throw error;
    PRODUCTS=(data||[]).map(p=>({...p,image:p.image_url||p.image||'',occasions:p.occasions||[]}));
  }catch(err){ console.warn('RevedOre catalogue could not be loaded from Supabase; showing the built-in sample catalogue.',err); }
}
