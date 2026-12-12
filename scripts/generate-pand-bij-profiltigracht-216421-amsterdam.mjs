// Pand bij Profiltigracht (216421) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012216421",
  origin: [128486.19,485421.87],
  groundHeight: 45.471,
  groundSamplePoints: [[1.79,4.216],[-3.946,-2.322]],
  groundNapM: 2.481,
  parts: [
  {
    vertices: [
      [0.187,-4.157,-0.55],
      [-4.137,-0.363,-0.55],
      [-0.181,4.147,-0.55],
      [4.143,0.352,-0.55],
      [-4.137,-0.363,2.937],
      [0.187,-4.157,2.823],
      [4.143,0.352,2.822],
      [-0.181,4.147,2.936],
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
    line: [[-0.181,4.15],[-4.137,-0.359]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.25,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-profiltigracht-216421-amsterdam",
  name: "Pand bij Profiltigracht (216421)",
  description: "De gevel aan de waterzijde is circa 6,0 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2018/05/18/TMX7316010203-000743/pano_0000_000464/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
