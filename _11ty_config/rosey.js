// Translations for text with no on-page editor. Each filter returns JSON for a
// `data-rosey-value*` attribute, which the connector's `write-locales` copies
// into the locale files. Blanks are left out, so they show the English.
const escapeAttr = (value) =>
	JSON.stringify(value)
		.replace(/&/g, "&amp;")
		.replace(/"/g, "&quot;")
		.replace(/</g, "&lt;");

// One field across locales: { fr: { title: "…" } } -> { fr: "…" }.
function localeValues(translations, field) {
	return Object.fromEntries(
		Object.entries(translations || {})
			.map(([locale, fields]) => [locale, fields?.[field]])
			.filter(([, value]) => typeof value === "string" && value.trim()),
	);
}

function titleValues(title, seo, site, siteTranslations) {
	const titles = localeValues(seo?.translations, "title");
	const formats = localeValues(siteTranslations, "title_format");
	const defaultFormat = site.site_title
		? `{title} | ${site.site_title}`
		: "{title}";
	const locales = new Set([...Object.keys(titles), ...Object.keys(formats)]);
	return Object.fromEntries(
		[...locales].map((locale) => [
			locale,
			(formats[locale] ?? defaultFormat).replace(
				"{title}",
				() => titles[locale] ?? title,
			),
		]),
	);
}

// A page with its own English description doesn't fall back to the default's
// translation.
function descriptionValues(seo, siteTranslations) {
	return {
		...(seo?.page_description
			? {}
			: localeValues(siteTranslations, "default_description")),
		...localeValues(seo?.translations, "page_description"),
	};
}

module.exports = {
	roseyValue: (translations, field) =>
		escapeAttr(localeValues(translations, field)),
	roseyTitleValue: (...args) => escapeAttr(titleValues(...args)),
	roseyDescriptionValue: (...args) =>
		escapeAttr({ content: descriptionValues(...args) }),
};
