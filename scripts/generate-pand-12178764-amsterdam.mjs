// Pand 12178764 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178764",
  origin: [121610.38,486377.07],
  groundHeight: 43.932,
  groundSamplePoints: [[1.051,-3.4],[3.292,-2.715],[-1.19,-4.085],[1.358,-4.404]],
  groundNapM: 0.942,
  parts: [
  {
    vertices: [
      [5.141,-0.738,-0.55],
      [-3.824,-3.478,-0.55],
      [-5.096,0.795,-0.55],
      [3.862,3.445,-0.55],
      [-3.824,-3.478,2.983],
      [5.141,-0.738,2.979],
      [3.862,3.445,2.956],
      [-5.096,0.795,2.959],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.826,-3.479],[5.139,-0.739]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.3,0.557]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.86,3.445],[-5.098,0.795]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.28,0.556]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-5.098,0.795],[-3.826,-3.479]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.28,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178764-amsterdam",
  name: "Pand 12178764 (Amsterdam)",
  description: "Pand 12178764 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
