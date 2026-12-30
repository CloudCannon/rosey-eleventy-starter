---
layout: layouts/tags.html
eleventyExcludeFromCollections: false
# Built once per language with its own text, so nothing here has a Rosey key.
rosey_seo: false
hide_locale_switcher: true
pagination:
  data: collections.tagPages
  size: 1
  alias: tagPage
permalink: '{{ tagPage.url }}'
eleventyComputed:
  title: '{{ tagPage.name }}'
  locale: '{{ tagPage.locale }}'
  seo:
    page_description: "{{ translations[tagPage.locale].tag_page_description | default: 'Posts tagged on the Eleventy Multilingual Starter blog.' }}"
---
