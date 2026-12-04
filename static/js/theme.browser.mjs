import { Err, Ok } from "./result.mjs";

// Copyright (C) 2026  Seth Cooper (sethicus@proton.me)
// This program is free software; you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation; either version 2 of the License, or
// (at your option) any later version.
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
// You should have received a copy of the GNU General Public License along
// with this program; if not, see <https://www.gnu.org/licenses/>.

export var DefaultTheme;

(function(DefaultTheme) {
    DefaultTheme["Light"] = "light";
    DefaultTheme["Dark"] = "dark";
})(DefaultTheme || (DefaultTheme = {}));

/**
 * # Default Theme
 * ```typescript
 * Theme.default();
 * Theme.setTheme(DefaultTheme.Dark);
 * Theme.setTheme(DefaultTheme.Light);
 * ```
 *
 * # Custom Theme
 * ```typescript
 * enum Themes {
 *   Grey = "grey",
 *   Blue = "blue",
 *   Dark = "dark",
 * }
 *
 * Theme.new(Themes);
 * Theme.isTheme("dark"): boolean;
 * Theme.setTheme(Themes.Blue);
 * Theme.setTheme(Themes.Dark);
 * ```
 */ export class Theme {
    static current;
    static values=[];
    static modeButtons=[];
    constructor() {}
    /**  Configure the single global theme set. */    static new(themes) {
        Theme.values = Object.values(themes);
    }
    /**  Set theme to default: Dark or Light */    static default() {
        Theme.new(DefaultTheme);
    }
    /**  Check if variable is a valid theme. */    static isTheme(value) {
        return (typeof value === "string" || typeof value === "number") && Theme.values.includes(value);
    }
    /**  Get theme from local-storage. */    static getFromLS() {
        const value = window.localStorage.getItem("theme");
        if (value !== null && Theme.isTheme(value)) return Ok(value);
        return Err("No theme was set");
    }
    /**  Get theme from root html element. */    static getFromHtml() {
        const value = document.documentElement.dataset.theme;
        if (value !== void 0 && Theme.isTheme(value)) return Ok(value);
        return Err("No theme was set");
    }
    /**  Get theme. */    static getTheme() {
        return Theme.current;
    }
    /**  Set theme. */    static setTheme(theme) {
        if (!Theme.isTheme(theme)) throw new Error("Invalid theme");
        const storedTheme = String(theme);
        const next = String(Theme.nextTheme(theme));
        const label = next[0].toUpperCase() + next.slice(1);
        Theme.current = storedTheme;
        window.localStorage.setItem("theme", storedTheme);
        document.documentElement.dataset.theme = storedTheme;
        Theme.modeButtons.forEach(button => {
            button.textContent = `Change to ${label} Mode`;
        });
    }
    /**  Take the theme provided and skip to the next theme. */    static nextTheme(theme) {
        const index = Theme.values.indexOf(theme);
        if (index < 0 || Theme.values.length === 0) throw new Error("Invalid theme or no themes configured");
        return Theme.values[(index + 1) % Theme.values.length];
    }
}

// Configure the one global theme set before using the API.
Theme.default();

// Script for changing theme modes
(() => {
	  // Create theme change element
	  const modeChangeE = document.createElement("a");
    modeChangeE.style.cursor = "pointer";
    modeChangeE.style.textDecoration = "underline";
    modeChangeE.addEventListener("click", () => {
        const currentTheme = Theme.getFromHtml();
        currentTheme.d.ok && Theme.setTheme(Theme.nextTheme(currentTheme.d.value));
		});
    document.body.appendChild(modeChangeE);
	  Theme.modeButtons.push(modeChangeE);
	  // Set theme to current or default
    const savedTheme = Theme.getFromLS();
	  if (savedTheme.d.ok) { Theme.setTheme(savedTheme.d.value) }
	  else { Theme.setTheme(DefaultTheme.Light) }
})();

void 0;
