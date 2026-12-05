import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "screenshot.png");
const outputDir = "/output";
const target = join(outputDir, "entry.png");

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

// The competition gate, checked here before anything is written: a whole
// PNG, at most 1 MiB and 1024 by 1024 pixels. Dimensions come from the
// PNG header itself (IHDR), so no image library is needed.
function checkGate(bytes: Buffer): void {
  const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (bytes.length < 33 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error("screenshot.png is not a whole PNG file");
  }
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("screenshot.png has no IHDR chunk");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width > 1024 || height > 1024) {
    throw new Error(`screenshot.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  if (bytes.length > 1048576) {
    throw new Error(`screenshot.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  console.log(`gate check: PNG ${width}x${height}, ${bytes.length} bytes`);
}

if (!existsSync(source)) {
  throw new Error("screenshot.png is missing from the entry repository");
}

const sourceBytes = readFileSync(source);
checkGate(sourceBytes);

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

const targetBytes = readFileSync(target);
if (sourceBytes.length !== targetBytes.length) {
  throw new Error("copied entry.png differs in size from screenshot.png");
}
if (sha256(sourceBytes) !== sha256(targetBytes)) {
  throw new Error("copied entry.png differs in sha256 from screenshot.png");
}

const size = statSync(target).size;
console.log(`entry.png written: ${size} bytes, sha256 ${sha256(targetBytes)}`);
