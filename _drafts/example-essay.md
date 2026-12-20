---
# Template for a new essay. To publish: copy to _posts/YYYY-MM-DD-short-slug.md
# and fill in the front matter. Drafts in _drafts/ are never published.
title: What safety cases for automated driving can teach frontier AI
description: Lessons from validating ML perception and planning, and where they stop applying.
tags: [safety cases]
---

An opening paragraph that states the question and why it matters. Essays are set
in a narrow serif column, so keep paragraphs short.

## A section heading

Body text supports normal Markdown: *emphasis*, **strong**, [links](https://example.com),
and lists:

- first point
- second point

> A pull quote or block quote looks like this.

Code is rendered in a monospace block:

```python
def reading_time(words: int) -> int:
    return max(1, words // 200)
```

## Footnotes and images

Kramdown footnotes work too.[^1] Images go in `/images/essays/` and are referenced
with `![Alt text](/images/essays/file.png)`.

[^1]: Like this one.
