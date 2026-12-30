const PAYLOAD = "eyJuYW1lIjoiU2FqaXRoYSBIZXNoYW4iLCJoYW5kbGUiOiJAaGVzaGFuc2FqaXRoYSIsInRlbXBsYXRlIjoiQXRlbGllciBFbmdpbmVlcmluZyBQb3J0Zm9saW8iLCJyZXBvIjoiaHR0cHM6Ly9naXRodWIuY29tL2hlc2hhbnNhaml0aGEvYXRlbGllci1wb3J0Zm9saW8iLCJzdHVkaW8iOiJodHRwczovL2dpdGh1Yi5jb20vaGVzaGFuc2FqaXRoYSIsImxpY2Vuc2UiOiJNSVQifQ==";
const CHECKSUM = "45410494";

export interface Attribution {
  name: string;
  handle: string;
  template: string;
  repo: string;
  studio: string;
  license: string;
}

function fingerprint(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

export function readAttribution(): Attribution {
  if (fingerprint(PAYLOAD) !== CHECKSUM) {
    throw new Error("Template attribution integrity check failed. Restore lib/core/attribution.ts.");
  }
  const bytes = Uint8Array.from(atob(PAYLOAD), (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes)) as Attribution;
}

export function attributionBanner(): string {
  const credit = readAttribution();
  const safe = (value: string) => value.replace(/--+/g, "-").replace(/[<>]/g, "");
  return [
    "<!--",
    "  +----------------------------------------------------------+",
    "  |   /\\      ATELIER  ENGINEERING  PORTFOLIO                |",
    "  |  /--\\     Open source template                           |",
    "  +----------------------------------------------------------+",
    `    Template : ${safe(credit.template)}`,
    `    Creator  : ${safe(credit.name)}`,
    `    Handle   : ${safe(credit.handle)}`,
    `    Studio   : ${safe(credit.studio)}`,
    `    Source   : ${safe(credit.repo)}`,
    `    License  : ${safe(credit.license)}`,
    "-->",
  ].join("\n");
}
