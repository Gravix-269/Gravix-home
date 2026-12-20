import * as THREE from "three";
const host=document.querySelector("#libraryCanvas"),status=document.querySelector("#sceneStatus");
const scene=new THREE.Scene();scene.background=new THREE.Color("#171b18");scene.fog=new THREE.Fog("#171b18",18,42);
const camera=new THREE.PerspectiveCamera(72,1,.08,90);camera.position.set(0,1.7,10);camera.rotation.order="YXZ";
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(devicePixelRatio,1.35));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe5e3d4,0x34342a,1.45));
const ambient=new THREE.AmbientLight(0xffe5bf,.32);scene.add(ambient);
const mat=(c,r=.78,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const walnut=mat("#38291e"),edge=mat("#5a3d29"),dark=mat("#191c18"),brass=mat("#a88a52",.32,.72),tile=mat("#77766b"),ceiling=mat("#d1cdbf"),carpet=mat("#353b34");
function box(p,w,h,d,x,y,z,m,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o}
// Library room and tiled floor
box(scene,12,.35,38,0,-.22,0,mat("#4d4c43"),false);box(scene,12,.08,38,0,-.02,0,tile,false);
for(let z=-18;z<20;z+=2)for(let x=-5.5;x<6;x+=2)box(scene,1.96,.012,1.96,x,.03,z,mat((Math.round(z/2)+Math.round(x/2))%2?"#89877b":"#6e6e64"),false);
box(scene,12,.25,38,0,4.5,0,ceiling,false);
box(scene,.15,4.5,.15,-5.9,2,0,dark);box(scene,.15,4.5,.15,5.9,2,0,dark);
// shelves facing the central aisle
const shelfGroups=[];
function makeShelf(side,z0){const x=side*3.65,g=new THREE.Group();scene.add(g);g.position.z=z0;
box(g,.12,3.95,7.7,x,2,0,walnut); // tall backing
for(let y of [.35,1.35,2.35,3.35]){box(g,.85,.11,7.7,side*3.15,y,0,edge);box(g,.05,.18,7.7,side*2.75,y+.12,0,brass)}
box(g,.08,4.1,.12,side*3.15,2,-3.8,edge);box(g,.08,4.1,.12,side*3.15,2,3.8,edge);
shelfGroups.push(g);return g}
const shelves=[];for(let side of [-1,1])for(let z=-11;z<=11;z+=7.8)shelves.push({side,z,g:makeShelf(side,z)});
const titles=[
["THE ART OF THINKING CLEARLY","Rolf Dobelli","A practical guide to recognising common thinking errors.", "#263e37"],
["THE GREAT GATSBY","F. Scott Fitzgerald","A classic story of ambition, love and the American dream.", "#b18b43"],
["ATOMIC HABITS","James Clear","Small habits, repeated consistently, can change the direction of a life.", "#283f62"],
["THE ALCHEMIST","Paulo Coelho","A young shepherd follows a dream in search of his personal legend.", "#b85a35"],
["PRIDE AND PREJUDICE","Jane Austen","A witty and enduring novel about first impressions and love.", "#5d6d59"],
["THINKING, FAST AND SLOW","Daniel Kahneman","An exploration of the two systems that shape human thought.", "#9d403a"],
["A BRIEF HISTORY OF TIME","Stephen Hawking","A journey through the universe, space, time and cosmology.", "#25374e"],
["THE LITTLE PRINCE","Antoine de Saint-Exupéry","A poetic tale about friendship, wonder and seeing with the heart.", "#4a6d87"],
["THE LEAN STARTUP","Eric Ries","A method for building products through learning and experimentation.", "#53664a"],
["THE ODYSSEY","Homer","An epic journey of homecoming, courage and endurance.", "#9a7048"],
["DEEP WORK","Cal Newport","How focused attention creates valuable and meaningful work.", "#263d4b"],
["SAPIENS","Yuval Noah Harari","A sweeping story of humankind and the forces that shaped us.", "#a84f35"],
["THE DESIGN OF EVERYDAY THINGS","Don Norman","How thoughtful design makes everyday objects easier to use.", "#b6a16c"],
["THE SECRET GARDEN","Frances Hodgson Burnett","A hidden garden becomes a place of renewal and friendship.", "#4a7051"],
["DUNE","Frank Herbert","A vast science-fiction epic set on the desert planet Arrakis.", "#c18a45"],
["THE HOBBIT","J.R.R. Tolkien","A quiet hobbit is drawn into an extraordinary adventure.", "#56704b"]
];
const palettes=["#203e3b","#793d32","#273c5a","#8a663c","#485c47","#633d4b","#343c51","#45677b","#5b6340","#855d3b"];
function coverTexture(item,index,spine=false){const c=document.createElement("canvas");c.width=spine?128:256;c.height=512;const x=c.getContext("2d");let color=item[3];let gr=x.createLinearGradient(0,0,c.width,c.height);gr.addColorStop(0,color);gr.addColorStop(1,"#171b19");x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);x.fillStyle="rgba(255,255,255,.09)";x.fillRect(12,12,c.width-24,c.height-24);x.strokeStyle="#d9c18b";x.lineWidth=3;x.strokeRect(20,20,c.width-40,c.height-40);x.fillStyle="#eee4ce";x.textAlign="center";if(spine){x.save();x.translate(c.width/2,c.height/2);x.rotate(-Math.PI/2);x.font="bold 22px Georgia";x.fillText(item[0].slice(0,25),0,0,430);x.restore()}else{x.font="bold 20px Georgia";x.fillText("GRAVIX EDITIONS",128,65);x.font="bold 28px Georgia";let words=item[0].split(" "),lines=[],line="";for(let w of words){if((line+" "+w).trim().length>14){lines.push(line);line=w}else line=(line+" "+w).trim()}lines.push(line);lines.slice(0,5).forEach((l,i)=>x.fillText(l,128,170+i*38));x.fillStyle="#d6b879";x.beginPath();x.arc(128,390,45,0,Math.PI*2);x.fill();x.fillStyle="#20231d";x.font="bold 16px Georgia";x.fillText("BOOK",128,396);x.fillStyle="#eee4ce";x.font="16px Georgia";x.fillText(item[1],128,465)}let t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const bookMeshes=[],bookMaterialCache=new Map();
function addBook(item,index,side,z,y){const cacheKey=item[0];const thick=.12+((index%4)*.018),height=.55+((index%5)*.045),width=.23;let materials=bookMaterialCache.get(cacheKey);if(!materials){const cover=coverTexture(item,index),spine=coverTexture(item,index,true);materials=[new THREE.MeshStandardMaterial({color:"#d7d0be"}),new THREE.MeshStandardMaterial({map:spine}),new THREE.MeshStandardMaterial({color:"#c9c0ad"}),new THREE.MeshStandardMaterial({color:"#b6ad9c"}),new THREE.MeshStandardMaterial({map:cover}),new THREE.MeshStandardMaterial({color:"#292721"})];bookMaterialCache.set(cacheKey,materials)}const mesh=new THREE.Mesh(new THREE.BoxGeometry(thick,height,width),materials);mesh.rotation.y=side===-1?Math.PI/2:-Math.PI/2;mesh.position.set(side*3.08,y+height/2,z);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.book=item;scene.add(mesh);bookMeshes.push(mesh);return mesh}
let idx=0;for(const sh of shelves){for(let level=0;level<3;level++){let z=sh.z-3.45;while(z<sh.z+3.4){let item=titles[idx%titles.length];addBook(item,idx,sh.side,z,.42+level*1,sh.z);idx++;z+=.15+(idx%3)*.025}}}
// occasional horizontal stacks for believable shelves
for(let side of [-1,1])for(let z of [-9,-1,7]){for(let n=0;n<3;n++){let m=box(scene,.32,.1,.48,side*3.08,.48+n*.105,z+n*.05,mat(palettes[(n+2)%palettes.length]));m.userData.book=titles[(n+5)%titles.length];bookMeshes.push(m)}}
// ceiling lights and wall details
for(let z=-15;z<=15;z+=5){box(scene,1.5,.06,2.5,0,4.31,z,mat("#ede8d7",.3));let l=new THREE.PointLight(0xffe4b9,75,10,1.7);l.position.set(0,4,z);scene.add(l);let l2=new THREE.PointLight(0xffd69a,22,7,2);l2.position.set(-3.1,3.6,z);scene.add(l2);let l3=new THREE.PointLight(0xffd69a,22,7,2);l3.position.set(3.1,3.6,z);scene.add(l3)}
// distant end wall and feature sign
box(scene,11,.3,.2,0,4.1,-18.8,dark);box(scene,5,1.1,.08,0,3.3,-18.65,walnut);
const sign=document.createElement("canvas");sign.width=512;sign.height=128;let sx=sign.getContext("2d");sx.fillStyle="#d4bc8c";sx.font="bold 48px Georgia";sx.textAlign="center";sx.fillText("GRAVIX LIBRARY",256,78);const signTex=new THREE.CanvasTexture(sign);const signMesh=new THREE.Mesh(new THREE.PlaneGeometry(4.5,.9),new THREE.MeshBasicMaterial({map:signTex,transparent:true}));signMesh.position.set(0,3.35,-18.55);scene.add(signMesh);
// Navigation, pointer look and book selection
let yaw=0,pitch=0,keys={},drag=false,lastX=0,lastY=0,downX=0,downY=0,moved=false,locked=false;const ray=new THREE.Raycaster(),center=new THREE.Vector2(0,0);let activeBook=null;
function aim(){camera.rotation.set(pitch,yaw,0,"YXZ")}
function look(dx,dy){yaw-=dx*.003;pitch=Math.max(-1.05,Math.min(1.05,pitch-dy*.003));aim()}
renderer.domElement.addEventListener("pointerdown",e=>{drag=true;moved=false;lastX=e.clientX;lastY=e.clientY;downX=e.clientX;downY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});
renderer.domElement.addEventListener("pointermove",e=>{if(!drag)return;if(Math.abs(e.clientX-downX)+Math.abs(e.clientY-downY)>5)moved=true;look(e.clientX-lastX,e.clientY-lastY);lastX=e.clientX;lastY=e.clientY});
renderer.domElement.addEventListener("pointerup",e=>{drag=false;if(!moved){const r=renderer.domElement.getBoundingClientRect();const pointer=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(pointer,camera);let hit=ray.intersectObjects(bookMeshes,false)[0];if(hit&&hit.object.userData.book)openBook(hit.object.userData.book)}});renderer.domElement.addEventListener("pointercancel",()=>drag=false);
window.addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault()});window.addEventListener("keyup",e=>keys[e.key.toLowerCase()]=false);window.addEventListener("blur",()=>keys={});
function setMove(k,on){keys[k]=on}for(let [id,k] of [["moveForward","w"],["moveBack","s"],["moveLeft","a"],["moveRight","d"]]){let b=document.querySelector("#"+id);b.addEventListener("pointerdown",e=>{e.preventDefault();setMove(k,true)});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>setMove(k,false)))}
function openBook(item){activeBook=item;document.querySelector("#bookTitle").textContent=item[0];document.querySelector("#bookAuthor").textContent="BY "+item[1].toUpperCase();document.querySelector("#bookDescription").textContent=item[2];let c=document.createElement("canvas");c.width=256;c.height=512;let x=c.getContext("2d");let g=x.createLinearGradient(0,0,256,512);g.addColorStop(0,item[3]);g.addColorStop(1,"#151a17");x.fillStyle=g;x.fillRect(0,0,256,512);x.strokeStyle="#d7bd85";x.lineWidth=5;x.strokeRect(15,15,226,482);x.fillStyle="#eee4ce";x.textAlign="center";x.font="bold 26px Georgia";x.fillText("GRAVIX EDITIONS",128,70);x.font="bold 27px Georgia";item[0].split(" ").reduce((arr,w)=>{let l=arr[arr.length-1];if((l+" "+w).length>15)arr.push(w);else arr[arr.length-1]=(l+" "+w).trim();return arr},[""]).forEach((l,i)=>x.fillText(l,128,175+i*38));x.font="16px Georgia";x.fillText(item[1],128,440);document.querySelector("#bookArt").innerHTML="";let im=document.createElement("img");im.src=c.toDataURL();im.alt="Illustrated cover for "+item[0];document.querySelector("#bookArt").appendChild(im);document.querySelector("#bookOverlay").classList.add("open")}
document.querySelector("#closeBook").onclick=()=>document.querySelector("#bookOverlay").classList.remove("open");document.querySelector("#backToShelf").onclick=()=>document.querySelector("#bookOverlay").classList.remove("open");
const help=document.querySelector("#helpOverlay");document.querySelector("#helpBtn").onclick=()=>help.classList.add("open");document.querySelector("#closeHelp").onclick=()=>help.classList.remove("open");document.querySelector("#startExploring").onclick=()=>help.classList.remove("open");
document.querySelector("#resetBtn").onclick=()=>{camera.position.set(0,1.7,10);yaw=0;pitch=0;aim()};
function resize(){const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)}new ResizeObserver(resize).observe(host);resize();
function animate(){requestAnimationFrame(animate);let forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0),side=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);let speed=.075,dx=-Math.sin(yaw)*forward+Math.cos(yaw)*side,dz=-Math.cos(yaw)*forward-Math.sin(yaw)*side;camera.position.x=Math.max(-2.25,Math.min(2.25,camera.position.x+dx*speed));camera.position.z=Math.max(-17,Math.min(17,camera.position.z+dz*speed));renderer.render(scene,camera)}animate();
document.querySelector(".loading").style.display="none";status.textContent="SHELVES READY · "+bookMeshes.length+" BOOKS";
