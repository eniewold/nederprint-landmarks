// Eerste Breeuwersstraat 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173330",
  origin: [120830.46,488833.59],
  groundHeight: 44.322,
  groundSamplePoints: [[0.356,4.838],[-1.012,4.939],[1.724,4.737],[0.434,5.885]],
  groundNapM: 1.332,
  parts: [
  {
    vertices: [
      [-2.48,3.696,-0.55],
      [2.994,3.291,-0.55],
      [2.476,-3.691,-0.55],
      [-2.998,-3.284,-0.55],
      [2.994,3.291,14.413],
      [-2.48,3.696,14.417],
      [2.476,-3.691,14.668],
      [-2.998,-3.284,14.671],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.993,3.289],[-2.48,3.694]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.97,0.592],[5.05,7.35,0.58],[8.25,10.55,0.58],[11.45,13.75,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.39,
    sill: true,
    ledge: 4.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-3-amsterdam",
  name: "Eerste Breeuwersstraat 3 (Amsterdam)",
  description: "Eerste Breeuwersstraat 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/31/TMX7316010203-001900/pano_0000_000180/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
