// Reguliersdwarsstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176246",
  origin: [121143.3,486638.81],
  groundHeight: 43.754,
  groundSamplePoints: [[-2.096,-4.672],[-1.119,-5.232],[-3.074,-4.112],[-2.618,-5.584]],
  groundNapM: 0.764,
  parts: [
  {
    vertices: [
      [-3.378,-2.376,-0.55],
      [-0.099,4.4,-0.55],
      [3.123,3.348,-0.55],
      [0.531,-4.616,-0.55],
      [-1.499,-3.453,-0.55],
      [1.429,3.901,-0.55],
      [-3.378,-2.376,9.563],
      [-1.499,-3.453,13.136],
      [0.531,-4.616,9.563],
      [-0.099,4.4,10.462],
      [3.123,3.348,10.392],
      [1.429,3.901,13.135],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [6,1,0],
      [1,6,9],
      [2,10,8],
      [8,3,2],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [11,9,6],
      [6,7,11],
      [7,8,10],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.38,-2.381],[0.53,-4.621]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.81,0.72],[4.89,6.92,0.58],[7.82,9.86,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.5,
    sill: true,
    ledge: 4.33,
    top: {"center":2.25,"width":3.43,"peak":12.94,"eave":10.35,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-25-amsterdam",
  name: "Reguliersdwarsstraat 25 (Amsterdam)",
  description: "Reguliersdwarsstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/01/13/TMX7316010203-002932/pano_0002_000014/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
