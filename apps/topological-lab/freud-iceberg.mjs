// Original educational iceberg metaphor. Three.js 0.128.0 already vendored by Topological Lab.
// No brain geometry, measured psychological volumes, clinical inference, or historical Freud diagram.
import * as THREE from 'three';
import {OrbitControls} from './vendor/examples/jsm/controls/OrbitControls.js';
export const ROCK_LEVELS=Object.freeze([
 {y:2.5,r:.02,dx:-.22,dz:.10},{y:2.10,r:.66,dx:-.25,dz:.06},{y:1.42,r:1.16,dx:-.16,dz:.03},{y:.68,r:1.68,dx:-.09,dz:.09},{y:0,r:2.03,dx:0,dz:0},
 {y:-1.04,r:2.26,dx:.14,dz:.06},{y:-1.56,r:2.52,dx:.12,dz:.10},{y:-2.65,r:2.75,dx:.05,dz:.13},{y:-3.52,r:2.26,dx:-.12,dz:.07},{y:-4.12,r:1.42,dx:-.20,dz:.04},{y:-4.34,r:.04,dx:-.12,dz:.06}
]);
export const REGIONS=Object.freeze(['cs','pcs','ucs']);
export const AGENCIES=Object.freeze(['id','ego','sup']);
const regionColors={cs:0x78d6e8,pcs:0x288fcb,ucs:0x5044a5};
const agencyColors={id:0xf0a8bc,ego:0xa6e692,sup:0xf5c786};
function ringVertices(k){const n=11,q=ROCK_LEVELS[k];return Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n+.11*Math.sin(k*1.41),rr=q.r*(1+.20*Math.sin(i*2.2+k*.91)+.10*Math.cos(i*3.1-k*.65));return new THREE.Vector3(q.dx+rr*Math.cos(a),q.y+.10*Math.cos(i*2.7+k),q.dz+rr*Math.sin(a))})}
function meshBand(start,end,color){
 const n=11,vertices=[],triangles=[];
 for(let k=start;k<=end;k++)for(const v of ringVertices(k))vertices.push(v.x,v.y,v.z);
 for(let k=0;k<end-start;k++)for(let i=0;i<n;i++){const a=k*n+i,b=k*n+(i+1)%n,c=(k+1)*n+i,d=(k+1)*n+(i+1)%n;triangles.push(a,c,b,b,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(triangles);g.computeVertexNormals();
 const m=new THREE.MeshStandardMaterial({color,roughness:.68,metalness:.08,flatShading:true,side:THREE.DoubleSide,transparent:true,opacity:.95});
 const mesh=new THREE.Mesh(g,m);const edge=new THREE.LineSegments(new THREE.EdgesGeometry(g,22),new THREE.LineBasicMaterial({color:0xc9edff,transparent:true,opacity:.10}));mesh.add(edge);return mesh;
}
function ellipse(x,y,z,sx,sy,sz,color){
 const geom=new THREE.SphereGeometry(1,32,24);
 const fill=new THREE.Mesh(geom,new THREE.MeshBasicMaterial({color,transparent:true,opacity:.045,depthWrite:false,side:THREE.DoubleSide}));
 const points=[];for(const lat of [-Math.PI/3,0,Math.PI/3])for(let i=0;i<48;i++){const a=i*Math.PI/24,b=(i+1)*Math.PI/24,rr=Math.cos(lat),yy=Math.sin(lat);points.push(new THREE.Vector3(rr*Math.cos(a),yy,rr*Math.sin(a)),new THREE.Vector3(rr*Math.cos(b),yy,rr*Math.sin(b)))}for(const angle of [0,Math.PI/3,2*Math.PI/3])for(let i=0;i<48;i++){const a=i*Math.PI/24,b=(i+1)*Math.PI/24;points.push(new THREE.Vector3(Math.sin(a)*Math.cos(angle),Math.cos(a),Math.sin(a)*Math.sin(angle)),new THREE.Vector3(Math.sin(b)*Math.cos(angle),Math.cos(b),Math.sin(b)*Math.sin(angle)))}const wire=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color,transparent:true,opacity:.38,depthWrite:false}));
 const g=new THREE.Group();g.add(fill,wire);g.position.set(x,y,z);g.scale.set(sx,sy,sz);return {group:g,fill,wire};
}
export function mountIceberg({host,onSelect,lens='access',selected='pcs',labels}){
 let renderer;
 try {renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});}
 catch(e){throw new Error('WebGL unavailable',{cause:e})}
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x081626);scene.fog=new THREE.FogExp2(0x081626,.025);
 const camera=new THREE.PerspectiveCamera(39,1,.1,100);camera.position.set(9,5.4,10.3);
 renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
 renderer.domElement.setAttribute('aria-label',labels.canvas);renderer.domElement.setAttribute('role','img');renderer.domElement.tabIndex=0;renderer.domElement.style.touchAction='none';host.appendChild(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,-.75,0);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=8;controls.maxDistance=22;controls.minPolarAngle=.18;controls.maxPolarAngle=2.57;controls.update();
 const ambient=new THREE.HemisphereLight(0xc8e7ff,0x2b2f58,1.20);scene.add(ambient);
 const keyLight=new THREE.DirectionalLight(0xf4fbff,1.75);keyLight.position.set(5,8,6);scene.add(keyLight);
 const rim=new THREE.DirectionalLight(0x83b2ff,1.0);rim.position.set(-7,1,-5);scene.add(rim);
 const ice=new THREE.Group();scene.add(ice);
 const groups={cs:meshBand(0,4,regionColors.cs),pcs:meshBand(4,6,regionColors.pcs),ucs:meshBand(6,10,regionColors.ucs)};
 for(const [id,mesh] of Object.entries(groups)){mesh.userData.id=id;ice.add(mesh);}
 const water=new THREE.Mesh(new THREE.PlaneGeometry(15,15),new THREE.MeshBasicMaterial({color:0x3ea4d1,transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false}));water.rotation.x=-Math.PI/2;water.position.y=.018;water.renderOrder=5;scene.add(water);
 const shore=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ringVertices(4).map(v=>new THREE.Vector3(v.x,.035,v.z))),new THREE.LineBasicMaterial({color:0x8be4f4,transparent:true,opacity:.85,depthWrite:false}));shore.renderOrder=7;scene.add(shore);
 const edgeWater=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-7.5,0,-7.5],[7.5,0,-7.5],[7.5,0,7.5],[-7.5,0,7.5]].map(p=>new THREE.Vector3(...p))),new THREE.LineBasicMaterial({color:0x64d4ef,transparent:true,opacity:.26}));scene.add(edgeWater);
 for(let i=0;i<6;i++){let rr=2.45+i*.76,curve=new THREE.EllipseCurve(0,0,rr,rr*.84,0,Math.PI*2,false,0).getPoints(90);const line=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(curve.map(v=>new THREE.Vector3(v.x,.025,v.y))),new THREE.LineBasicMaterial({color:0x72cbe4,transparent:true,opacity:.14-i*.015,depthWrite:false}));line.renderOrder=6;scene.add(line)}
 const agencies={id:ellipse(-.5,-2.72,.28,1.8,1.35,1.62,agencyColors.id),ego:ellipse(-.35,-.75,.20,1.72,2.80,1.57,agencyColors.ego),sup:ellipse(.78,-.52,-.30,1.49,2.55,1.45,agencyColors.sup)};
 for(const o of Object.values(agencies))scene.add(o.group);
 const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null,disposed=false,currentLens=lens,currentSelected=selected;
 function render(){if(!disposed)renderer.render(scene,camera)}
 function update(l,s){
  currentLens=l;currentSelected=s;
  for(const [id,m] of Object.entries(groups)){m.material.color.set(l==='access'?regionColors[id]:0x80a4be);m.material.opacity=l==='access'?(id===s?1:.70):.26;m.material.emissive.set(l==='access'&&id===s?regionColors[id]:0x000000);m.material.emissiveIntensity=l==='access'&&id===s?.18:0;}
  for(const [id,o] of Object.entries(agencies)){o.group.visible=l==='agencies';o.fill.material.opacity=id===s?.12:.025;o.wire.material.opacity=id===s?.65:.17;}
  render();
 }
 function resize(){if(disposed)return;const w=Math.max(220,host.clientWidth),h=Math.max(280,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render()}
 function rotate(azimuth=0,polar=0){const pos=camera.position.clone().sub(controls.target),s=new THREE.Spherical().setFromVector3(pos);s.theta+=azimuth;s.phi=THREE.MathUtils.clamp(s.phi+polar,.18,2.57);pos.setFromSpherical(s);camera.position.copy(controls.target).add(pos);controls.update();render()}
 function reset(){camera.position.set(9,5.4,10.3);controls.target.set(0,-.75,0);controls.update();render()}
 function pointerDown(e){down={x:e.clientX,y:e.clientY}}
 function pointerUp(e){if(!down)return;const dist=Math.hypot(e.clientX-down.x,e.clientY-down.y);down=null;if(dist>6||currentLens!=='access')return;let rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(Object.values(groups),false)[0];if(hit)onSelect(hit.object.userData.id)}
 function key(e){if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();if(e.key==='Home')reset();else rotate(e.key==='ArrowLeft'?.28:e.key==='ArrowRight'?-.28:0,e.key==='ArrowUp'?.18:e.key==='ArrowDown'?-.18:0)}
 function lost(e){e.preventDefault();host.dispatchEvent(new CustomEvent('iceberg-context-lost'))}
 renderer.domElement.addEventListener('pointerdown',pointerDown);renderer.domElement.addEventListener('pointerup',pointerUp);renderer.domElement.addEventListener('keydown',key);renderer.domElement.addEventListener('webglcontextlost',lost);
 controls.addEventListener('change',render);
 let observer;if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(resize);observer.observe(host)}else window.addEventListener('resize',resize);
 update(lens,selected);resize();
 return {update,rotate,reset,dispose(){if(disposed)return;disposed=true;observer?.disconnect();window.removeEventListener('resize',resize);controls.removeEventListener('change',render);controls.dispose();renderer.domElement.removeEventListener('pointerdown',pointerDown);renderer.domElement.removeEventListener('pointerup',pointerUp);renderer.domElement.removeEventListener('keydown',key);renderer.domElement.removeEventListener('webglcontextlost',lost);scene.traverse(obj=>{obj.geometry?.dispose?.();if(obj.material){const materials=Array.isArray(obj.material)?obj.material:[obj.material];materials.forEach(m=>m.dispose?.())}});renderer.dispose();renderer.domElement.remove()}};
}
