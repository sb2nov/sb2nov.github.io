// Legacy GitBook paths that still receive search traffic. Only recognized guide
// pages are normalized; asset names and unknown URLs keep their original casing.
const sections: Record<string, { route: string; pages?: Record<string, string> }> = {
	apps: { route: "apps", pages: { octave: "octave", settings: "settings" } },
	bashcompletion: { route: "bash-completion" },
	cpp: { route: "cpp" },
	docker: { route: "docker", pages: { tipsandtricks: "tips-and-tricks", usefulcommands: "useful-commands" } },
	emacs: { route: "emacs" },
	git: { route: "git", pages: { gitignore: "gitignore" } },
	go: { route: "go" },
	heroku: { route: "heroku" },
	homebrew: { route: "homebrew", pages: { cask: "cask", usage: "usage" } },
	iterm: { route: "iterm", pages: { ack: "ack", fzf: "fzf", tree: "tree", zsh: "zsh" } },
	java: { route: "java", pages: { sdkman: "sdkman" } },
	jetbrainsides: { route: "jetbrains-ides" },
	latex: { route: "latex" },
	mysql: { route: "mysql" },
	myysql: { route: "mysql" },
	nodejs: { route: "nodejs" },
	postgresql: { route: "postgresql" },
	python: { route: "python", pages: { ipython: "ipython", numpy: "numpy", pip: "pip", virtualenv: "virtualenv" } },
	references: { route: "references", pages: { contributors: "/contributors" } },
	ruby: { route: "ruby", pages: { rubygems: "rubygems" } },
	rust: { route: "rust" },
	scala: { route: "scala" },
	security: { route: "security" },
	sublimetext: {
		route: "sublime-text",
		pages: { packages: "packages", plugins: "plugins", preferences: "preferences", sublimelinter: "sublime-linter" },
	},
	systempreferences: { route: "system-preferences" },
	vagrant: { route: "vagrant" },
	vim: { route: "vim" },
	visualstudiocode: { route: "visual-studio-code" },
	xcode: { route: "xcode" },
};

function legacyKey(segment: string): string {
	return segment.toLowerCase().replace(/[ .-]/g, "");
}

export function macSetupRedirect(pathname: string): string | undefined {
	if (!pathname.startsWith("/mac-setup/")) return;
	const relative = pathname.slice("/mac-setup/".length);
	if (relative === "index.html" || relative === "README.html") return "/mac-setup/";
	const parts = relative
		.replace(/\/$/, "")
		.replace(/\/index\.html$/, "")
		.replace(/\.html$/, "")
		.split("/");
	if (parts.length > 2) return;
	let root: string;
	try {
		root = decodeURIComponent(parts[0]);
	} catch {
		return;
	}
	const key = legacyKey(root);
	if (!Object.hasOwn(sections, key)) return;
	const section = sections[key];
	let route = section.route;
	const page = parts[1];
	if (page && page.toLowerCase() !== "index" && page.toLowerCase() !== "readme") {
		const pageKey = legacyKey(page);
		if (!section.pages || !Object.hasOwn(section.pages, pageKey)) return;
		const target = section.pages[pageKey];
		route = target.startsWith("/") ? target.slice(1) : `${route}/${target}`;
	}
	const destination = `/mac-setup/${route}/`;
	// Leave canonical lowercase paths to GitHub Pages, including its slash rules.
	if (pathname !== destination && pathname !== destination.slice(0, -1)) return destination;
}
