import * as T from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
const host=document.querySelector("#roomViewer"),status=document.querySelector("#viewerStatus");
const scene=new T.Scene();scene.background=new T.Color("#d9dfdc");scene.fog=new T.Fog("#d9dfdc",35,85);
const camera=new T.PerspectiveCamera(42,1,.1,150);camera.position.set(19,16,24);
const renderer=new T.WebGLRenderer({antialias:true,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;host.innerHTML="";host.appendChild(renderer.domElement);
const orbit=new OrbitControls(camera,renderer.domElement);orbit.target.set(0,2.5,0);orbit.enableDamping=true;orbit.minDistance=7;orbit.maxDistance=55;orbit.maxPolarAngle=Math.PI*.49;
scene.add(new T.HemisphereLight(0xf7f1e6,0x70796c,2));const sun=new T.DirectionalLight(0xffe8c8,3);sun.position.set(-15,25,17);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const M=(c,r=.8)=>new T.MeshStandardMaterial({color:c,roughness:r});const plaster=M("#e8e1d4"),white=M("#f5f1e9"),oak=M("#97714d"),dark=M("#554638"),floor=M("#b99a74"),grass=M("#64765b"),glass=new T.MeshPhysicalMaterial({color:"#b6d0d0",transparent:true,opacity:.35,roughness:.12}),roofMat=M("#303a38"),fabric=M("#9b9c8a"),stone=M("#c6c4b9");
function B(p,w,h,d,x,y,z,m,cast=true){let o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o}
function C(p,r,h,x,y,z,m){let o=new T.Mesh(new T.CylinderGeometry(r*.8,r,h,18),m);o.position.set(x,y,z);p.add(o);return o}
B(scene,90,.25,90,0,-.4,0,grass,false);B(scene,25,.12,22,0,-.2,0,M("#c7c0b2"),false);
const h=new T.Group();scene.add(h);B(h,18,.35,13,0,0,0,M("#aaa99e"));
for(let x of [-5,1,5.5])for(let z of [-3,3.1])B(h,x===1?5:x===5.5?6:7.2,.08,6,x,.23,z,x===1?stone:floor,false);
// shell walls and room divisions
B(h,18,.3,.25,0,.45,-6.35,white);B(h,.25,3.5,13,-8.9,2,0,plaster);B(h,.25,3.5,13,8.9,2,0,plaster);B(h,18,3.5,.25,0,2,6.35,plaster);
B(h,.18,3.1,5.7,-1.1,1.9,-3.35,white);B(h,.18,3.1,5.7,3.8,1.9,-3.35,white);B(h,7.7,3.1,.18,-5,1.9,0,white);B(h,5,3.1,.18,6.4,1.9,0,white);B(h,7.7,3.1,.18,-5,1.9,6.25,white);B(h,5,3.1,.18,6.4,1.9,6.25,white);
// windows, frames and glazing
function win(x,y,z,w,axis="z"){let f=M("#514b40");if(axis==="z"){B(h,w,.12,.14,x,y-.85,z,f);B(h,w,.12,.14,x,y+.85,z,f);B(h,.12,1.7,.14,x-w/2,y,z,f);B(h,.12,1.7,.14,x+w/2,y,z,f);B(h,w-.12,1.58,.035,x,y,z,glass,false);B(h,.07,1.58,.07,x,y,z,f,false)}else{B(h,.14,.12,w,x,y-.85,z,f);B(h,.14,.12,w,x,y+.85,z,f);B(h,.14,1.7,.12,x,y,z-w/2,f);B(h,.14,1.7,.12,x,y,z+w/2,f);B(h,.035,1.58,w-.12,x,y,z,glass,false)}}
win(-5,2.2,-6.2,3.1);win(5.6,2.2,-6.2,3);win(-8.75,2.2,-2.8,2.8,"x");win(8.75,2.2,-2.8,2.8,"x");win(-5.3,2.2,6.2,3);win(5.5,2.2,6.2,2.8);
// entrance door and porch
B(h,1.55,2.65,.15,1,1.7,6.45,dark);B(h,1.3,2.4,.04,1,1.7,6.54,oak);C(h,.055,.12,1.5,1.7,6.6,M("#d5b36e"));
const roof=new T.Group();h.add(roof);B(roof,19,.3,14,0,4,0,roofMat);B(roof,19,.15,.18,0,3.8,-7,M("#252c2a"));B(roof,19,.15,.18,0,3.8,7,M("#252c2a"));B(roof,.18,.15,14,-9.5,3.8,0,roofMat);B(roof,.18,.15,14,9.5,3.8,0,roofMat);
// living room: sectional sofa, cushions, coffee table, TV console, rug, plants
B(h,4,.08,3.6,-5,.31,-3.2,M("#d9d1c2"),false);B(h,3.6,.65,1.35,-5,.85,-3.8,fabric);B(h,3.6,.95,.3,-5,1.35,-4.35,fabric);B(h,.35,.85,1.35,-6.75,1,-3.8,fabric);B(h,.35,.85,1.35,-3.25,1,-3.8,fabric);for(let x of [-6,-5,-4])B(h,.9,.15,1,x,1.2,-3.8,M("#c2b9a6"));
B(h,2.2,.14,1.2,-5,.7,-1.2,dark);for(let x of [-5.9,-4.1])for(let z of [-1.6,-.8])B(h,.07,.55,.07,x,.35,z,dark);B(h,2.6,1.4,.12,-5,2.1,-6.12,M("#242a29"));B(h,2.4,1.2,.04,-5,2.1,-6.04,M("#1b2528"));
C(h,.3,.55,-7.3,.6,-4.8,M("#a77c5b"));for(let i=0;i<7;i++){let l=new T.Mesh(new T.SphereGeometry(.2,10,8),M("#456748"));l.scale.set(.7,1.8,.6);l.position.set(-7.3+Math.sin(i)*.3,1.1+(i%3)*.2,-4.8+Math.cos(i)*.3);h.add(l)}
// kitchen cabinets, counters, island, sink and dining set
B(h,4.2,2,.65,1.1,1.35,-5.85,white);B(h,4.3,.13,.8,1.1,2.42,-5.82,stone);for(let x of [-.5,.8,2.1])B(h,1,.7,.05,x,1.65,-5.48,oak);
B(h,2.5,.95,1.1,1.2,.85,-2.7,white);B(h,2.65,.12,1.2,1.2,1.38,-2.7,stone);C(h,.25,.08,1.1,1.46,-2.7,M("#777e7d"));
B(h,2.5,.14,1.2,5.6,.95,-3,dark);for(let x of [4.65,6.55])for(let z of [-3.65,-2.35]){B(h,.65,.12,.65,x,.55,z,fabric);B(h,.65,.7,.12,x,.92,z-.25,fabric)}
// two furnished bedrooms with beds, pillows, side tables and wardrobes
function bed(x,z,cover){B(h,3,.55,2.5,x,.75,z,dark);B(h,3,.18,2.5,x,1.08,z,cover);B(h,3,1.4,.16,x,1.25,z-1.3,dark);for(let dx of [-.75,.75])B(h,.9,.2,.6,x+dx,1.25,z-.78,white)}
bed(-5,3.2,M("#c9c5ba"));bed(5.5,3.2,M("#b8c1b0"));for(let [x,z] of [[-7,1.9],[-3,1.9],[3.7,1.9],[7.2,1.9]]){B(h,.75,.65,.65,x,.7,z,oak);B(h,.8,.08,.7,x,1.07,z,stone)}B(h,2.4,2.6,.18,-8.7,1.7,3.5,oak);for(let y of [.8,1.5,2.2])B(h,2.1,.08,.5,-8.55,y,3.5,stone);
// bathroom vanity, wash basin, shower screen and tub
B(h,2.2,.85,.65,5.7,.85,5,white);B(h,2.3,.12,.72,5.7,1.32,5,stone);C(h,.38,.12,5.7,1.43,5,white);B(h,1.6,2.3,.06,7.8,1.55,4.5,glass,false);B(h,1.7,.12,1.6,7.7,.42,4.7,white);
// ceiling spots
for(let [x,z] of [[-5,-3],[1,-3],[5.5,-3],[-5,3],[5.5,3]]){C(h,.12,.06,x,3.72,z,M("#e6d6af"));let l=new T.PointLight(0xffe6c5,12,9);l.position.set(x,3.2,z);scene.add(l)}
// garden, path, driveway, ornamental trees, hedge and a parked car
B(scene,7,.12,15,0,-.15,17,M("#b7b3a8"),false);for(let i=0;i<8;i++)B(scene,.8,.08,1.35,0,-.04,10+i*1.7,stone,false);B(scene,10,.12,8,-15,-.15,7,M("#999b96"),false);
function tree(x,z,s){C(scene,.25*s,2.4*s,x,.8*s,z,dark);let a=new T.Mesh(new T.SphereGeometry(1.35*s,14,10),M("#3d6043"));a.position.set(x,2.7*s,z);scene.add(a);let b=new T.Mesh(new T.SphereGeometry(.85*s,12,9),M("#56734b"));b.position.set(x+.6*s,2.9*s,z+.1);scene.add(b)}tree(-15,-8,1.5);tree(15,-9,1.3);tree(-15,17,1.2);tree(15,17,1.5);
for(let i=0;i<18;i++){let a=new T.Mesh(new T.SphereGeometry(.5,10,8),M("#456a48"));a.scale.set(1,.65,.8);a.position.set(-11+(i%9)*2.7,.25,i<9?-8:10);scene.add(a)}
const car=new T.Group();car.position.set(-15,0,7);scene.add(car);B(car,4,.8,1.9,0,.65,0,M("#414c4d",.35));B(car,2.1,.65,1.5,0,1.35,0,glass);for(let x of [-1.2,1.2])for(let z of [-.85,.85])C(car,.38,.2,x,.42,z,M("#24282a"));
// camera presets reveal the full home and key rooms
function view(v){let p={outside:[19,16,24,0,2.5,0],dollhouse:[21,24,27,0,1.5,0],living:[-2,5,1,-5,1.2,-3],kitchen:[4,5,1,1,1.2,-4],bedrooms:[-1,6,10,0,1.2,3]}[v];camera.position.set(...p.slice(0,3));orbit.target.set(...p.slice(3));roof.visible=v==="outside";orbit.update()}
document.querySelectorAll("[data-house-view]").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll("[data-house-view]").forEach(x=>x.classList.toggle("active",x===b));view(b.dataset.houseView)}));
let roofOn=true;document.querySelector("#roofToggle").onclick=e=>{roofOn=!roofOn;roof.visible=roofOn;e.currentTarget.textContent=roofOn?"Hide roof":"Show roof"};document.querySelector("#resetHouse").onclick=()=>{roofOn=true;roof.visible=true;document.querySelector("#roofToggle").textContent="Hide roof";view("outside")};
function resize(){let w=host.clientWidth,hh=host.clientHeight;camera.aspect=w/hh;camera.updateProjectionMatrix();renderer.setSize(w,hh)}new ResizeObserver(resize).observe(host);resize();status.textContent="FULL HOUSE MODEL · DRAG TO ROTATE";function loop(){requestAnimationFrame(loop);orbit.update();renderer.render(scene,camera)}loop();
// Catalogue bag
const cart=[],money=n=>"UGX "+Number(n).toLocaleString("en-US"),count=document.querySelector("#cartCount"),items=document.querySelector("#cartItems"),total=document.querySelector("#cartTotal"),drawer=document.querySelector("#cartDrawer"),overlay=document.querySelector("#cartOverlay");
function render(){count.textContent=cart.reduce((s,x)=>s+x.qty,0);items.innerHTML=cart.length?cart.map((x,i)=>'<div class="cart-line"><div><strong>'+x.name+'</strong><br>'+money(x.price)+' × '+x.qty+'</div><div><strong>'+money(x.price*x.qty)+'</strong><br><button data-remove="'+i+'">Remove</button></div></div>').join(""):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';total.textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0))}
const close=()=>{drawer.classList.remove("open");overlay.classList.remove("open")};document.querySelector("#cartOpen").onclick=()=>{drawer.classList.add("open");overlay.classList.add("open")};document.querySelector("#cartClose").onclick=close;overlay.onclick=close;
document.querySelector("#productGrid").addEventListener("click",e=>{let a=e.target.closest(".quick-add"),r=e.target.closest("[data-remove]");if(a){let n=a.dataset.product,p=+a.dataset.price,o=cart.find(x=>x.name===n);o?o.qty++:cart.push({name:n,price:p,qty:1});render()}if(r){cart.splice(+r.dataset.remove,1);render()}});
document.querySelector("#filters").addEventListener("click",e=>{let b=e.target.closest(".filter");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));document.querySelectorAll(".product-card").forEach(x=>x.classList.toggle("hidden",b.dataset.filter!=="all"&&x.dataset.category!==b.dataset.filter))});
document.querySelector("#checkoutButton").onclick=()=>{if(!cart.length)return alert("Add a piece to your bag first.");location.href="mailto:hello@gravixhome.com?subject=GRAVIX%20HOME%20enquiry&body="+cart.map(x=>x.name+" x "+x.qty+" - "+money(x.price*x.qty)).join("%0A")};
document.querySelector("#menuToggle").onclick=()=>document.querySelector("#mainNav").classList.toggle("open");document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>document.querySelector("#mainNav").classList.remove("open"));render();
