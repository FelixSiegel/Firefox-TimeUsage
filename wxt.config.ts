import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "wxt";

export default defineConfig({
    manifest: {
        name: "BrowserTime",
        description:
            "Displays a ranking list of time you spend on websites of current day.",
        permissions: ["tabs", "idle", "notifications", "storage"],
        browser_specific_settings: {
            gecko: {
                id: "{d46e9d00-224d-4911-9565-86c1985a5f5f}",
            },
        },
    },
    vite: () => ({
        plugins: [preact(), tailwindcss()],
    }),
    webExt: {
        openDevtools: true,
        chromiumArgs: [],
        firefoxArgs: [],
        firefoxPref: {
            "ui.popup.disable_autohide": true,
        },
    },
});
