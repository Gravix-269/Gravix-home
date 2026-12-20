const money = n => "UGX " + Number(n).toLocaleString("en-US");
const cart = [];
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("cartOverlay");
function renderCart(){
  cartCount.textContent = cart.reduce((sum,item)=>sum+item.qty,0);
  if(!cart.length){cartItems.innerHTML='<p class="empty-cart">Your bag is waiting for something lovely.</p>';}
  else cartItems.innerHTML=cart.map((item,i)=>'<div class="cart-line"><div><strong>'+item.name+'</strong><br><span>'+money(item.price)+' × '+item.qty+'</span></div><div><strong>'+money(item.price*item.qty)+'</strong><br><button data-remove="'+i+'">Remove</button></div></div>').join("");
  cartTotal.textContent=money(cart.reduce((sum,item)=>sum+item.price*item.qty,0));
}
function openCart(){drawer.classList.add("open");overlay.classList.add("open");}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open");}
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("productGrid").addEventListener("click",e=>{
  const add=e.target.closest(".quick-add");const remove=e.target.closest("[data-remove]");
  if(add){const name=add.dataset.product,price=Number(add.dataset.price);const existing=cart.find(x=>x.name===name);if(existing)existing.qty++;else cart.push({name,price,qty:1});renderCart();add.textContent="✓ Added";setTimeout(()=>add.textContent="＋ Add to bag",1100);}
  if(remove){cart.splice(Number(remove.dataset.remove),1);renderCart();}
});
document.getElementById("checkoutButton").addEventListener("click",()=>{
  if(!cart.length){alert("Add a piece to your bag first.");return;}
  const lines=cart.map(x=>x.name+" × "+x.qty+" — "+money(x.price*x.qty)).join("%0A");
  const total=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
  window.location.href="mailto:hello@gravixhome.com?subject=GRAVIX%20HOME%20product%20enquiry&body=Hello%20GRAVIX%20HOME,%0A%0AI%20am%20interested%20in:%0A"+lines+"%0A%0ASubtotal:%20"+encodeURIComponent(total)+"%0A%0APlease%20confirm%20availability.";
});
document.getElementById("filters").addEventListener("click",e=>{
  const btn=e.target.closest(".filter");if(!btn)return;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
  document.querySelectorAll(".product-card").forEach(card=>card.classList.toggle("hidden",btn.dataset.filter!=="all"&&card.dataset.category!==btn.dataset.filter));
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
renderCart();

let cameraPresets={wide:[5.8,4.2,7.8],front:[0,3.6,9.6],side:[9,3.8,1]};
let controls, camera;
async function initRoom(){
  const host=document.getElementById("roomViewer"),status=document.getElementById("viewerStatus");
  try{
    const THREE=await import("three");
    const {OrbitControls}=await import("three/addons/controls/OrbitControls.js");
    const scene=new THREE.Scene();scene.background=new THREE.Color("#dfe3dc");
    scene.fog=new THREE.Fog("#dfe3dc",14,28);
    camera=new THREE.PerspectiveCamera(42,host.clientWidth/host.clientHeight,.1,100);camera.position.set(...cameraPresets.wide);
    const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(host.clientWidth,host.clientHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
    host.innerHTML="";host.appendChild(renderer.domElement);
    controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.4,0);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=5;controls.maxDistance=15;controls.maxPolarAngle=Math.PI/2.03;
    scene.add(new THREE.HemisphereLight("#fff7e9","#7b806f",2));
    const sun=new THREE.DirectionalLight("#fff0d7",3.1);sun.position.set(-4,8,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
    const mat=(color,roughness=.8)=>new THREE.MeshStandardMaterial({color,roughness});
    function box(w,h,d,x,y,z,material){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh;}
    const floor=box(12,.18,12,0,-.1,0,mat("#bba88b"));floor.receiveShadow=true;
    // Three walls leave the front open so the room reads like a miniature interior.
    box(12,5,.18,0,2.4,-4.8,mat("#e7e1d5"));box(.18,5,9.6,-5.9,2.4,0,mat("#ddd9ce"));box(.18,5,9.6,5.9,2.4,0,mat("#e4dfd4"));
    // Back-wall picture and window.
    box(2.5,1.7,.08,-2.1,3.0,-4.68,mat("#a7b09a"));box(2.25,1.45,.04,-2.1,3.0,-4.61,mat("#d2d7c9"));
    box(2.2,2.5,.07,3.4,2.65,-4.67,mat("#6c796c"));box(2.05,2.34,.04,3.4,2.65,-4.61,mat("#b9c8c2"));
    // Sofa body, seat cushions, arms and back cushions.
    box(4.0,.65,1.35,0,.72,-1.65,mat("#7e8877"));box(4,.95,.38,0,1.35,-2.22,mat("#727e6b"));box(.38,.85,1.35,-1.82,1.0,-1.65,mat("#87917f"));box(.38,.85,1.35,1.82,1.0,-1.65,mat("#87917f"));
    for(let x of [-1.25,0,1.25])box(1.15,.18,1.12,x,1.12,-1.62,mat("#a0a590"));
    // Coffee table with slim legs and top.
    for(let x of [-.95,.95])for(let z of [-.48,.48])box(.07,.52,.07,x,.31,z,mat("#554635"));
    box(2.15,.13,1.25,0,.61,0,mat("#9c8060"));
    // Rug.
    box(5,.035,3.6,0,.015,-.05,mat("#d6cfc0"));
    // Floor lamp and shade.
    box(.07,2.25,.07,-4,1.12,-1.2,mat("#514e43"));const shade=new THREE.Mesh(new THREE.CylinderGeometry(.42,.62,.55,24),mat("#d8c9a8"));shade.position.set(-4,2.55,-1.2);scene.add(shade);
    // Plant pot, stem and leaves.
    const pot=new THREE.Mesh(new THREE.CylinderGeometry(.28,.2,.55,20),mat("#a77e60"));pot.position.set(4.3,.28,-.8);scene.add(pot);
    for(let i=0;i<9;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.16,.12,8),mat("#687e61"));leaf.scale.set(.55,2.1,.5);leaf.position.set(4.3+Math.sin(i*2.4)*.35,1.0+(i%3)*.22,-.8+Math.cos(i*2.4)*.3);leaf.rotation.z=Math.sin(i*2.4)*.65;scene.add(leaf);}
    // Side console.
    box(2.1,.75,.5,-3.6,.4,2.8,mat("#876d51"));box(2.2,.1,.58,-3.6,.83,2.8,mat("#a78b69"));
    const resize=()=>{const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};window.addEventListener("resize",resize);
    document.querySelectorAll(".view-btn").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".view-btn").forEach(b=>b.classList.toggle("active",b===btn));const p=cameraPresets[btn.dataset.view];camera.position.set(...p);controls.target.set(0,1.4,0);controls.update();}));
    status.textContent="DRAG TO EXPLORE";
    const animate=()=>{requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);};animate();
  }catch(err){console.warn("3D room could not start:",err);status.textContent="PREVIEW MODE";host.insertAdjacentHTML("beforeend",'<div class="viewer-fallback"><div class="fallback-room"><div class="fallback-wall"></div><div class="fallback-floor"></div><div class="fallback-sofa"></div><div class="fallback-table"></div><div class="fallback-plant">✦</div></div></div>');}
}
initRoom();