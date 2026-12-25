/**
 * Client-side smart portrait background removal (flood-fill from borders + feathering)
 * Works 100% offline inside the Android APK WebView so any user photo can pop out
 * of the 3D glossy app icon frames just like the reference screenshot.
 */
export async function removePhotoBackground(
  dataUrl: string,
  tolerance: number = 32,
  keepLargestOnly: boolean = true
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const maxDim = 420;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // Sample top and upper side edges for background color estimation
      const samples: Array<[number, number, number]> = [];
      for (let x = 0; x < w; x += Math.max(1, Math.floor(w / 24))) {
        const i = x * 4;
        samples.push([data[i], data[i + 1], data[i + 2]]);
      }
      for (let y = 0; y < Math.floor(h * 0.72); y += Math.max(1, Math.floor(h / 20))) {
        const li = y * w * 4;
        const ri = (y * w + (w - 1)) * 4;
        samples.push([data[li], data[li + 1], data[li + 2]]);
        samples.push([data[ri], data[ri + 1], data[ri + 2]]);
      }

      const colorDistToSamples = (r: number, g: number, b: number) => {
        let min = 9999;
        for (let s = 0; s < samples.length; s++) {
          const [sr, sg, sb] = samples[s];
          const d = Math.abs(r - sr) + Math.abs(g - sg) + Math.abs(b - sb);
          if (d < min) min = d;
        }
        return min;
      };

      const visited = new Uint8Array(w * h);
      const alpha = new Uint8Array(w * h).fill(255);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      const push = (x: number, y: number) => {
        const idx = y * w + x;
        if (!visited[idx]) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      // Seed border pixels (avoid bottom center where torso usually touches edge)
      for (let x = 0; x < w; x++) push(x, 0);
      for (let y = 0; y < Math.floor(h * 0.85); y++) {
        push(0, y);
        push(w - 1, y);
      }

      const maxEdgeDist = tolerance * 2.8;
      const stepTol = Math.max(10, tolerance * 0.75);

      while (head < tail) {
        const idx = queue[head++];
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];

        const dSample = colorDistToSamples(r, g, b);
        if (dSample > maxEdgeDist) continue;

        alpha[idx] = 0;
        const x = idx % w;
        const y = (idx - x) / w;

        const neighbors: Array<[number, number]> = [
          [x - 1, y],
          [x + 1, y],
          [x, y - 1],
          [x, y + 1],
        ];
        for (const [nx, ny] of neighbors) {
          if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
          const nIdx = ny * w + nx;
          if (visited[nIdx]) continue;
          const np = nIdx * 4;
          const stepDiff =
            Math.abs(data[np] - r) +
            Math.abs(data[np + 1] - g) +
            Math.abs(data[np + 2] - b);
          if (stepDiff <= stepTol) {
            visited[nIdx] = 1;
            queue[tail++] = nIdx;
          }
        }
      }

      // Optional: remove tiny disconnected noise specks
      if (keepLargestOnly) {
        const compSeen = new Uint8Array(w * h);
        let bestCount = 0;
        let bestId = -1;
        const compIds = new Int32Array(w * h);
        let currentId = 1;
        const cQueue = new Int32Array(w * h);

        for (let i = 0; i < w * h; i++) {
          if (alpha[i] > 20 && !compSeen[i]) {
            let cHead = 0;
            let cTail = 0;
            cQueue[cTail++] = i;
            compSeen[i] = 1;
            compIds[i] = currentId;
            while (cHead < cTail) {
              const cur = cQueue[cHead++];
              const cx = cur % w;
              const cy = (cur - cx) / w;
              if (cx > 0) {
                const n = cur - 1;
                if (alpha[n] > 20 && !compSeen[n]) {
                  compSeen[n] = 1;
                  compIds[n] = currentId;
                  cQueue[cTail++] = n;
                }
              }
              if (cx < w - 1) {
                const n = cur + 1;
                if (alpha[n] > 20 && !compSeen[n]) {
                  compSeen[n] = 1;
                  compIds[n] = currentId;
                  cQueue[cTail++] = n;
                }
              }
              if (cy > 0) {
                const n = cur - w;
                if (alpha[n] > 20 && !compSeen[n]) {
                  compSeen[n] = 1;
                  compIds[n] = currentId;
                  cQueue[cTail++] = n;
                }
              }
              if (cy < h - 1) {
                const n = cur + w;
                if (alpha[n] > 20 && !compSeen[n]) {
                  compSeen[n] = 1;
                  compIds[n] = currentId;
                  cQueue[cTail++] = n;
                }
              }
            }
            if (cTail > bestCount) {
              bestCount = cTail;
              bestId = currentId;
            }
            currentId++;
          }
        }
        if (bestId !== -1 && bestCount > w * h * 0.05) {
          for (let i = 0; i < w * h; i++) {
            if (compIds[i] !== bestId) alpha[i] = 0;
          }
        }
      }

      // Soft 1-pixel edge feather
      const softAlpha = new Uint8Array(alpha);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x;
          if (alpha[i] === 255) {
            const sum =
              alpha[i - 1] +
              alpha[i + 1] +
              alpha[i - w] +
              alpha[i + w];
            if (sum < 1020) {
              softAlpha[i] = Math.round((alpha[i] * 2 + sum) / 6);
            }
          }
        }
      }

      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          data[i * 4 + 3] = softAlpha[i];
          if (softAlpha[i] > 25) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Trim transparent borders for crisp pop-out framing
      if (maxX > minX && maxY > minY) {
        const cw = maxX - minX + 1;
        const ch = maxY - minY + 1;
        const out = document.createElement('canvas');
        out.width = cw;
        out.height = ch;
        const octx = out.getContext('2d');
        if (octx) {
          octx.drawImage(canvas, minX, minY, cw, ch, 0, 0, cw, ch);
          resolve(out.toDataURL('image/png'));
          return;
        }
      }

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load image for cutout'));
    img.src = dataUrl;
  });
}

/**
 * Downscale a user-selected image so it fits cleanly inside localStorage even on mobile.
 */
export async function compressImageForStorage(
  dataUrl: string,
  maxDim: number = 480,
  quality: number = 0.85
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
