// Tussen de Bogen 32 in Amsterdam. RD-assen, lokale meters.
// AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176812",
  origin: [120960.82,488588.28],
  groundHeight: 44.227,
  groundSamplePoints: [[3.027,3.332],[6.47,0.131],[-0.416,6.533],[3.742,4.101]],
  groundNapM: 1.237,
  source: "AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities",
  attribution: "AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/.",
  sourceNote: "Bebouwde ruimte onder het spoorviaduct. Actuele BAG-contour op het PDOK-maaiveld, bovenzijde op de lokale helling van het spoor uit AHN. Het spoor en de bovenleiding zijn buiten het pandmodel gehouden.",
  deck: "rail",
  heightCheck: {"samples":316,"delta":[0.02,0.03,0.04],"roofFraction":1.0,"measured":5.98,"model":5.97},
  courts: 0,
  parts: [
  {
    vertices: [
      [-8.987,4.037,4.7571],
      [4.803,-8.747,4.7149],
      [8.994,-4.059,4.7175],
      [8.994,-4.059,-0.55],
      [4.803,-8.747,-0.55],
      [-8.987,4.037,-0.55],
      [-4.778,8.745,4.7597],
      [-4.778,8.745,-0.55],
    ],
    faces: [
      [0,1,2],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [3,4,5],
      [3,5,7],
      [6,0,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.994,-4.059],[-4.778,8.745]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,4.04,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.68,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-32-amsterdam",
  name: "Tussen de Bogen 32",
  description: "De gevel aan de waterzijde is circa 18,8 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/21/TMX7316010203-001973/pano_0000_000219/equirectangular/panorama_4000.jpg"],
});
