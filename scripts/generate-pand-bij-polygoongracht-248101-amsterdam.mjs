// Pand bij Polygoongracht (248101) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248101",
  origin: [128811.5,485352.8],
  groundHeight: 44.63,
  groundSamplePoints: [[-1.88,-2.151],[-1.502,-2.479],[-2.257,-1.823],[-2.568,-2.944]],
  groundNapM: 1.64,
  parts: [
  {
    vertices: [
      [1.75,0.473,-0.55],
      [-0.239,-1.791,-0.55],
      [-1.75,-0.48,-0.55],
      [0.237,1.786,-0.55],
      [-0.239,-1.791,2.532],
      [1.75,0.473,2.49],
      [0.237,1.786,2.516],
      [-1.75,-0.48,2.558],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.75,-0.476],[-0.239,-1.788]],
    margin: 0.16,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.86,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-polygoongracht-248101-amsterdam",
  name: "Pand bij Polygoongracht (248101)",
  description: "De gevel aan de waterzijde is circa 2,0 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000615/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
