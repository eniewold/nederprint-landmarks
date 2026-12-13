// Oostenburgervoorstraat 10–24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170581",
  origin: [123448.34,486980.65],
  groundHeight: 44.944,
  groundSamplePoints: [[-5.581,5.62],[-3.092,8.093],[-8.07,3.146],[-6.321,6.364]],
  groundNapM: 1.954,
  parts: [
  {
    vertices: [
      [3.96,-5.617,-0.55],
      [-0.201,-9.757,-0.55],
      [-9.608,-0.275,-0.55],
      [0.298,9.568,-0.55],
      [0.554,9.3,-0.55],
      [0.611,9.356,-0.55],
      [9.75,0.147,-0.55],
      [5.676,-3.909,-0.55],
      [4.723,-2.951,-0.55],
      [3.007,-4.658,-0.55],
      [-0.201,-9.757,13.06],
      [3.96,-5.617,13.053],
      [3.007,-4.658,13.048],
      [4.723,-2.951,13.045],
      [-9.608,-0.275,13.007],
      [5.676,-3.909,13.05],
      [0.298,9.568,12.99],
      [0.554,9.3,12.992],
      [9.75,0.147,13.044],
      [0.611,9.356,12.992],
    ],
    faces: [
      [9,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,8],
      [1,9,0],
      [8,4,6],
      [4,9,2],
      [9,4,8],
      [11,1,0],
      [1,11,10],
      [9,12,0],
      [11,0,12],
      [13,9,8],
      [9,13,12],
      [14,2,1],
      [1,10,14],
      [13,8,7],
      [7,15,13],
      [2,14,16],
      [16,3,2],
      [3,16,4],
      [17,4,16],
      [18,7,6],
      [7,18,15],
      [4,17,19],
      [19,5,4],
      [5,19,6],
      [18,6,19],
      [13,15,18],
      [10,11,12],
      [16,14,17],
      [18,19,17],
      [10,12,14],
      [13,18,17],
      [12,17,14],
      [13,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.349,9.609],[-9.608,-0.285]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.06,0.643],[4.25,6.26,0.643],[7.27,9.29,0.643],[10.3,12.32,0.643]],
    depth: 0.41,
    arch: 0,
    crown: 12.96,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgervoorstraat-1024-amsterdam",
  name: "Oostenburgervoorstraat 10–24 (Amsterdam)",
  description: "Oostenburgervoorstraat 10–24 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01145/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004729?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
