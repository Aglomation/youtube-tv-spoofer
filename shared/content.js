// SPDX-License-Identifier: AGPL-3.0-only
// YouTube TV tests MediaSource.isTypeSupported() with impossible values like "width=99999".
// Browsers ignore those parameters and say yes, so YouTube stops trusting them and caps playback at 720p30.

(() => {
    const pageWindow = window.wrappedJSObject ?? window;
    const mediaSource = pageWindow.MediaSource;
    const browserIsTypeSupported = mediaSource.isTypeSupported;

    const SDR_TRANSFER = "bt709";
    const HDR_TRANSFERS = ["smpte2084", "arib-std-b67"];
    const HDR_TRANSFER_CODES = ["16", "18"];
    const TRANSFER_FIELD_INDEX = { vp09: 6, av01: 7 };

    const hasHdrScreen = () => window.matchMedia("(dynamic-range: high)").matches;
    const upTo = (max) => (value) => Number(value) > 0 && Number(value) <= max;
    const oneOf = (...allowed) => (value) => allowed.includes(value);
    const unquote = (text = "") => text.trim().replace(/^"|"$/g, "").toLowerCase();

    const TV_LIMITS = new Map([
        ["width", upTo(3840)],
        ["height", upTo(2160)],
        ["framerate", upTo(60)],
        ["bitrate", upTo(100_000_000)],
        ["channels", upTo(8)],
        ["eotf", (transfer) => transfer === SDR_TRANSFER || (HDR_TRANSFERS.includes(transfer) && hasHdrScreen())],
        ["cryptoblockformat", oneOf("subsample")],
        ["decode-to-texture", oneOf("true", "false")],
        ["tunnelmode", oneOf("false")],
        ["experimental", oneOf("allowed")],
    ]);

    function isHdrCodec(codec) {
        const fields = codec.trim().split(".");
        const transferCode = fields[TRANSFER_FIELD_INDEX[fields[0]]];
        return HDR_TRANSFER_CODES.includes(transferCode);
    }

    function isWithinTvLimits([key, value]) {
        if (key === "codecs") {
            return hasHdrScreen() || !value.split(",").some(isHdrCodec);
        }

        const isAllowed = TV_LIMITS.get(key);
        return !isAllowed || isAllowed(value);
    }

    function answerLikeA4kTv(type) {
        const params = String(type).split(";").slice(1);
        const parsedParams = params.map((param) => param.split("=").map(unquote));

        return parsedParams.every(isWithinTvLimits) && browserIsTypeSupported.call(mediaSource, type);
    }

    function isTypeSupported(type) {
        try {
            return answerLikeA4kTv(type);
        } catch {
            return browserIsTypeSupported.call(mediaSource, type);
        }
    }

    const isFirefox = typeof exportFunction === "function";

    if (isFirefox) {
        exportFunction(isTypeSupported, mediaSource, { defineAs: "isTypeSupported" });
    } else {
        mediaSource.isTypeSupported = isTypeSupported;
    }
})();
