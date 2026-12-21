import { describe, expect, it } from "vitest";
import { macSetupRedirect } from "../../src/lib/mac-setup-redirects";

describe("legacy mac-setup URLs", () => {
	it.each([
		["Python/", "python/"],
		["Python/pip.html", "python/pip/"],
		["Python/pip/index.html", "python/pip/"],
		["python/pip.html", "python/pip/"],
		["Homebrew/README.html", "homebrew/"],
		["Homebrew/Usage.html", "homebrew/usage/"],
		["iTerm/ack.html", "iterm/ack/"],
		["Docker/TipsAndTricks.html", "docker/tips-and-tricks/"],
		["Ruby/RubyGems.html", "ruby/rubygems/"],
		["SublimeText/SublimeLinter.html", "sublime-text/sublime-linter/"],
		["JetBrains%20IDEs/", "jetbrains-ides/"],
		["MySql/", "mysql/"],
		["Node.js/", "nodejs/"],
		["References/Contributors.html", "contributors/"],
		["index.html", ""],
	])("redirects %s to %s", (from, to) => {
		expect(macSetupRedirect(`/mac-setup/${from}`)).toBe(`/mac-setup/${to}`);
		expect(macSetupRedirect(`/mac-setup/${to}`)).toBeUndefined();
	});

	it.each([
		"/mac-setup/python/",
		"/mac-setup/python/pip",
		"/mac-setup/homebrew/cask/",
		"/mac-setup/assets/Iterm.png",
		"/mac-setup/Python/image.png",
		"/mac-setup/search/",
		"/mac-setup/unknown/",
		"/mac-setup/Python/unknown.html",
		"/mac-setup/Python/pip/extra/",
		"/mac-setup/__proto__/",
		"/mac-setup/constructor/",
		"/mac-setup/python/__proto__/",
		"/mac-setup/%ZZ/",
		"/mac-setup-other/Python/",
	])("leaves %s unchanged", (path) => {
		expect(macSetupRedirect(path)).toBeUndefined();
	});
});
