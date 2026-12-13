// Elandsstraat 134–138 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168945",
  origin: [120417.3,487052.26],
  groundHeight: 43.702,
  groundSamplePoints: [[-1.691,3.429],[0.143,4.315],[-3.526,2.543],[-2.148,4.375]],
  groundNapM: 0.712,
  parts: [
  {
    vertices: [
      [4.766,-0.47,-0.55],
      [-2.586,-3.983,-0.55],
      [-4.774,0.429,-0.55],
      [2.566,3.972,-0.55],
      [3.627,1.829,-0.55],
      [-3.725,-1.686,-0.55],
      [-3.725,-1.686,6.876],
      [-2.586,-3.983,2.97],
      [-4.774,0.429,3.429],
      [2.566,3.972,3.377],
      [3.627,1.829,6.868],
      [4.766,-0.47,2.958],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [2,8,9],
      [9,3,2],
      [3,9,4],
      [10,4,9],
      [11,1,0],
      [1,11,7],
      [4,10,11],
      [11,0,4],
      [8,6,9],
      [10,9,6],
      [7,10,6],
      [10,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.565,3.985],[-4.774,0.442]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.46,0.612]],
    depth: 0.41,
    arch: 0,
    crown: 4.1,
    sill: true,
    ledge: null,
  },
  {
    line: [[4.766,-0.458],[2.565,3.985]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.45,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-134138-amsterdam",
  name: "Elandsstraat 134–138 (Amsterdam)",
  description: "Elandsstraat 134–138 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
