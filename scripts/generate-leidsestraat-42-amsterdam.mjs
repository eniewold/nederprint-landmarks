// Leidsestraat 42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169297",
  origin: [120857.38,486553.81],
  groundHeight: 44.511,
  groundSamplePoints: [[2.488,-3.11],[1.368,-3.998],[3.608,-2.222],[3.14,-3.933]],
  groundNapM: 1.521,
  parts: [
  {
    vertices: [
      [3.888,-0.29,-0.55],
      [-0.591,-3.844,-0.55],
      [-3.912,0.304,-0.55],
      [0.659,3.802,-0.55],
      [-0.591,-3.844,12.997],
      [3.888,-0.29,13.013],
      [0.659,3.802,13.143],
      [-3.912,0.304,13.13],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.591,-3.829],[3.889,-0.276]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.52,0.611],[4.6,6.58,0.58],[7.48,9.46,0.58],[10.36,12.33,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.97,
    sill: true,
    ledge: 4.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsestraat-42-amsterdam",
  name: "Leidsestraat 42 (Amsterdam)",
  description: "Leidsestraat 42 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2023/03/20/TMX7316010203-003004/pano_0001_000142/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004157?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
