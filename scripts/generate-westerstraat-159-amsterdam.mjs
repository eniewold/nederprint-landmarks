// Westerstraat 159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012241667",
  origin: [120633.95,487898.88],
  groundHeight: 43.725,
  groundSamplePoints: [[-3.632,-1.236],[-2.819,-3.62],[-4.445,1.147],[-4.626,-1.576]],
  groundNapM: 0.735,
  parts: [
  {
    vertices: [
      [-3.98,3.977,-0.55],
      [0.735,5.586,-0.55],
      [3.988,-3.946,-0.55],
      [-0.728,-5.555,-0.55],
      [0.735,5.586,3.121],
      [-3.98,3.977,3.106],
      [3.988,-3.946,3.25],
      [-0.728,-5.555,3.235],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.981,3.966],[-0.728,-5.567]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.45,0.693]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.987,-3.958],[0.735,5.575]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.46,0.693]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.728,-5.567],[3.987,-3.958]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.55,0.542]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-159-amsterdam",
  name: "Westerstraat 159 (Amsterdam)",
  description: "Westerstraat 159 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
