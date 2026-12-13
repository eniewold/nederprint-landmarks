// Sint Antoniesbreestraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182773",
  origin: [121841.59,487211.9],
  groundHeight: 44.945,
  groundSamplePoints: [[5.096,-1.666],[5.229,-2.854],[4.963,-0.479],[6.14,-1.549]],
  groundNapM: 1.955,
  parts: [
  {
    vertices: [
      [-4.484,0.255,-0.55],
      [-4.083,1.165,-0.55],
      [-2.962,3.854,-0.55],
      [3.489,0.559,-0.55],
      [4.019,-4.191,-0.55],
      [-4.288,0.053,-0.55],
      [-4.251,0.133,-0.55],
      [-3.607,2.308,-0.55],
      [3.73,-1.599,-0.55],
      [-4.083,1.165,11.163],
      [-4.484,0.255,10.489],
      [-4.251,0.133,10.486],
      [-2.962,3.854,11.212],
      [-3.607,2.308,12.002],
      [3.489,0.559,11.037],
      [-4.288,0.053,10.426],
      [3.73,-1.599,11.868],
      [4.019,-4.191,10.382],
    ],
    faces: [
      [7,2,3],
      [5,8,4],
      [8,5,6],
      [6,0,1],
      [1,7,3],
      [8,6,3],
      [6,1,3],
      [10,1,0],
      [1,10,9],
      [11,0,6],
      [0,11,10],
      [12,2,7],
      [7,13,12],
      [2,12,14],
      [14,3,2],
      [15,6,5],
      [6,15,11],
      [9,7,1],
      [7,9,13],
      [3,14,8],
      [16,8,14],
      [8,16,17],
      [17,4,8],
      [17,5,4],
      [5,17,15],
      [15,17,16],
      [9,10,11],
      [16,13,9],
      [11,15,16],
      [16,9,11],
      [14,12,13],
      [13,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.02,-4.191],[3.489,0.559]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.93,0.518],[5.01,7.14,0.518],[8.04,10.17,0.518]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.81,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-antoniesbreestraat-10-amsterdam",
  name: "Sint Antoniesbreestraat 10 (Amsterdam)",
  description: "Sint Antoniesbreestraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03628/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005009?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
