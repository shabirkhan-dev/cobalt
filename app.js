const $ = selector => document.querySelector(selector)
const shorts = [
  ['guess','Guess who?','QTATRJyfnYo','A little feline mystery'],
  ['question','One urgent question','Cl-qPcTjkGk','One cat, one very urgent question'],
  ['boots','Boots with the fur','-H-xUncoOhA','Cobalt took it personally'],
  ['dad','Coby ignored Dad','a-JnnnIFtwg','Until he heard these two words'],
  ['feet','Those are my feet','CMt230t3ZM4','Boots with the fur?']
].map(([id,title,code,detail])=>({id,title,url:'https://www.youtube.com/shorts/'+code,detail,img:['feet','dad'].includes(id)?'images/avatar.jpg':'images/'+id+'.avif'}))
const art = [
  ['yarn','The great yarn chase','Cobalt pounces on a ball of orange yarn'],
  ['nap','Five more minutes','A sunny afternoon catnap'],
  ['pakistan','Proudly Pakistani','Cobalt wearing the Pakistan flag in the park'],
  ['garden','On butterfly patrol','Cobalt watching a butterfly in the garden'],
  ['paw','High five','A close-up of a fluffy paw with pink toe beans'],
  ['fish','Catch of the day','Cobalt hugging a blue toy fish']
].map(([id,title,detail])=>({id,title,detail,img:'images/'+id+'.webp'}))
const collection = [...shorts,...art]
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
let favorites=new Set()
try {favorites=new Set(JSON.parse(localStorage.getItem('cobalt-likes') || '[]'))} catch {}
const heart = item => '<button class="icon like" data-like="'+item.id+'" aria-pressed="'+favorites.has(item.id)+'" aria-label="Favorite '+item.title+'">'+icon('heart')+'</button>'
const link = item=>'<a href="'+item.url+'" target="_blank" rel="noopener">'
const photoButton = item=>'<button data-view="'+item.id+'" aria-label="View '+item.title+'">'
const pic = item=>'<img loading="lazy" src="'+item.img+'" alt="'+item.detail+'">'
$('#videos').innerHTML=shorts.slice(0,3).map(s=>'<article class="card">'+link(s)+pic(s)+'<h3>'+s.title+'</h3><span>'+icon('play')+'Watch Short</span></a>'+heart(s)+'</article>').join('')
const renderArt = (arr,cls)=>arr.map(a=>'<article class="'+cls+'">'+photoButton(a)+pic(a)+(cls==='feature'?'<h3>'+a.title+'</h3>':'')+'</button>'+heart(a)+'</article>').join('')
$('#features').innerHTML=renderArt(art.slice(0,2),'feature')
$('#photos').innerHTML=renderArt(art.slice(2),'tile')
const menu=$('#menu'), toggle=$('#toggle'), viewer=$('#viewer'), panel=$('#library'), query=$('#query')
function setMenu(open){
  menu.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
}
toggle.onclick=()=>setMenu(menu.hidden)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!menu.hidden){setMenu(false);toggle.focus()}
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)})
let mode
function results(){
  const term=query.value.trim().toLowerCase()
  const list=collection.filter(item=> mode==='favorites'? favorites.has(item.id):[item.id,item.title,item.detail,item.url?'youtube shorts videos':'gallery portraits'].join(' ').toLowerCase().includes(term))
  $('#results').innerHTML=list.map(item=>'<div class="result">'+(item.url?link(item):photoButton(item))+pic(item)+'<span>'+item.title+'<small>'+(item.url?'YouTube Short':'Portrait')+'</small></span>'+(item.url?'</a>':'</button>')+heart(item)+'</div>').join('') || '<p>'+(mode==='favorites'?'Tap the heart on a Short or portrait to save it here.':'No matches. Try “boots” or “garden”.')+'</p>'
}
query.oninput=results
document.addEventListener('click',e=>{
  if(!e.target.closest('#toggle'))setMenu(false)
  const button=e.target.closest('button')
  if(e.target.matches('dialog') && !e.target.closest('.modal')){
    const box=e.target.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)e.target.close()
  }
  if(!button)return
  const {like,view,panel:requested}=button.dataset
  if(button.matches('.close'))button.closest('dialog').close()
  if(requested){
    mode=requested
    query.value=''
    query.hidden=mode==='favorites'
    $('#panel-title').textContent=query.hidden?'Favorites':'Search'
    results()
    panel.showModal()
    if(!query.hidden)query.focus()
  }
  if(view){
    const item=art.find(a=>a.id===view)
    $('#photo').src=item.img
    $('#photo').alt=item.detail
    $('#caption').textContent=item.title
    $('#save').dataset.like=item.id
    $('#save').setAttribute('aria-label','Favorite '+item.title)
    $('#save').setAttribute('aria-pressed',String(favorites.has(item.id)))
    viewer.showModal()
  }
  if(like){
    if(favorites.has(like))favorites.delete(like)
    else favorites.add(like)
    try {localStorage.setItem('cobalt-likes',JSON.stringify([...favorites]))} catch {}
    document.querySelectorAll('[data-like="'+like+'"]').forEach(b=>b.setAttribute('aria-pressed',String(favorites.has(like))))
    if(panel.open && mode==='favorites')results()
  }
})
let timer
$('.treat').onclick=()=>{
  clearTimeout(timer)
  $('.treat span').textContent='Purr!'
  timer=setTimeout(()=>$('.treat span').innerHTML='Give me<br>a treat!',1700)
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  for(let i=0;i<7;i++){
    const heart=document.createElementNS('http://www.w3.org/2000/svg','svg')
    heart.setAttribute('class','float')
    heart.innerHTML='<use href="#heart"/>'
    heart.style.left=(36+Math.random()*28)+'%'
    heart.style.top='57%'
    $('.hero').append(heart)
    heart.animate([{opacity:0,transform:'scale(.1)'},{opacity:1,offset:.18},{opacity:0,transform:'translate('+((Math.random()-.5)*140)+'px,-25vh) scale(1.25)'}],{duration:1200,delay:i*85,fill:'both'}).onfinish=()=>heart.remove()
  }
}
