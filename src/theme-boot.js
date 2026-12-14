try{
  var saved=localStorage.getItem('ryvont-theme');
  var theme=saved==='dark'?'dark':'light';
  document.documentElement.dataset.theme=theme;
  var meta=document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content',theme==='dark'?'#000000':'#ffffff');
}catch(e){}
