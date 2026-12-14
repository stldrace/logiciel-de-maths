export const tracks=[['Neon City',1,0,0],['Desert Drift',2,0,0],['Sky Jump',3,1,0],['Loop Factory',4,2,0],['Wall Rider',5,0,1],['Alpine Rush',6,1,0],['Ocean Drive',7,0,0],['Volcano Run',8,2,0],['Night Circuit',9,0,0],['Canyon Twist',10,0,1],['Cloud Nine',11,1,0],['Turbo Arena',12,0,0],['Gravity Lab',13,2,1],['Forest Rally',14,0,0],['Final Challenge',15,2,1]];
const tau=2*Math.PI, mod=t=>((t%1)+1)%1;
function raw(id,t){let [,n,h,b]=tracks[id],u=mod(t),a=tau*u,r=100+14*Math.sin(a*(2+n%4)+n)+9*Math.cos(a*3+n);let x=r*Math.cos(a),z=r*Math.sin(a),y=8+3*Math.sin(a*(1+n%3));if(h===1){let q=(u-.29)/.14;if(q>0&&q<1)y+=28*Math.sin(Math.PI*q)**2;}if(h===2){let q=(u-.28)/.18;if(q>0&&q<1){let ang=tau*q,mid=tau*.37;let d=22*Math.sin(ang)-90*(q-.5)*Math.sin(Math.PI*q)**2;x-=Math.sin(mid)*d;z+=Math.cos(mid)*d;y+=44*(1-Math.cos(ang))/2;}}return {x,y,z,bank:b?1.52*Math.sin(a*2)**3:.12*Math.sin(a*3+n)};}
// Arc-length sampling gives consistent speed on all track sections.
const tables=tracks.map((_,id)=>{let a=[0],p=raw(id,0);for(let i=1;i<=2400;i++){let q=raw(id,i/2400);a.push(a.at(-1)+Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z));p=q;}return a;});
export const lengths=tables.map(a=>a.at(-1));
function parameter(id,t){let a=tables[id],d=mod(t)*a.at(-1),lo=0,hi=a.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(a[m]<d)lo=m;else hi=m;}return (lo+(d-a[lo])/(a[hi]-a[lo]||1))/2400;}
export function point(id,t){return raw(id,parameter(id,t));}
export function frame(id,t){let p=point(id,t),a=point(id,t-.00015),b=point(id,t+.00015),dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=Math.hypot(dx,dy,dz)||1;return {...p,dx:dx/l,dy:dy/l,dz:dz/l};}
export function jump(id,t){let u=parameter(id,t);return tracks[id][2]===1&&u>.325&&u<.395?Math.sin(Math.PI*(u-.325)/.07):0;}
