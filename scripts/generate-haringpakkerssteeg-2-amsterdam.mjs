// Haringpakkerssteeg 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178325",
  origin: [121644.61,487776.27],
  groundHeight: 44.369,
  groundSamplePoints: [[-2.46,-2.44],[-1.618,-3.248],[-3.302,-1.632],[-3.187,-3.198]],
  groundNapM: 1.379,
  parts: [
  {
    vertices: [
      [3.171,-0.208,-0.55],
      [0.16,-3.079,-0.55],
      [-3.21,0.152,-0.55],
      [-0.08,3.124,-0.55],
      [0.957,-2.318,-0.55],
      [-1.966,-1.04,-0.55],
      [-1.966,-1.04,11.638],
      [-1.966,-1.04,10.084],
      [0.957,-2.318,10.159],
      [0.957,-2.318,11.743],
      [-3.21,0.152,11.62],
      [-0.08,3.124,11.909],
      [3.171,-0.208,11.947],
      [0.16,-3.079,10.087],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [3,0,4],
      [4,5,3],
      [6,7,8],
      [8,9,6],
      [7,2,5],
      [7,6,10],
      [2,7,10],
      [2,10,3],
      [11,3,10],
      [3,11,0],
      [12,0,11],
      [7,5,1],
      [1,13,7],
      [8,4,0],
      [8,12,9],
      [12,8,0],
      [13,1,4],
      [4,8,13],
      [10,6,11],
      [12,11,9],
      [6,9,11],
      [8,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.21,0.15],[0.159,-3.081]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.63,0.72],[4.71,6.62,0.58],[7.52,9.44,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.08,
    sill: true,
    ledge: 4.15,
  },
];

await canalBuilding(survey, facades, {
  slug: "haringpakkerssteeg-2-amsterdam",
  name: "Haringpakkerssteeg 2 (Amsterdam)",
  description: "Haringpakkerssteeg 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001659/pano_0000_000562/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003338?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
