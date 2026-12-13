// Palmstraat 70 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172551",
  origin: [120659.85,488311.38],
  groundHeight: 43.321,
  groundSamplePoints: [[1.527,-6.64],[3.69,-6.141],[-0.636,-7.139],[1.763,-7.663]],
  groundNapM: 0.331,
  parts: [
  {
    vertices: [
      [-5.541,4.353,-0.55],
      [3.089,6.345,-0.55],
      [5.55,-4.315,-0.55],
      [-3.102,-6.312,-0.55],
      [3.089,6.345,12.88],
      [-5.541,4.353,12.883],
      [5.55,-4.315,12.851],
      [-3.102,-6.312,12.854],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[-3.103,-6.323],[5.549,-4.326]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.02,0.647],[4.21,6.19,0.647],[7.2,9.18,0.647],[10.19,12.17,0.647]],
    depth: 0.41,
    arch: 0,
    crown: 12.81,
    sill: false,
    ledge: 3.54,
  },
  {
    line: [[3.088,6.333],[-5.541,4.342]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.03,0.646],[4.22,6.2,0.646],[7.21,9.2,0.646],[10.21,12.2,0.646]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmstraat-70-amsterdam",
  name: "Palmstraat 70 (Amsterdam)",
  description: "Palmstraat 70 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004799?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
