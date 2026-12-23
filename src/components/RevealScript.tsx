"use client";

/*
 * A few lines of script that run while the page is still being read by the browser, before React starts.
 * They mark the page as "script is on", then watch for elements with the class "reveal" and mark each one
 * when it comes into view. The CSS in globals.css does the rest.
 *
 * On a touch screen a quick swipe passes faster than anything can fade in, and the visitor would look at an empty
 * screen. So while the page moves fast (more than 1 pixel per millisecond), everything up to one and a half screens
 * away is simply there, without the effect. In calm scrolling the pieces fade in as usual.
 */
const code = `(function(){
  var root=document.documentElement;
  if(location.search)root.classList.add('has-query');
  document.addEventListener('animationend',function(e){
    if(e.target.classList.contains('opening'))e.target.setAttribute('data-in','');
  });
  if(!('IntersectionObserver' in window)||!('MutationObserver' in window))return;
  root.classList.add('js');
  var ahead=[],quick=false,lastY=0,lastT=0;
  function show(el,how){
    if(el.hasAttribute('data-in'))return;
    el.setAttribute('data-in',how);
    near.unobserve(el);
    if(far)far.unobserve(el);
  }
  function hurry(){return quick&&performance.now()-lastT<300;}
  var near=new IntersectionObserver(function(list){
    for(var i=0;i<list.length;i++)if(list[i].isIntersecting)show(list[i].target,hurry()?'now':'');
  },{rootMargin:'0px 0px 60px 0px'});
  var far=matchMedia('(pointer: coarse)').matches&&new IntersectionObserver(function(list){
    for(var i=0;i<list.length;i++)if(list[i].isIntersecting){
      if(hurry())show(list[i].target,'now');else ahead.push(list[i].target);
    }
  },{rootMargin:'150% 0px'});
  if(far)addEventListener('scroll',function(){
    var t=performance.now(),y=window.scrollY;
    quick=Math.abs(y-lastY)/Math.max(t-lastT,8)>1;
    lastY=y;lastT=t;
    if(quick)while(ahead.length)show(ahead.pop(),'now');
  },{passive:true});
  function watch(el){near.observe(el);if(far)far.observe(el);}
  function scan(node){
    if(!node||node.nodeType!==1)return;
    if(node.classList.contains('reveal')&&!node.hasAttribute('data-in'))watch(node);
    var inside=node.querySelectorAll('.reveal:not([data-in])');
    for(var i=0;i<inside.length;i++)watch(inside[i]);
  }
  new MutationObserver(function(changes){
    for(var i=0;i<changes.length;i++){
      var added=changes[i].addedNodes;
      for(var j=0;j<added.length;j++)scan(added[j]);
    }
  }).observe(root,{childList:true,subtree:true});
  scan(root);
})();`;

export function RevealScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
