// SPDX-License-Identifier: AGPL-3.0-only
const TV_URL = "https://www.youtube.com/tv";
const TV_PATTERN = "*://www.youtube.com/tv*";
const BADGE_GREEN = "#2e7d32";

const isTvUrl = (url) => Boolean(url) && new URL(url).pathname.startsWith("/tv");

async function focusOrOpenTv() {
    const [tvTab] = await chrome.tabs.query({ url: TV_PATTERN });

    if (tvTab) {
        await chrome.tabs.update(tvTab.id, { active: true });
        await chrome.windows.update(tvTab.windowId, { focused: true });
    } else {
        await chrome.tabs.create({ url: TV_URL });
    }
}

function showOnBadge(tabId, change, tab) {
    if (change.status && isTvUrl(tab.url)) {
        chrome.action.setBadgeText({ tabId, text: "ON" });
    }
}

chrome.action.setBadgeBackgroundColor({ color: BADGE_GREEN });
chrome.action.onClicked.addListener(focusOrOpenTv);
chrome.tabs.onUpdated.addListener(showOnBadge);
