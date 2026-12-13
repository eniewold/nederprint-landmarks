// Pand 12254460 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254460",
  origin: [121888.05,486854.13],
  groundHeight: 43.985,
  groundSamplePoints: [[-1.54,-2.251],[-2.761,-1.422],[-0.319,-3.08],[-2.13,-3.12]],
  groundNapM: 0.995,
  parts: [
  {
    vertices: [
      [3.225,-0.535,-0.55],
      [1.66,-2.804,-0.55],
      [-3.223,0.511,-0.55],
      [-1.676,2.791,-0.55],
      [1.66,-2.804,3.094],
      [3.225,-0.535,3.157],
      [-1.676,2.791,3.153],
      [-3.223,0.511,3.09],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.224,0.524],[1.66,-2.792]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.42,0.626]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254460-amsterdam",
  name: "Pand 12254460 (Amsterdam)",
  description: "Pand 12254460 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250130_0915_Track35_Sphere_00115/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
