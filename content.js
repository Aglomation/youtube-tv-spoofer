// SPDX-License-Identifier: AGPL-3.0-only
// YouTube TV asks MediaSource.isTypeSupported() trick questions like "width=99999"
// to check if the device answers honestly. Firefox ignores the extra parameters and
// says yes to everything, so YouTube stops trusting it and caps playback at 720p30.
// Answer like a real 4K TV instead.

const mediaSource = window.wrappedJSObject.MediaSource;
const nativeIsTypeSupported = mediaSource.isTypeSupported;

const hdrScreen = () => window.matchMedia("(dynamic-range: high)").matches;
const upTo = (max) => (value) => Number(value) > 0 && Number(value) <= max;

const RULES = new Map([
    ["width", upTo(3840)],
    ["height", upTo(2160)],
    ["framerate", upTo(60)],
    ["bitrate", upTo(100_000_000)],
    ["channels", upTo(8)],
    ["eotf", (v) => v === "bt709" || (hdrScreen() && (v === "smpte2084" || v === "arib-std-b67"))],
    ["cryptoblockformat", (v) => v === "subsample"],
    ["decode-to-texture", (v) => v === "true" || v === "false"],
    ["tunnelmode", (v) => v === "false"],
    ["experimental", (v) => v === "allowed"],
]);

// the transfer field is 7th in vp09 codec strings and 8th in av01 ones, 16 = PQ, 18 = HLG
function isHdr(codecs) {
    return codecs.split(",").some((codec) => {
        const fields = codec.trim().split(".");
        const transfer = { vp09: fields[6], av01: fields[7] }[fields[0]];
        return transfer === "16" || transfer === "18";
    });
}

const unquote = (text = "") => text.trim().replace(/^"|"$/g, "").toLowerCase();

function isTypeSupported(type) {
    const [mime, ...params] = String(type).split(";");
    const kept = [mime];

    for (const param of params) {
        const [key, value] = param.split("=").map(unquote);

        if (key === "codecs") {
            // HDR on an SDR screen looks washed out
            if (isHdr(value) && !hdrScreen()) return false;
            kept.push(param);
        } else if (RULES.has(key) && !RULES.get(key)(value)) {
            return false;
        }
    }

    // Firefox only looks at the mime type and codecs anyway
    return nativeIsTypeSupported.call(mediaSource, kept.join(";"));
}

exportFunction(
    (type) => {
        try {
            return isTypeSupported(type);
        } catch {
            return nativeIsTypeSupported.call(mediaSource, type);
        }
    },
    mediaSource,
    { defineAs: "isTypeSupported" }
);
