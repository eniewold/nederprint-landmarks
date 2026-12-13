// Kattenburgerkruisstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170329",
  origin: [123145.54,487267.39],
  groundHeight: 44.269,
  groundSamplePoints: [[3.902,-3.872],[2.93,-4.852],[4.875,-2.892],[4.648,-4.611]],
  groundNapM: 1.279,
  parts: [
  {
    vertices: [
      [-0.998,4.893,-0.55],
      [4.889,-0.951,-0.55],
      [1.0,-4.87,-0.55],
      [-4.887,0.972,-0.55],
      [1.0,-4.87,3.369],
      [4.889,-0.951,3.389],
      [-4.887,0.972,3.357],
      [-0.998,4.893,3.377],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,4],
      [4,2,1],
      [6,3,2],
      [2,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.889,-0.961],[-1.051,4.829]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.7,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 3.34,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.999,-4.881],[4.889,-0.961]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.595]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.051,4.829],[-4.888,0.962]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.68,0.588]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.888,0.962],[0.999,-4.881]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.68,0.62]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kattenburgerkruisstraat-6-amsterdam",
  name: "Kattenburgerkruisstraat 6 (Amsterdam)",
  description: "Kattenburgerkruisstraat 6 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01845/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005499?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
