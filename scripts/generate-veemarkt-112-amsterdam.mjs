// Veemarkt 112 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012066664",
  origin: [124466.05,486723.96],
  groundHeight: 44.273,
  groundSamplePoints: [[0.029,-7.362],[1.913,-7.354],[-1.856,-7.371],[0.033,-8.412]],
  groundNapM: 1.283,
  parts: [
  {
    vertices: [
      [3.792,-5.985,-0.55],
      [-3.747,-6.02,-0.55],
      [-3.802,5.998,-0.55],
      [3.738,6.03,-0.55],
      [0.667,6.017,-0.55],
      [3.762,0.612,-0.55],
      [3.738,6.03,6.578],
      [0.667,6.017,4.321],
      [0.667,6.017,5.727],
      [0.046,3.057,4.349],
      [0.046,3.057,5.565],
      [-3.802,5.998,4.3],
      [-3.747,-6.02,4.423],
      [3.792,-5.985,4.46],
      [1.709,0.819,4.38],
      [1.709,0.819,6.033],
      [3.762,0.612,4.392],
      [3.762,0.612,6.603],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [5,2,4],
      [2,5,1],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [2,11,4],
      [7,4,11],
      [11,2,1],
      [1,12,11],
      [12,1,0],
      [0,13,12],
      [10,9,14],
      [14,15,10],
      [15,14,16],
      [16,17,15],
      [3,6,16],
      [16,5,3],
      [17,16,6],
      [5,16,0],
      [13,0,16],
      [10,15,6],
      [6,8,10],
      [17,6,15],
      [11,12,9],
      [9,7,11],
      [13,16,14],
      [9,12,14],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.747,-6.029],[3.792,-5.995]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.75,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.39,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "veemarkt-112-amsterdam",
  name: "Veemarkt 112",
  description: "De gevel aan de waterzijde is circa 7,54 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000233/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
