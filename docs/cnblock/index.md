# cnBlock

cnBlock is a browser extension that hides Chinese content on any website.

## Install

| Chrome                                                                    | Edge                                                                 | Firefox                                                            |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [![Available in the Chrome Web Store][cws-img]{width=198 height=60}][cws] | [![Get it from Microsoft Edge][edge-img]{width=226 height=60}][edge] | [![Get the add-on for Firefox][amo-img]{width=172 height=60}][amo] |

[cws]: https://chromewebstore.google.com/detail/oondbgdckgnijklignemhffjlkioodgp
[cws-img]: /cnblock/images/chrome-web-store.png
[edge]: https://microsoftedge.microsoft.com/addons/detail/cfjhbdjkjeapgmhgaljakgeppkhfhlaa
[edge-img]: /cnblock/images/microsoft-edge-add-ons.png
[amo]: https://addons.mozilla.org/firefox/addon/cnblock/
[amo-img]: /cnblock/images/firefox-add-ons.png

## Permissions

| Permission                  | Use                                                          |
| --------------------------- | ------------------------------------------------------------ |
| `storage`                   | Stores cnBlock’s settings and the results of website lookups |
| `activeTab`                 | Lets the popup find the current tab and its website          |
| `declarativeNetRequest`     | Blocks access to China-linked websites                       |
| `http://*/*`, `https://*/*` | Finds and hides Chinese content on all websites              |

## How cnBlock works

cnBlock uses the four methods below to hide Chinese content and block connections to [China-linked websites](#what-to-hide). For details, see [How cnBlock Decides](./how-it-works).

| Method              | What it does                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| **Text filter**     | Hides Chinese text and links to China-linked websites                                               |
| **Name filter**     | Hides items that mention a China-linked company or product (off by default)                         |
| **Website scripts** | Checks sellers, developers, and more that text alone can’t tell, website by website, and hides them |
| **Domain block**    | Blocks China-linked websites before they load                                                       |

## Popup

<img src="/cnblock/images/popup-en.png" alt="cnBlock popup" width="320">

| Item                         | What it does                                                                              |
| ---------------------------- | ----------------------------------------------------------------------------------------- |
| **Website name**             | The website in the current tab                                                            |
| **On/off switch**            | Turns cnBlock on or off for this website. Shift-click turns it on or off for all websites |
| **Status**                   | Shows whether cnBlock is on or off, or not available on this page, with the version below |
| **Default for all websites** | The mode used on all websites                                                             |
| **Mode for this website**    | The mode used only on this website. Click it again to go back to the default              |
| **Hidden Items** (☰)        | Opens the list of items hidden on this page in its own window, with how many there are    |
| **Options** (⚙)              | Opens the Options page                                                                    |

### Hidden Items

<img src="/cnblock/images/list-en.png" alt="Hidden Items window" width="420">

- Lists the items hidden on this page and why, and follows the page as it changes.
- Point at an item to outline it on the page. Click it to scroll the page to it and show it for a few seconds.
- For an item hidden by a name, **Allow** always allows that name on all websites.

## Options

The **?** next to an item opens its part of [How cnBlock Decides](./how-it-works). The icons next to the title open this website and the release notes.

| Item                                          | What it does                                                            |
| --------------------------------------------- | ----------------------------------------------------------------------- |
| **Turn on cnBlock**                           | Turns cnBlock on or off for all websites                                |
| **Show the hidden count on the toolbar icon** | Shows on the toolbar icon how many items were hidden in the current tab |

### Default mode

| Item      | How blocked items look                                                    |
| --------- | ------------------------------------------------------------------------- |
| **Hide**  | Items are not shown                                                       |
| **Blur**  | Items are shown blurred (default)                                         |
| **Mark**  | Items are outlined with a dashed line and stay usable                     |
| **Empty** | Items are hidden, but their space stays blank so the layout doesn’t break |

<img src="/cnblock/images/blur.png" alt="An item blurred in Blur mode" width="495">
<img src="/cnblock/images/mark.png" alt="An item outlined in Mark mode" width="495">

### What to hide

| Item                                             | What it does                                                                |
| ------------------------------------------------ | --------------------------------------------------------------------------- |
| **Chinese text**                                 | Hides posts, articles, and other items with Chinese text                    |
| └ **Show Traditional Chinese**                   | Hides only Simplified Chinese                                               |
| **Names of China-linked companies and products** | Hides items that mention a China-linked company or product (off by default) |
| └ **Choose Names** ↗                             | Opens the list of all names in a new tab. See [Choose Names](#choose-names) |
| **Block pages of China-linked websites**         | Blocks China-linked websites before they load                               |
| **Links to China-linked websites**               | Hides links to China-linked websites                                        |

> China-linked websites are websites of companies founded or based in China, and websites whose domain ends in `.cn`, `.中国`, or `.中國`.

### Choose Names

<img src="/cnblock/images/names-en.png" alt="Choose Names page" width="960">

- Checked names are hidden. Uncheck a name to always allow it on all websites.
- The check box in the header turns all shown names on or off.
- **Search** shows names that match all words. Put `!` before a word to leave it out, or write `/regex/` for a regular expression.
- The genre chips show only names in those genres. **Always Allowed** shows only unchecked names.
- The filter button turns the search and chips on or off, keeping what they hold.
- Click a company or website in a row to add it to the search, or a genre to pick its chip.
- Click a column header to sort by it. Click again to reverse, and a third time to go back.
- **Columns** shows or hides the Company, Genre, Seen On, and Last Seen columns. Seen On and Last Seen are hidden at first.
- A name with a dotted underline has other meanings, so it is hidden only with a second sign nearby, like “China” or another listed name.

### Website lookups

- All are off by default.
- When turned on, cnBlock asks the website you’re on about sellers, developers, authors, and more, to tell more accurately whether they’re based in China.
- See the [Privacy Policy](./privacy-policy#website-lookups) for details.
- The X and pixiv lookups use private APIs, so the website may restrict your account. Use them at your own risk.

| Website    | What cnBlock asks                               | What it hides                      |
| ---------- | ----------------------------------------------- | ---------------------------------- |
| **Amazon** | Seller’s address, phone, and name               | Products by sellers based in China |
| **Steam**  | Game’s developer and publisher                  | Games by studios based in China    |
| **X**      | Author’s account location and connection source | Posts by accounts based in China   |
| **pixiv**  | Artist’s profile                                | Works by artists based in China    |

### Mode per website

- You can set a mode per website. Enter one website and mode per line.
- Set the mode to one of these four:
    - `hide`
    - `blur`
    - `mark`
    - `empty`
- Websites not in the list use the default mode.

```text
youtube.com hide
news.yahoo.co.jp blur
news.example.com mark
```

> cnBlock runs on a listed website even if it is turned off on the parent domain. The more specific domain wins, so in the example above, `news.example.com` runs with `mark` even if `example.com` is in [Websites to turn off](#websites-to-turn-off) below.

### Websites to turn off

Enter one website per line where cnBlock should not run. In the example below, `www.example.com` is turned off too.

```text
example.com
```
