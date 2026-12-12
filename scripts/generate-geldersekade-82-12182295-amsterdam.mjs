// Geldersekade 82 · pand 182295 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182295",
  origin: [121902.67,487492.7],
  groundHeight: 44.728,
  groundSamplePoints: [[-3.063,-1.211],[2.083,-2.6]],
  groundNapM: 1.738,
  parts: [
  {
    vertices: [
      [-2.484,0.998,-0.55],
      [1.139,2.433,-0.55],
      [2.491,-0.982,-0.55],
      [-1.132,-2.417,-0.55],
      [1.139,2.433,3.626],
      [-2.484,0.998,3.553],
      [2.491,-0.982,3.568],
      [-1.132,-2.417,3.495],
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
    line: [[2.492,-0.986],[1.139,2.43]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.9,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.54,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.131,-2.421],[2.492,-0.986]],
    margin: 0.31,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.84,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "geldersekade-82-12182295-amsterdam",
  name: "Geldersekade 82 · pand 182295",
  description: "De gevel aan de waterzijde is circa 3,67 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000460/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
