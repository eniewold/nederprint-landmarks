// Pand 12173732 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173732",
  origin: [120692.42,488173.28],
  groundHeight: 43.614,
  groundSamplePoints: [[2.121,0.484],[2.286,-0.24],[1.956,1.208],[3.145,0.717]],
  groundNapM: 0.624,
  source: "PDOK",
  sourceUrl: "https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen",
  attribution: "Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd.",
  parts: [
  {
    vertices: [
      [1.0906,-1.2493,2.1261],
      [0.4326,1.6472,2.1271],
      [-1.1851,1.2774,2.127],
      [-1.1851,1.2774,-0.55],
      [0.4326,1.6472,-0.55],
      [1.0906,-1.2493,-0.55],
      [-0.5272,-1.6191,2.126],
      [-0.5272,-1.6191,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173732-amsterdam", "Pand 12173732 (Amsterdam)", "Pand 12173732 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", []);
