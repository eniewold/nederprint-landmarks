// Bethaniënstraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178271",
  origin: [121707.89,487212.84],
  groundHeight: 43.501,
  groundSamplePoints: [[-2.678,-5.044],[-1.865,-5.474],[-3.49,-4.614],[-3.169,-5.972]],
  groundNapM: 0.511,
  parts: [
  {
    vertices: [
      [-0.42,-4.711,-0.55],
      [-3.67,-2.991,-0.55],
      [0.497,4.794,-0.55],
      [3.64,2.874,-0.55],
      [2.149,3.784,-0.55],
      [-1.91,-3.923,-0.55],
      [2.149,3.784,13.178],
      [0.497,4.794,9.753],
      [3.64,2.874,10.229],
      [-3.67,-2.991,9.834],
      [-1.91,-3.923,13.362],
      [-0.42,-4.711,10.508],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.671,-2.991],[-0.421,-4.711]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.12,0.72],[5.2,7.47,0.58],[8.37,10.65,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.29,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "bethanienstraat-25-amsterdam",
  name: "Bethaniënstraat 25 (Amsterdam)",
  description: "Bethaniënstraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000193/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002919?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
