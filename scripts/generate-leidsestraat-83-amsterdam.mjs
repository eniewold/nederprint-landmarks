// Leidsestraat 83 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174485",
  origin: [120740.1,486440.89],
  groundHeight: 44.738,
  groundSamplePoints: [[-4.706,5.293],[-4.097,5.79],[-5.315,4.795],[-4.042,4.479]],
  groundNapM: 1.748,
  parts: [
  {
    vertices: [
      [4.357,-2.378,-0.55],
      [2.052,-4.508,-0.55],
      [-4.406,2.424,-0.55],
      [-1.969,4.413,-0.55],
      [2.052,-4.508,15.209],
      [4.357,-2.378,14.561],
      [-1.969,4.413,14.571],
      [-4.406,2.424,15.22],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.97,4.429],[-4.406,2.439]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.06,0.72],[5.14,7.51,0.58],[8.41,10.78,0.58],[11.68,14.06,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.7,
    sill: true,
    ledge: 4.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-83-amsterdam",
  name: "Leidsestraat 83 (Amsterdam)",
  description: "Leidsestraat 83 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_002390/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
