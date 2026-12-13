// Willemsstraat 59–61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173094",
  origin: [120782.14,488260.72],
  groundHeight: 43.142,
  groundSamplePoints: [[-1.611,6.735],[-3.213,6.376],[-0.008,7.094],[-1.84,7.76]],
  groundNapM: 0.152,
  parts: [
  {
    vertices: [
      [4.512,-4.632,-0.55],
      [-1.869,-6.184,-0.55],
      [-4.52,4.712,-0.55],
      [1.889,6.148,-0.55],
      [3.18,0.845,-0.55],
      [-3.246,-0.524,-0.55],
      [3.18,0.845,15.785],
      [1.889,6.148,14.318],
      [-4.52,4.712,14.388],
      [-3.246,-0.524,15.836],
      [-1.869,-6.184,13.824],
      [4.512,-4.632,13.839],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [3,7,4],
      [6,4,7],
      [8,2,5],
      [5,9,8],
      [2,8,7],
      [7,3,2],
      [10,5,1],
      [5,10,9],
      [10,1,0],
      [0,11,10],
      [4,6,11],
      [11,0,4],
      [9,6,7],
      [7,8,9],
      [9,10,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.889,6.136],[-4.52,4.7]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.7,0.669],[4.78,7.09,0.58],[7.99,10.3,0.58],[11.2,13.52,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.44,
    sill: true,
    ledge: 4.5,
  },
  {
    line: [[-1.869,-6.196],[4.512,-4.643]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.83,0.669],[4.91,7.12,0.58],[8.02,10.22,0.58],[11.12,13.33,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-5961-amsterdam",
  name: "Willemsstraat 59–61 (Amsterdam)",
  description: "Willemsstraat 59–61 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00243/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
