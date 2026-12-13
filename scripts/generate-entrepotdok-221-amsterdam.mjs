// Entrepotdok 221 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180527",
  origin: [123334.56,486532.49],
  groundHeight: 44.552,
  groundSamplePoints: [[2.131,-2.061],[1.669,-2.542],[2.593,-1.58],[2.888,-2.789]],
  groundNapM: 1.562,
  parts: [
  {
    vertices: [
      [-2.093,0.17,-0.55],
      [-0.244,2.093,-0.55],
      [2.079,-0.165,-0.55],
      [0.23,-2.089,-0.55],
      [-0.244,2.093,2.49],
      [-2.093,0.17,2.456],
      [2.079,-0.165,2.461],
      [0.23,-2.089,2.427],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.233,-2.088],[2.082,-0.164]],
    margin: 0.41,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.089,0.171],[0.233,-2.088]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.76,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.082,-0.164],[-0.24,2.095]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "entrepotdok-221-amsterdam",
  name: "Entrepotdok 221 (Amsterdam)",
  description: "Entrepotdok 221 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00459/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005605?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
