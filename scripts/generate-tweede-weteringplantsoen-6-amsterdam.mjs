// Tweede Weteringplantsoen 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180092",
  origin: [121311.93,485744.33],
  groundHeight: 43.807,
  groundSamplePoints: [[-0.474,-4.313],[-1.296,-4.223],[0.347,-4.403],[-0.589,-5.357]],
  groundNapM: 0.817,
  parts: [
  {
    vertices: [
      [-1.313,3.156,-0.55],
      [1.971,2.792,-0.55],
      [1.352,-2.832,-0.55],
      [1.188,-2.828,-0.55],
      [1.158,-3.131,-0.55],
      [-1.969,-2.788,-0.55],
      [1.971,2.792,3.537],
      [-1.313,3.156,3.542],
      [-1.969,-2.788,3.512],
      [1.352,-2.832,3.508],
      [1.188,-2.828,3.508],
      [1.158,-3.131,3.507],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [1,6,9],
      [9,2,1],
      [10,3,2],
      [2,9,10],
      [3,10,11],
      [11,4,3],
      [11,5,4],
      [5,11,8],
      [6,7,10],
      [10,9,6],
      [8,11,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.971,-2.791],[1.316,-3.151]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.83,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.47,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringplantsoen-6-amsterdam",
  name: "Tweede Weteringplantsoen 6",
  description: "De gevel aan de waterzijde is circa 3,31 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00801/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
