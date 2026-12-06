---
layout: post
title:  "URL & Title Copier: Share Links That Paste as Links"
date:   2026-12-06 12:00:00
categories: Chrome Extension Clipboard Markdown Slack
---

How often do you copy a link to share with someone? You grab the URL from the address bar, paste it into Slack or an email, and end up with a long string of characters that tells the reader nothing. If you want it to look nice, you go back for the page title, paste that too, then turn the title into a link by hand. That gets tedious fast.

So I built a small Chrome extension that does it in one click: the URL & Title Copier ([Chrome Web Store][chrome-web-store]). It copies the current page's title and URL together, and pastes as a real clickable link wherever rich text is supported, such as Slack, Teams, Gmail, Google Docs and Notion.

## How it works

![URL & Title Copier popup showing the page title, URL and Plain, Markdown and HTML copy buttons](/assets/images/2026-12-06-url-title-copier-popup.png)

Click the extension icon and pick a format, or use a keyboard shortcut without opening anything:

| Format | Result | Mac | Windows / Linux |
|---|---|---|---|
| Plain | `Page Title — https://example.com` | `Ctrl+Shift+C` | `Alt+Shift+C` |
| Markdown | `[Page Title](https://example.com)` | `Ctrl+Shift+M` | `Alt+Shift+M` |
| HTML | `<a href="https://example.com">Page Title</a>` | `Ctrl+Shift+H` | `Alt+Shift+H` |

Every copy puts two versions on the clipboard: a rich-text link, and the plain-text format you picked. Apps that understand rich text paste a clean linked title, while plain-text places like a code editor or terminal get the Markdown, HTML or plain version. The shortcuts work even when your cursor is in the address bar.

Each format is a template you can change in the extension's settings using `{title}` and `{url}`. For example, `{title} ({url})` or `- [{title}]({url})` for a Markdown list. Titles are escaped for each format, so a page title with brackets or angle brackets won't break your Markdown or HTML.

## Private by design

Everything happens locally in your browser. The extension makes no network requests and collects no data. It only reads the active tab's title and URL when you ask it to copy.

## Get it

Install it from the [Chrome Web Store][chrome-web-store]. It also works in other Chromium browsers such as Edge and Brave. The source is on [GitHub][github-project], and the latest version is [1.2.0][latest-release]. Feel free to open issues or pull requests with ideas. Happy sharing!

[chrome-web-store]: https://chromewebstore.google.com/detail/url-title-copier/dbaegibejfngnlolimkiafgjabcegpgp
[github-project]: https://github.com/DFieldFL/chrome-url-title-copy
[latest-release]: https://github.com/DFieldFL/chrome-url-title-copy/releases/tag/1.2.0
