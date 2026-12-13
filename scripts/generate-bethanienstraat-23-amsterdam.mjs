// Bethaniënstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178270",
  origin: [121704.41,487214.5],
  groundHeight: 43.496,
  groundSamplePoints: [[-2.402,-5.029],[-1.606,-5.44],[-3.199,-4.618],[-2.884,-5.962]],
  groundNapM: 0.506,
  parts: [
  {
    vertices: [
      [-0.19,-4.651,-0.55],
      [-3.376,-3.008,-0.55],
      [-0.184,2.953,-0.55],
      [-0.75,3.255,-0.55],
      [0.343,5.296,-0.55],
      [2.549,4.007,-0.55],
      [1.446,1.946,-0.55],
      [2.919,1.158,-0.55],
      [1.446,1.946,3.177],
      [2.549,4.007,3.124],
      [2.919,1.158,3.169],
      [-0.75,3.255,3.186],
      [-0.184,2.953,3.183],
      [0.343,5.296,3.134],
      [-3.376,-3.008,3.337],
      [-0.19,-4.651,3.319],
    ],
    faces: [
      [6,1,2],
      [2,3,4],
      [2,5,6],
      [6,7,0],
      [5,2,4],
      [1,6,0],
      [5,9,6],
      [8,6,9],
      [6,8,10],
      [10,7,6],
      [12,3,2],
      [3,12,11],
      [13,4,3],
      [3,11,13],
      [15,1,0],
      [1,15,14],
      [4,13,9],
      [9,5,4],
      [12,2,1],
      [1,14,12],
      [7,10,0],
      [15,0,10],
      [12,14,8],
      [13,11,12],
      [8,9,12],
      [15,10,8],
      [13,12,9],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.376,-3.008],[-0.191,-4.651]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.64,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-23-amsterdam",
  name: "Bethaniënstraat 23 (Amsterdam)",
  description: "Bethaniënstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000193/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
