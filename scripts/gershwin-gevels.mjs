// De bestaande 3DBAG-geometrie en de gemeten gevel aan het water blijven
// behouden. Zoek op elke verdieping ook naar terugliggende en geknikte gevels.
import { canalBuilding } from "./grachtenpand.mjs";
import { windowCuts } from "./zuidas-kantoren.mjs";

export async function gershwinBuilding(survey, facades, metadata, rhythm) {
  const roofs = [];
  for (const { vertices, faces } of survey.parts) {
    for (const [i, j, k] of faces) {
      const [x, y, z] = vertices[i];
      const [u, v, w] = vertices[j].map((n, d) => n - vertices[i][d]);
      const [a, b, c] = vertices[k].map((n, d) => n - vertices[i][d]);
      const det = u * b - v * a;
      if (det > 1e-6) roofs.push({ x, y, z, u, v, w, a, b, c, det });
    }
  }
  function heightAt(east, north) {
    let high = 0;
    for (const { x, y, z, u, v, w, a, b, c, det } of roofs) {
      const s = ((east - x) * b - (north - y) * a) / det;
      const t = (u * (north - y) - v * (east - x)) / det;
      if (s >= 0 && t >= 0 && s + t <= 1) high = Math.max(high, z + s * w + t * c);
    }
    return high;
  }

  // De meetlijn betreft alleen de lage watergevel, niet de toren erboven.
  function isMeasured(x, y, z) {
    return facades.some(({ line: [[a, b], [c, d]], storeys }) => {
      if (z >= storeys.at(-1)[1] - 0.18) return false;
      const t = Math.max(0, Math.min(1, ((x-a)*(c-a) + (y-b)*(d-b)) / ((c-a)**2 + (d-b)**2)));
      return Math.hypot(x - a - t*(c-a), y - b - t*(d-b)) < 0.65;
    });
  }

  await canalBuilding({
    ...survey,
    facadeCuts: shell => windowCuts(shell, [], rhythm, [], { heightAt, isMeasured }),
    showcase: { place: "Amsterdam", category: "skyline", added: "2026-12-15" },
  }, facades, metadata);
}
