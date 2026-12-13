// Zakslootje 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182965",
  origin: [121965.06,487296.62],
  groundHeight: 44.75,
  groundSamplePoints: [[-3.226,2.992],[-1.315,5.038],[-5.137,0.947],[-3.993,3.709]],
  groundNapM: 1.76,
  parts: [
  {
    vertices: [
      [1.581,6.162,-0.55],
      [6.041,2.023,-0.55],
      [-1.515,-6.109,-0.55],
      [-1.588,-6.049,-0.55],
      [-1.631,-6.102,-0.55],
      [-6.062,-2.021,-0.55],
      [6.041,2.023,11.083],
      [1.581,6.162,11.07],
      [-6.062,-2.021,11.061],
      [-1.631,-6.102,11.074],
      [-1.588,-6.049,11.074],
      [-1.515,-6.109,11.074],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [0,7,1],
      [6,1,7],
      [8,5,4],
      [4,9,8],
      [10,9,3],
      [4,3,9],
      [10,3,2],
      [2,11,10],
      [1,6,11],
      [11,2,1],
      [8,0,5],
      [0,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.582,6.162],[-6.061,-2.02]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.57,0.636],[3.76,5.3,0.636],[6.31,7.84,0.636],[8.85,10.38,0.636]],
    depth: 0.41,
    arch: 0,
    crown: 11.02,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[-6.061,-2.02],[-1.515,-6.109]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.57,0.641],[3.76,5.3,0.641],[6.31,7.84,0.641],[8.85,10.38,0.641]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[6.041,2.024],[1.582,6.162]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.58,0.639],[3.77,5.3,0.639],[6.31,7.85,0.639],[8.86,10.39,0.639]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zakslootje-18-amsterdam",
  name: "Zakslootje 18 (Amsterdam)",
  description: "Zakslootje 18 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005468?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
