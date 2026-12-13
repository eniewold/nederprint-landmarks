// Frederiksplein 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178160",
  origin: [121753.95,485997.57],
  groundHeight: 44.231,
  groundSamplePoints: [[-0.877,3.083],[-1.774,2.818],[0.02,3.347],[-1.174,4.09]],
  groundNapM: 1.241,
  parts: [
  {
    vertices: [
      [2.281,-1.269,-0.55],
      [-1.303,-2.295,-0.55],
      [-2.289,1.26,-0.55],
      [1.299,2.318,-0.55],
      [2.281,-1.269,3.376],
      [1.299,2.318,3.368],
      [-2.289,1.26,3.37],
      [-1.303,-2.295,3.377],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,5],
      [5,3,2],
      [6,2,1],
      [1,7,6],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.299,2.317],[-2.289,1.259]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 3.33,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.303,-2.297],[2.281,-1.27]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.7,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.281,-1.27],[1.299,2.317]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.289,1.259],[-1.303,-2.297]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.69,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "frederiksplein-2-amsterdam",
  name: "Frederiksplein 2 (Amsterdam)",
  description: "Frederiksplein 2 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00170/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002909?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
