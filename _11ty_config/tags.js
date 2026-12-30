// Required here, not read from `collections` or global data, because the Visual
// Editor's bundle has the filters but not the data files.
const tags = require("../src/_data/blog_tags.json");

// A blank translation shows the English.
function tagName(slug, locale) {
	const tag = tags.find((item) => item.slug === slug);
	return tag?.translations?.[locale] || tag?.name || slug || "";
}

module.exports = { tagName };
