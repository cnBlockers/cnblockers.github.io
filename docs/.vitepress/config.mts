import { defineConfig } from "vitepress"

const releases = "https://github.com/cnBlockers/cnBlock/releases"

export default defineConfig({
    title: "cnBlock",
    lang: "en",
    description: "Hides Chinese content on any website.",
    cleanUrls: true,
    head: [
        ["link", { rel: "icon", href: "/favicon.ico", sizes: "32x32" }],
        ["link", { rel: "icon", type: "image/png", href: "/icon.png", sizes: "128x128" }],
        ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
    ],

    // A page takes the first locale whose path it starts with, so cnblock/ja comes first
    locales: {
        "cnblock/ja": {
            label: "日本語",
            lang: "ja",
            link: "/cnblock/ja/",
            description:
                "あらゆるWebサイトで中国語・中国系のコンテンツを非表示にするブラウザ拡張機能",
            themeConfig: {
                nav: [
                    { text: "判定のしくみ", link: "/cnblock/ja/how-it-works" },
                    { text: "中国系の企業", link: "/cnblock/ja/companies" },
                    { text: "リリースノート", link: releases },
                    { text: "プライバシーポリシー", link: "/cnblock/ja/privacy-policy" },
                ],
                outline: { level: [2, 3], label: "目次" },
                darkModeSwitchLabel: "表示モード",
                lightModeSwitchTitle: "ライトモードに切り替え",
                darkModeSwitchTitle: "ダークモードに切り替え",
                sidebarMenuLabel: "メニュー",
                returnToTopLabel: "トップに戻る",
                langMenuLabel: "言語を変更",
                skipToContentLabel: "本文へ移動",
            },
        },
        cnblock: {
            label: "English",
            lang: "en",
            link: "/cnblock/",
            description: "Hides Chinese content on any website.",
            themeConfig: {
                nav: [
                    { text: "How cnBlock Decides", link: "/cnblock/how-it-works" },
                    { text: "China-linked Companies", link: "/cnblock/companies" },
                    { text: "Release Notes", link: releases },
                    { text: "Privacy Policy", link: "/cnblock/privacy-policy" },
                ],
            },
        },
    },

    themeConfig: {
        logo: "/icon.png",
        socialLinks: [{ icon: "github", link: "https://github.com/cnBlockers/cnBlock" }],
        outline: [2, 3],
        docFooter: { prev: false, next: false },
        footer: { copyright: "© 2026 The cnBlock Authors" },
    },
})
