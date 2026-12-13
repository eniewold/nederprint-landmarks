// Leidsestraat 87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174486",
  origin: [120734.85,486434.58],
  groundHeight: 44.639,
  groundSamplePoints: [[-5.684,6.512],[-4.477,7.498],[-6.892,5.525],[-5.02,5.699]],
  groundNapM: 1.649,
  parts: [
  {
    vertices: [
      [6.559,-2.479,-0.55],
      [1.703,-6.728,-0.55],
      [-6.58,2.665,-0.55],
      [-1.751,6.611,-0.55],
      [4.413,-0.131,-0.55],
      [3.542,-5.118,-0.55],
      [-6.58,2.665,14.838],
      [1.703,-6.728,14.438],
      [3.542,-5.118,11.591],
      [3.542,-5.118,14.435],
      [4.413,-0.131,3.601],
      [4.413,-0.131,14.531],
      [-1.751,6.611,14.823],
      [6.559,-2.479,3.305],
    ],
    faces: [
      [4,2,3],
      [5,4,0],
      [4,5,1],
      [2,4,1],
      [7,2,1],
      [2,7,6],
      [8,1,5],
      [8,9,7],
      [1,8,7],
      [10,11,8],
      [9,8,11],
      [2,6,12],
      [12,3,2],
      [3,12,10],
      [10,4,3],
      [11,10,12],
      [13,5,0],
      [5,13,8],
      [4,10,13],
      [13,0,4],
      [7,9,11],
      [12,6,11],
      [7,11,6],
      [10,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.751,6.627],[-6.58,2.68]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.08,0.649],[5.16,7.55,0.58],[8.45,10.85,0.58],[11.75,14.14,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.78,
    sill: true,
    ledge: 4.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-87-amsterdam",
  name: "Leidsestraat 87 (Amsterdam)",
  description: "Leidsestraat 87 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/24/TMX7316010203-001674/pano_0000_002390/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
