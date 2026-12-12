// Pand bij Nieuwe Vaart (208086) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012208086",
  origin: [125334.97,486773.35],
  groundHeight: 43.589,
  groundSamplePoints: [[-0.445,-3.321],[0.806,-3.49],[-1.697,-3.153],[-0.585,-4.362]],
  groundNapM: 0.599,
  parts: [
  {
    vertices: [
      [-2.767,-1.643,-0.55],
      [-2.234,2.322,-0.55],
      [2.53,1.681,-0.55],
      [2.509,1.567,-0.55],
      [2.755,1.529,-0.55],
      [2.238,-2.316,-0.55],
      [-2.234,2.322,3.339],
      [-2.767,-1.643,3.33],
      [2.238,-2.316,3.334],
      [2.755,1.529,3.343],
      [2.509,1.567,3.343],
      [2.53,1.681,3.343],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,1,0],
      [1,7,6],
      [4,9,8],
      [8,5,4],
      [3,10,9],
      [9,4,3],
      [11,10,2],
      [3,2,10],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [7,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.768,-1.647],[2.237,-2.32]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.29,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-nieuwe-vaart-208086-amsterdam",
  name: "Pand bij Nieuwe Vaart (208086)",
  description: "De gevel aan de waterzijde is circa 5,05 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/01/12/TMX7316010203-002416/pano_0004_000098/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
