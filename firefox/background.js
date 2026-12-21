// SPDX-License-Identifier: AGPL-3.0-only
const SWITCH_USER_AGENT = "Mozilla/5.0 (Nintendo Switch; WebApplet) AppleWebKit/613.0 (KHTML, like Gecko) NF/6.0.3.30.3 NintendoBrowser/5.1.0.54290";
const TV_URL = "https://www.youtube.com/tv";
const TV_PATTERN = "*://www.youtube.com/tv*";
const BADGE_GREEN = "#2e7d32";

function spoofUserAgent({ requestHeaders }) {
    const userAgent = requestHeaders.find(({ name }) => name.toLowerCase() === "user-agent");

    if (userAgent) {
        userAgent.value = SWITCH_USER_AGENT;
    }

    return { requestHeaders };
}

async function focusOrOpenTv() {
    const [tvTab] = await browser.tabs.query({ url: TV_PATTERN });

    if (tvTab) {
        await browser.tabs.update(tvTab.id, { active: true });
        await browser.windows.update(tvTab.windowId, { focused: true });
    } else {
        await browser.tabs.create({ url: TV_URL });
    }
}

function showOnBadge(tabId) {
    browser.browserAction.setBadgeText({ tabId, text: "ON" });
}

browser.webRequest.onBeforeSendHeaders.addListener(
    spoofUserAgent,
    { urls: [TV_PATTERN] },
    ["blocking", "requestHeaders"]
);
browser.browserAction.setBadgeBackgroundColor({ color: BADGE_GREEN });
browser.browserAction.onClicked.addListener(focusOrOpenTv);
browser.tabs.onUpdated.addListener(showOnBadge, { urls: [TV_PATTERN], properties: ["status"] });
