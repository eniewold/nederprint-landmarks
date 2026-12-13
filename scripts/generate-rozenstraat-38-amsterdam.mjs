// Rozenstraat 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174003",
  origin: [120565.66,487376.95],
  groundHeight: 43.979,
  groundSamplePoints: [[-1.72,4.339],[0.678,5.301],[-4.118,3.378],[-2.111,5.314]],
  groundNapM: 0.989,
  parts: [
  {
    vertices: [
      [-6.013,1.15,-0.55],
      [3.58,4.997,-0.55],
      [6.061,-0.985,-0.55],
      [-3.497,-5.125,-0.55],
      [3.58,4.997,6.639],
      [-6.013,1.15,6.49],
      [6.061,-0.985,6.6],
      [-3.497,-5.125,6.449],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.579,5.009],[-6.014,1.163]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.4,0.602],[4.48,5.84,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 6.48,
    sill: true,
    ledge: 3.92,
  },
  {
    line: [[-3.498,-5.112],[6.061,-0.972]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.37,0.507],[4.45,5.8,0.507]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-38-amsterdam",
  name: "Rozenstraat 38 (Amsterdam)",
  description: "Rozenstraat 38 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
