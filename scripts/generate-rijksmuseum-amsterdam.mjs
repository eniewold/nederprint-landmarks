// Rijksmuseum Amsterdam. Lokale maten in meters, x langs de noordgevel,
// y door de Passage naar de Stadhouderskade. Z is t.o.v. het verlaagde voetvlak.
// De plaatsen van muren en pijlers volgen de BAG en de BGT. Vlakken zijn
// afgeleid uit de knik-, goot- en noklijnen van het AHN, niet uit hoogteplakken.
import { box, hull, rect, ring3, prism, circle, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "rijksmuseum-amsterdam";
const base = 0;
const axis = 6.56;
const walls = [], openings = [];
const add = (...items) => walls.push(...items);
const block = (x, y, w, d, z, top) => box(x - w/2, y - d/2, z, x + w/2, y + d/2, top);
const panel = (x, y, w, d, z) => ring3(rect(x - w/2, y - d/2, x + w/2, y + d/2), z);
const frustum = (x, y, w, d, h, u, v, t) =>
  hull([...panel(x, y, w, d, h), ...panel(x, y, u, v, t)]);
const roof = (x0, x1, y0, y1, eave, top, alongY = false, hip = 0) => {
  const x = (x0+x1)/2, y = (y0+y1)/2;
  const ridge = alongY ? [[x,y0+hip,top],[x,y1-hip,top]] : [[x0+hip,y,top],[x1-hip,y,top]];
  return hull([...ring3(rect(x0,y0,x1,y1),eave), ...ridge]);
};
// Doorlopende kraag met afgeschuinde onderzijde. De uitkraging is kleiner
// dan de helft van de verticale hoogte van de afschuining.
function ledge(x, y, w, d, z, reach = 0.35) {
  return hull([
    ...panel(x,y,w-.12,d-.12,z-.98),
    ...panel(x,y,w+2*reach,d+2*reach,z-.24),
    ...panel(x,y,w+2*reach,d+2*reach,z),
  ]);
}
function pinnacle(x,y,z,top,r=.84) {
  return hull([...ring3(circle([x,y],r,8),z),...ring3(circle([x,y],.47,8),top)]);
}
// Elk venster heeft een afgeschuinde bovendorpel, ook in de boog.
// S en N volgen de lange gevels, W en E de korte.
function niche(side, line, middle, width, sill, head, rise = .65, depth = .38) {
  // Voorkom blinde holtes op de aansluiting van de bibliotheek.
  if (side === "S" && middle < -38.41 && line === -22.68 && sill < 8) return;
  if (side === "S" && middle < -54.7 && line < -28 && line > -30 && sill < 18) return;
  const half = width/2;
  const face = (s,d,z) => {
    const normal = side === "S" || side === "W" ? 1 : -1;
    const a = line + normal*d, b = middle+s;
    return side === "S" || side === "N" ? [b,a,z] : [a,b,z];
  };
  const arc = [-1,-.77,0,.77,1].map((t) => [t*half,head-rise*(1-Math.sqrt(1-t*t))]);
  const points = [-.52,depth].flatMap(d => [
    face(-half,d,sill),face(half,d,sill),...arc.map(([s,z])=>face(s,d,z-1.42*d)),
  ]);
  openings.push(hull(points));
}
function row(side, line, start, end, count, width, sill, head, rise=.65) {
  for (let i=0; i<count; i++) niche(side,line,start+(end-start)*(i+.5)/count,width,sill,head,rise);
}
function travees(side,line,a,b,count) {
  const pitch = (b-a)/count;
  row(side,line,a,b,count,pitch*.46,1.14,3.54,.33);
  row(side,line,a,b,count,pitch*.57,4.87,10.03,.96);
  row(side,line,a,b,count,pitch*.57,12.28,18.42,1.03);
  for (let i=1;i<count;i++) {
    const p=a+i*pitch;
    add(side === "N" || side === "S" ? block(p,line,1.06,.68,base,19.65) : block(line,p,.68,1.06,.2,19.65));
  }
}
function dormer(x,y,z,sign,w=3.05,h=3.36) {
  const a = sign > 0 ? y-4.8 : y;
  const b = sign > 0 ? y : y+4.8;
  add(box(x-w/2,a,z,x+w/2,b,z+h),roof(x-w/2,x+w/2,a,b,z+h,z+h+2.03,true));
  niche(sign>0?"N":"S",y,x,w*.56,z+.51,z+h+.33,.72,.35);
}

// De twee overdekte binnenhoven. Elke glaskap heeft twee lange vlakken,
// een nok en smalle opstaande ribben boven de glazen traveeën.
for (const x of [-24.57,37.68]) {
  const left=x-20.39, right=x+20.39;
  add(box(left,-10.65,base,right,18.34,19.87),
      roof(left,right,-10.66,18.34,19.87,28.64));
  for (let i=1;i<12;i++) {
    const u=left+i*(right-left)/12;
    add(roof(u-.48,u+.48,-10.40,18.08,19.98,29.03));
  }
}

// Zijbeuken, dwarsvleugels en glazen lichtstraten.
for (const k of [-1,1]) {
  const west=k<0, side=west?"W":"E";
  const x=axis+k*55.55, line=west?-55.65:68.80;
  const a=west?-43.18:27.5, b=west?-14.39:56.32;
  const middle=(a+b)/2;
  add(block(x,-1.47,13.34,42.01,base,19.67),
      roof(x-6.67,x+6.67,-22.45,19.25,19.45,28.33,true),
      ledge(x,-1.47,13.34,40.48,19.91),
      ledge(x,-1.47,13.34,40.1,4.54,.19));
  row(side,line,-20.4,17.63,9,2.38,1.08,3.25,.25);
  row(side,line,-20.4,17.63,9,2.59,5.07,9.96,.97);
  row(side,line,-20.4,17.63,5,5.89,12.28,17.78,.05);
  // Voorgevel, vijf grote dakvensters per vleugel.
  add(box(a,17.82,base,b,36.44,20.41),roof(a,b,17.82,36.44,19.72,28.33),
      ledge(middle,27.13,b-a,18.62,20.58),
      ledge(middle,27.13,b-a,18.62,11.67,.26),
      ledge(middle,27.13,b-a,18.62,4.46,.21));
  travees("N",36.44,a,b,5);
  for(let i=0;i<5;i++) dormer(a+(i+.5)*(b-a)/5,36.26,19.94,1,3.68,3.32);
  // De lagere zuidvleugels, met rechthoekige glasvelden in het dak.
  add(box(a,-22.68,base,b,-10.36,20.02),roof(a,b,-22.68,-10.36,19.74,28.51),
      ledge(middle,-16.52,b-a,12.32,20.12),
      ledge(middle,-16.52,b-a,12.32,11.47,.24),
      ledge(middle,-16.52,b-a,12.32,4.62,.23));
  travees("S",-22.68,a,b,5);
  for (let i=1; i<5; i++) {
    const u=a+i*(b-a)/5;
    add(roof(u-.49,u+.49,-22.58,-10.47,19.84,28.92));
  }
}

// De noordelijke hoekpaviljoens hebben vier steile dakschilden,
// een afgeplatte lantaarn, hoekkammen en vensters in de dakvoet.
for (const k of [-1,1]) {
  const x = k<0 ? -52.07 : 65.16;
  const outer=k<0?-61.14:74.23;
  const side=k<0?"W":"E";
  add(block(x,28.02,18.14,20.23,base,27.23),
      block(x+k*5.79,21.98,9.12,7.86,base,25.39),
      block(x,21.73,18.14,7.72,base,24.01),
      ledge(x,28.02,18.14,20.23,27.76),
      ledge(x,28.02,18.14,20.23,11.44,.22),
      ledge(x,28.02,18.14,20.23,4.52,.23),
      frustum(x,28.02,18.14,20.23,27.13,5.51,6.53,39.12),
      block(x,28.02,5.36,6.45,38.93,39.46));
  travees("N",38.135,x-8.92,x+8.92,4);
  row("N",38.135,x-8.81,x+8.81,4,2.52,20.54,25.64,.81);
  for(const z of [5.06,12.35,20.27]) row(side,outer,26.03,37.88,2,3.01,z,z+5.25,.84);
  for(const z of [5.12,12.45,19.77]) niche(side,outer+1.28*k,21.96,2.91,z,z+4.62,.92);
  for (const sign of [-1,1]) {
    dormer(x+sign*5.18,37.64,27.54,1,2.45,2.33);
    add(pinnacle(x+sign*2.08,30.46,38.64,41.25,.66));
  }
}

// De twee ongelijke torenbekroningen van Cuypers. Gemeten hartlijnen,
// geknikte spitsen met daklijsten, een klok en een apart boogvenster.
for (const k of [-1,1]) {
  const x=axis+k*15.37, y=35.82, side=k>0?"E":"W";
  add(block(x,30.43,11.39,25.01,base,33.78),
      block(x,y,11.26,14.21,29.24,36.69),
      ledge(x,y,11.26,14.24,36.96),
      ledge(x,y,11.26,14.24,26.08,.28),
      ledge(x,y,11.26,14.24,11.56,.23),
      ledge(x,y,11.26,14.24,4.12,.21),
      roof(x-5.67,x+5.67,17.97,30.25,32.82,35.42,true));
  for (const sign of [-1,1]) {
    add(block(x+sign*5.13,42.78,1.15,.88,base,36.36));
    for (const yy of [29.21,42.35])
      add(pinnacle(x+sign*4.99,yy,36.58,39.94,.69));
  }
  for(const [z1,z2,count,w] of [[.26,3.98,1,1.84],[6.26,10.06,1,3.41],[13.07,21.98,2,2.48],[23.43,25.63,5,1.08],[27.49,34.49,3,2.15]]) {
    row("N",42.935,x-4.91,x+4.91,count,w,z1,z2);
  }
  row(side,x+k*5.68,29.51,42.42,3,2.34,27.53,34.46,.92);
  // Luifel op twee massieve stijlen.
  for(const sign of [-1,1]) {
    add(block(x+sign*2.51,44.22,1.06,3.25,base,6.75));
  }
  add(frustum(x,43.27,5.67,3.32,6.37,6.81,4.33,7.21),
      frustum(x,43.27,6.81,4.33,7.21,5.95,2.39,7.98));
  add(frustum(x,42.51,1.51,.63,2.34,6.06,5.16,6.48));
  // Drie trappen van het leien dak, elk één doorlopend vlak per zijde.
  add(frustum(x,y,11.41,14.23,36.79,8.48,11.18,41.62),
      ledge(x,y,8.62,11.30,41.72,.24),
      frustum(x,y,8.68,11.38,41.56,5.46,7.87,47.79),
      ledge(x,y,5.58,7.95,47.98,.2),
      frustum(x,y,5.56,7.93,47.74,2.94,4.53,53.42));
  if (k>0) {
    add(block(x,41.85,3.18,2.23,36.63,42.04),
        roof(x-1.59,x+1.59,40.735,42.965,42.04,43.84,true),
        block(x,y,3.09,4.7,52.64,55.22),
        frustum(x,y,3.03,4.63,55.05,1.57,2.25,57.48));
    niche("N",42.965,x,2.57,38.28,41.35,.17,.43);
    add(block(x,42.59,.94,1.02,36.83,39.53));
  } else {
    add(block(x,41.65,3.42,2.59,36.67,40.78),
        roof(x-1.71,x+1.71,40.355,42.945,40.78,44.31,true),
        frustum(x,y,2.94,4.53,53.42,1.15,1.83,57.26));
    row("N",42.945,x-1.49,x+1.49,2,.98,37.52,41.26,.79);
  }
  for (const dx of [-1.47,1.47]) add(pinnacle(x+dx,39.17,45.68,48.55,.79));
  for (const dy of [-1.1,1.1]) add(pinnacle(x,y+dy,53.17,dy>0?62.47:61.44,.74));
}

// Eregalerij tussen de lichthoven, met doorlopende nok en bovenlicht.
add(box(-4.38,-12.91,base,17.49,30.17,19.71),
    roof(-4.38,17.49,-12.91,32.26,19.48,28.24,true),
    block(axis,8.05,2.32,38.18,26.38,28.43));
for (let i=0;i<10;i++) {
  const y=-9.16+i*3.94;
  add(roof(-3.64,16.76,y-.47,y+.47,19.73,28.74,true));
}
// Voorhal met geprofileerde tuitgevel, rondboogvensters en bekroning.
add(box(-3.71,27.12,base,16.82,42.27,26.38),
    roof(-4.31,17.41,27.19,42.23,25.72,34.76),
    frustum(axis,40.47,9.68,3.43,24.75,9.72,4.76,27.12),
    roof(axis-4.86,axis+4.86,34.29,42.74,26.88,35.83,true),
    pinnacle(axis,41.65,33.23,39.42,.97),
    ledge(axis,34.94,20.36,14.67,11.71,.25),
    ledge(axis,34.94,20.36,14.67,26.54,.27));
for (const s of [-1,1]) {
  const x=axis+s*4.79;
  add(block(x,42.42,1.17,1.92,base,27.33),pinnacle(x,42.31,26.41,29.84,.52));
  niche("N",42.27,axis+7.13*s,2.82,12.28,17.91,1.18,.44);
  niche("N",42.27,axis+7.13*s,2.77,19.21,22.26,.48,.35);
  niche("N",42.27,axis+s*1.52,2.03,12.54,22.26,1.11,.48);
  niche("N",42.74,axis+s*1.63,1.17,27.92,31.16,.41,.42);
}
niche("N",42.27,axis,2.51,22.82,25.29,1.07,.42);
niche("N",42.74,axis,1.43,31.13,33.26,.7,.42);

// Zuidfront aan het Museumplein, twee vierkante traptorens en
// de vooruitspringende loggia met middendoorgang.
add(box(-14.46,-27.86,base,27.56,-10.51,25.89),
    roof(-14.46,27.56,-27.86,-10.51,25.72,31.61),
    ledge(axis,-19.18,42.02,17.35,25.98,.31),
    box(-4.06,-38.24,base,17.16,-27.27,19.59),
    roof(-4.06,17.16,-38.24,-27.27,19.41,20.23,true),
    ledge(axis,-32.75,21.22,10.97,19.76,.26));
for (const x of [-2.94,1.66,11.44,16.05]) {
  add(block(x,-37.72,2.14,1.75,base,20.67),pinnacle(x,-37.73,20.48,23.12,.83));
  if (x<0 || x>13) add(pinnacle(x,-37.75,18.42,24.09,.81));
}
row("S",-38.24,2.62,10.48,3,1.53,12.65,18.42,.84);
for (const x of [-.61,13.71]) niche("S",-38.24,x,1.71,10.23,17.95,1.1);
row("S",-27.86,-6.8,19.92,7,2.31,20.58,24.76,.86);
for (const x of [-11.11,24.23]) {
  add(block(x,-24.86,6.69,6.85,base,34.34),
      ledge(x,-24.86,6.69,6.85,34.59,.23),
      ledge(x,-24.86,6.69,6.85,24.48,.21),
      frustum(x,-24.86,6.8,6.92,34.37,3.98,4.14,41.52));
  row("S",-28.285,x-3.05,x+3.05,2,1.89,25.33,33.13,.77);
  row("S",-28.285,x-3.05,x+3.05,2,1.8,15.46,22.94,.83);
  for (const k of [-1,1]) {
    add(pinnacle(x+1.48*k,-26.44,40.44,43.32,.68));
  }
}
// De torens op de zuidhoeken zijn verschillend van hoogte en plattegrond.
for (const k of [-1,1]) {
  const x = k<0?-58.51:71.50, y=-25.01, eave=k<0?27.81:31.42, top=k<0?34.86:39.98;
  add(block(x,y,7.77,8.07,base,eave),ledge(x,y,7.77,8.07,eave+.23),
      frustum(x,y,7.77,8.07,eave,4.24,4.42,top),pinnacle(x,y,top-.25,top+2.07));
  for (const s of [0,1]) {
    const dir=s ? "S" : k<0?"W":"E", line=s?y-4.035:x+k*3.885, m=s?x:y;
    for (const z of [4.67,12.66,eave-7.11]) row(dir,line,m-3.09,m+3.09,2,1.91,z,z+5.56,.74);
  }
}
add(box(55.94,-29.07,base,68.66,-19.94,21.87),
    roof(55.94,68.66,-29.07,-19.94,21.5,26.24,true,2.51));
row("S",-29.07,56.31,67.62,3,2.08,5.51,10.07,.77);
row("S",-29.07,56.31,67.62,3,2.28,12.44,19.17,.77);

// Bibliotheek en lagere verbindingen in de zuidwesthoek. Het Aziatisch
// Paviljoen ligt boven de afzonderlijk geregistreerde onderbouw.
add(box(-61.16,-46.21,base,-45.45,-20.47,21.47),
    roof(-55.63,-42.46,-46.21,-20.47,19.71,29.03,true),
    box(-55.56,-46.21,base,-42.46,-20.47,20.23),
    roof(-61.16,-54.23,-46.21,-28.43,21.24,24.57,true),
    ledge(-53.31,-33.34,15.71,25.74,21.64,.21),
    box(-45.69,-45.11,base,-39.87,-22.49,8.45),
    box(-45.51,-27.53,base,-38.51,-22.49,8.44),
    box(-46.33,-54.18,base,-39.18,-44.89,11.25));
row("W",-61.16,-46.17,-29.17,4,2.44,4.47,10.18,.87);
row("W",-61.16,-46.17,-29.17,4,2.64,12.35,19.38,.98);
row("S",-46.21,-60.95,-45.72,4,2.14,4.46,10.15,.84);
row("S",-46.21,-60.95,-45.72,4,2.27,12.22,19.01,1.13);
add(box(-53.64,-71.12,base,-38.19,-54.12,12.57),
    box(-57.35,-71.12,base,-52.71,-56.81,12.36),
    box(-62.34,-71.12,base,-53.37,-60.91,12.65),
    box(-47.57,-76.71,base,-36.89,-69.43,12.67),
    box(-46.29,-70.13,base,-38.19,-52.19,14.31),
    roof(-62.32,-56.33,-71.12,-60.91,12.46,17.56,true),
    frustum(-51.18,-65.91,10.62,10.39,12.54,10.31,6.56,15.81),
    roof(-47.57,-36.89,-76.71,-69.44,12.58,17.36),
    roof(-53.64,-46.31,-61.34,-54.12,12.51,16.31),
    roof(-56.94,-51.14,-61.61,-56.81,11.83,18.85,true),
    pinnacle(-54.05,-59.61,15.28,20.96,.97));
for (const x of [-59.41,-55.89,-52.37,-48.85]) {
  niche("S",-71.12,x,1.97,2.58,5.91,.73);
  niche("S",-71.12,x,1.97,7.42,11.24,.91);
}
row("W",-62.34,-70.95,-61.12,3,1.74,3.06,9.79,.76);
row("S",-76.71,-47.48,-36.93,3,1.88,3.13,10.16,.65);

// De met natuursteen beklede, geknikte oostwand van het Aziatisch Paviljoen.
// De bovenzijde daalt licht naar het westen. De voet volgt de BGT op niveau 0.
const pavilion = [
  [-40.21,-45.11],[-37.34,-45.11],[-33.85,-30.07],[-24.53,-26.72],
  [-20.42,-33.89],[-22.50,-35.27],[-20.93,-40.51],[-23.15,-41.19],
  [-23.85,-45.30],[-33,-45.39],[-32.96,-49.73],[-40.21,-49.73],
];
const normal = Math.hypot(.073,.018,1);
add(prism(pavilion,base,10).trimByPlane([.073/normal,.018/normal,-1/normal],-9.65/normal));
row("S",-45.35,-32.79,-24.03,3,1.77,1.21,4.49,.03);
const bay = [[-53.22,-74.18],[-47.42,-71.03],[-47.18,-75.99],[-50.21,-74.92]];
add(prism(bay,base,11.86),prism(circle([-51.77,-75.38],1.79,12),base,12.41),
    pinnacle(-51.77,-75.38,12.25,13.63,1.67));
row("E",-39.87,-44.71,-28.11,4,2.52,1.94,6.65,.62);
row("E",-42.46,-44.72,-28.11,4,2.33,10.17,17.92,.88);
for (const x of [-11.11,24.23]) {
  row("S",-28.285,x-3.05,x+3.05,2,1.73,3.54,10.91,1.05);
}
for (const [side,x] of [["W",-4.06],["E",17.16]]) {
  row(side,x,-36.11,-28.62,2,2.24,11.89,17.18,1.22);
}
for (const [side,x] of [["W",-14.455],["E",27.575]]) {
  row(side,x,-27.92,-21.95,2,1.46,25.92,31.54,.87);
}

// De Passage blijft over de volle lengte open. Vier portalen bij de
// Stadhouderskade. De middenbeuk is binnen breder dan aan de gevel.
// Bij de kruising van de twee tongewelven dragen pijlers van minimaal
// een meter de beide zijbeuken. Alle sluitvlakken zijn steiler dan 45°.
function vault(mid, span, start, end, top, transverse=false) {
  const points=[start,end].flatMap(d=>[-1,1].flatMap(sign=>{
    const point=(u,h)=>transverse?[d,u,h]:[u,d,h];
    const x=mid+sign*span/2;
    return [point(x,-1),point(x,top-span*.64),point(mid,top)];
  }));
  openings.push(hull(points));
}
for (const x of [-.79,4.10,8.96,13.86]) vault(x,3.68,-29.04,46.64,7.32);
vault(axis,8.48,-25.72,40.56,9.39);
for (const y of [-24.58,-19.54,-14.45,-9.34,-4.21,.87,5.95,11.04,16.14,21.45,26.96,32.53,38.39])
  vault(y,3.81,-3.16,16.26,7.38,true);
for (const x of [-.76,13.86]) vault(x,3.22,-40.65,-27.12,7.68);
vault(axis,7.56,-40.65,-27.21,10.65);

vault(-32.39,7.36,-5.19,18.22,10.33,true);

// Rond snijpunten op 0,1 mm af om nulvlakken bij Float32-export te voorkomen.
const museum = union(walls).subtract(union(openings)).asOriginal().simplify(.002)
  .warp(v => { for (let j=0; j<3; j++) v[j] = Math.round(v[j]*10000)/10000; })
  .asOriginal().simplify(.0009)
  .translate([-axis,0,0]);
if (museum.status() !== "NoError" || museum.decompose().length !== 1) {
  throw new Error("Onverwachte losse onderdelen of inwendige holtes " +
    JSON.stringify(museum.decompose().slice(0,20).map(p=>[p.volume(),p.boundingBox()])));
}

const panorama = (id) => "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_" +
  id + "/equirectangular/panorama_4000.jpg";
await writeLandmark({
  slug, base, nodes: [["building:Rijksmuseum", museum]],
  catalog: {
    name: "Rijksmuseum Amsterdam",
    origin: [120805.02746,485905.78595],
    xAxis: [.7663809009012869,-.6423864216604612],
    groundHeight: 43.706, groundOffsetMetres: -.45,
    groundSamplePoints: [[69.986,23.191],[71.034,23.258],[69.664,28.198],[69.342,33.206]],
    replacesBuildings: ["NL.IMBAG.Pand.0363100012237298","NL.IMBAG.Pand.0363100012241554"],
    description: "Hoofdgebouw van het Rijksmuseum met open Passage, beide traptorens en voorhal, hoekpaviljoens, eregalerij, glasdaken, zuidwestelijke aanbouw en Aziatisch Paviljoen. De oorsprong ligt op de as van de Passage. De X-as loopt naar het zuidoosten, evenwijdig aan de nokken aan de Stadhouderskade. Fijne ornamenten zijn vereenvoudigd. De aangrenzende Philipsvleugel is een apart pand.",
    realWorld: { groundNapM: .716, frontWidthM: 137.97, highestPointM: 62.47, towerPitchM: 30.74, passageWidthM: 19.49 },
    sources: [
      "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items?bbox=120690,485800,120910,485990&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
      "https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand/items?bbox=120690,485800,120910,485990&bbox-crs=http://www.opengis.net/def/crs/EPSG/0/28992&f=json",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012237298",
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012241554",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "Gemeente Amsterdam, panoramabeelden 2025, open data CC0",
      panorama("2025-07-14_06-43-08_00322"),
      ...["01399","01436","01204","01476","01340","01327","01393","01369","01589","01343","01332","01388","01391"].map(n=>panorama("2025-09-29_08-09-56_"+n)),
      "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01384/equirectangular/panorama_4000.jpg",
    ],
  },
});
