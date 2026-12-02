import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "ontmoetingskerk-tilburg";
const origin = [133511,398190];
const angle = 42.15*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 13.50;
const base = -.50;
const z = (nap) => nap-groundNap;

const mainRoof = 20.63;
const annexRoof = 16.17;
const mainHall = prism([
  [-13.21,7.14],[-13.21,-3.69],[-12.72,-3.69],[-12.72,-3.80],[14.28,-3.90],
  [14.26,3.34],[-4.67,3.40],[-4.67,7.14],
],base,z(mainRoof));
const annex = prism([[-4.74,3.35],[2.08,3.35],[2.09,7.15],[-4.74,7.14]],base,z(annexRoof));

// Op het brede dak liggen vijf lange paneelstroken; in het midden blijft ruimte voor de dakopstand.
const panelStrips = [
  [-12.03,-10.73,6.63],[-10.50,-9.20,3.42],[-8.96,-7.66,3.42],
  [-7.43,-6.12,6.63],[-5.99,-4.74,6.63],
].map(([u0,u1,end])=>hull([
  ...ring3(rect(u0,-2.16,u1,end),z(mainRoof-.04)),
  [u0,-2.16,z(20.79)],[u0,end,z(20.79)],[u1,-2.16,z(20.86)],[u1,end,z(20.86)],
]));
const roofBoxTop = 21.46;
const roofBox = prism(rect(-10.76,4.90,-9.68,6.30),z(mainRoof-.06),z(roofBoxTop));

// De lijst aan de pleinzijde loopt uit via een dragende afschuining.
const cornice = hull([
  ...ring3([[-13.14,-3.66],[14.19,-3.77],[14.19,-3.63],[-13.14,-3.55]],z(20.13)),
  ...ring3([[-13.14,-3.86],[14.19,-4.03],[14.19,-3.63],[-13.14,-3.55]],z(20.44)),
  ...ring3([[-13.14,-3.86],[14.19,-4.03],[14.19,-3.63],[-13.14,-3.55]],z(20.59)),
]);

const bayCentres = [-10.12,-4.78,.57,5.91,11.25];
const southWall = (u) => -3.8475-.0037*u;
function frame(u,w,first) {
  const y=southWall(u);
  const inward=rect(u-w/2,y+.08,u+w/2,y+.24);
  const raised=rect(u-w/2,y-.18,u+w/2,y+.24);
  const lintel=first?17.32:17.19;
  return hull([
    ...ring3(inward,z(13.26)),...ring3(raised,z(13.71)),...ring3(raised,z(lintel)),
  ]);
}
function opening(u,w,sill,lintel,depth) {
  const y=southWall(u)-.18;
  const cut=(d,drop)=>[
    [u-w/2,y-d,z(sill)],[u+w/2,y-d,z(sill)],
    [u-w/2,y-d,z(lintel-drop)],[u+w/2,y-d,z(lintel-drop)],
  ];
  return hull([...cut(.31,-.42),...cut(0,0),...cut(-depth,1.31*depth)]);
}
function oculus(u,height,radius,depth) {
  const y=southWall(u);
  const cut=(d,r)=>circle([u,height],r,28).map(([x,h])=>[x,y-d,z(h)]);
  return hull([...cut(.30,radius+.42),...cut(0,radius),...cut(-depth,radius-1.42*depth)]);
}

const frames = bayCentres.map((u,i)=>frame(u,i===0?3.72:3.58,i===0));
const facadeOpenings = bayCentres.map((u,i)=>opening(u,i===0?2.99:2.87,i===0?13.52:14.12,i===0?16.96:16.87,.52));
const roundWindows = bayCentres.slice(0,3).map(u=>oculus(u,19.47,.54,.27));
const church = union([mainHall,annex,...panelStrips,roofBox,cornice,...frames])
  .subtract(union([...facadeOpenings,...roundWindows])).simplify(.003);
const overhangs=downFaces(church,base);
if (church.status()!=="NoError" || church.decompose().length!==1 || church.genus()!==0 || overhangs.length>0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0855100000019077";
await writeLandmark({
  slug,base,nodes:[["building:kerk",church]],
  catalog:{
    name:"Ontmoetingskerk",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-17,5],[-16,-6],[-8,10],[0,9],[8,7],[15,6],[17,-3],[10,-7],[0,-8],[-9,-8]],
    replacesBuildings:[bag],
    description:"Tilburgse kerk in een voormalig Enneking-fabrieksgebouw met platte daken, brede omlijste ramen en ronde bovenlichten.",
    realWorld:{groundNapM:groundNap,mainRoofNapM:mainRoof,annexRoofNapM:annexRoof,
      roofBoxNapM:roofBoxTop,mainEntranceLocalMetres:[bayCentres[0],southWall(bayCentres[0])]},
    sources:[
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.ontmoetingskerktilburg.nl/over-ons",
      "https://ngk.nl/kerken/ngk-tilburg-ontmoetingskerk/",
      "https://www.yumpu.com/nl/document/view/19188258/gemeente-tilburg-ruimtelijkeplannennl/14",
    ],
  },
});
