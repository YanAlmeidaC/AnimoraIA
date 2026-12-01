// Animora.IA cinematic visual layer - optional WebGL enhancement.
// Three.js is loaded only when JavaScript modules / network are available.
// Checkout and page content work independently of this layer.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const smallScreen = window.matchMedia('(max-width: 700px)');
const progress = document.getElementById('scrollProgress');
let pending = false;
function updateScroll() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    pending = false;
  });
}
addEventListener('scroll', updateScroll, {passive:true});
addEventListener('resize', updateScroll, {passive:true});
updateScroll();
const sections = document.querySelectorAll('.section-heading,.feature,.roadmap article,.showcase-copy,.showcase-art,.case-text,.who-cards article,.prompt-grid,.purchase-card');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting){entry.target.classList.add('revealed');reveal.unobserve(entry.target)}
  }), {threshold:.08,rootMargin:'0px 0px 30px 0px'});
  sections.forEach(el => {el.classList.add('reveal'); reveal.observe(el)});
}
// Pure CSS fallback works without WebGL; progressive enhancement is not required for purchasing.
const canvasHost = document.getElementById('cinematic-bg');
if(canvasHost && !reducedMotion.matches){
  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, .1, 80);
    camera.position.set(0,0,11.5);
    const renderer = new THREE.WebGLRenderer({alpha:true,antialias:!smallScreen.matches,powerPreference:'low-power'});
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1,smallScreen.matches?1.4:1.8));
    renderer.setClearColor(0,0);
    canvasHost.appendChild(renderer.domElement);
    const node = new THREE.Group();scene.add(node);
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.8,3),new THREE.MeshBasicMaterial({color:0x18aefe,wireframe:true,transparent:true,opacity:.085}));
    wire.position.set(3.25,.55,-2);node.add(wire);
    const orangeWire = new THREE.Mesh(new THREE.TorusGeometry(3.1,.012,5,180),new THREE.MeshBasicMaterial({color:0xff932d,transparent:true,opacity:.55}));
    orangeWire.position.set(3.1,.5,-1);orangeWire.rotation.x=.65;orangeWire.rotation.y=.19;node.add(orangeWire);
    const cyanWire = new THREE.Mesh(new THREE.TorusGeometry(3.65,.009,5,180),new THREE.MeshBasicMaterial({color:0x28d8ff,transparent:true,opacity:.45}));
    cyanWire.position.set(3.25,.55,-1.5);cyanWire.rotation.x=1.04;cyanWire.rotation.z=.4;node.add(cyanWire);
    let count=smallScreen.matches?160:420;
    const coords=new Float32Array(count*3);
    for(let i=0;i<count;i++){coords[3*i]=(Math.random()-.5)*21;coords[3*i+1]=(Math.random()-.5)*13;coords[3*i+2]=(Math.random()-.5)*10-3}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(coords,3));
    const points=new THREE.Points(geo,new THREE.PointsMaterial({color:0x6edfff,size:.028,transparent:true,opacity:.8,sizeAttenuation:true}));scene.add(points);
    let mouseX=0,mouseY=0;
    addEventListener('pointermove',e=>{mouseX=(e.clientX/innerWidth-.5);mouseY=(e.clientY/innerHeight-.5)},{passive:true});
    function resize(){let w=canvasHost.clientWidth,h=canvasHost.clientHeight;camera.aspect=w/h;camera.position.z=smallScreen.matches?15:11.5;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}
    resize();addEventListener('resize',resize,{passive:true});
    let frameId;
    const clock=new THREE.Clock();
    function draw(){frameId=requestAnimationFrame(draw);if(document.hidden||scrollY>1150)return;let t=clock.getElapsedTime();node.rotation.y=t*.055+mouseX*.12;node.rotation.x=mouseY*.09;wire.rotation.y=t*.1;wire.rotation.x=t*.06;orangeWire.rotation.z=t*.045;cyanWire.rotation.y=t*.04;points.rotation.y=t*.003;renderer.render(scene,camera)}
    draw();document.addEventListener('visibilitychange',()=>{if(document.hidden)clock.stop();else clock.start()});
    addEventListener('pagehide',()=>{cancelAnimationFrame(frameId);renderer.dispose()},{once:true});
  } catch(error) { console.info('Animora.IA: 3D optional layer unavailable; CSS fallback active.'); }
}
