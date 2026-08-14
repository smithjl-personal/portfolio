/**
 * Returns a random integer between min (inclusive) and max (inclusive).
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function getRandomInt(min, max) {
	min = Math.ceil(min);
	max = Math.floor(max);
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Returns a random character from the below options.
 * @returns {string} A single character.
 */
export function getRandomChar() {
	const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
	const index = Math.floor(Math.random() * chars.length);
	return chars.charAt(index);
}

/**
 * Strings are immutable in JavaScript. This function is a workaround that allows replacement of a character
 * at a given position in a string.
 * @param {string} str The input string.
 * @param {number} index The index of the string we are 'mutating'.
 * @param {string} chr Single character that we are replacing in the string.
 * @returns {string} The new modified string.
 */
export function setCharAt(str, index, chr) {
	if (index > str.length - 1) return str;
	return str.substring(0, index) + chr + str.substring(index + 1);
}

/* Theme toggle helpers -------------------------------------------------- */
const THEME_KEY = "theme";

function getStoredTheme() {
	try {
		return localStorage.getItem(THEME_KEY);
	} catch (e) {
		return null;
	}
}

function getPreferredTheme() {
	const stored = getStoredTheme();
	if (stored) return stored;
	return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
}

export function applyTheme(theme) {
	document.documentElement.setAttribute("data-theme", theme);
	const btn = document.querySelector(".theme-toggle");
	if (btn) {
		const icon = btn.querySelector("i");
		if (icon) {
			icon.classList.remove("fa-moon", "fa-sun");
			icon.classList.add(theme === "dark" ? "fa-moon" : "fa-sun");
		}
		btn.setAttribute("aria-pressed", theme === "dark");
	}
}

export function toggleTheme() {
	const current = document.documentElement.getAttribute("data-theme") || getPreferredTheme();
	const next = current === "dark" ? "light" : "dark";
	try {
		localStorage.setItem(THEME_KEY, next);
	} catch (e) {
		// ignore
	}
	applyTheme(next);
}

export function initThemeToggle() {
	// Apply initial theme choice.
	const initial = getPreferredTheme();
	applyTheme(initial);

	// Wire up the toggle button.
	const btn = document.querySelector(".theme-toggle");
	if (btn) {
		btn.addEventListener("click", function (e) {
			e.preventDefault();
			toggleTheme();
		});
	}
}
