const defaultMarkdown = [
  "# Welcome to Markdown Previewer",
  "## Sub-heading Example",
  "",
  "Visit [freeCodeCamp](https://www.freecodecamp.org) to learn more.",
  "",
  "Here is some `inline code` in a sentence.",
  "",
  "```js",
  "function greet(name) {",
  "  return 'Hello, ' + name;",
  "}",
  "```",
  "",
  "- First list item",
  "- Second list item",
  "",
  "> This is a blockquote example.",
  "",
  "![freeCodeCamp Logo](https://cdn.freecodecamp.org/testable-projects-fcc/images/fcc_secondary.svg)",
  "",
  "**This text is bold!**",
  "",
  "Line one",
  "Line two"
].join("\n");

const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
marked.setOptions({ breaks: true });

function render() {
  preview.innerHTML = marked.parse(editor.value);
}

editor.value = defaultMarkdown;
render();
editor.addEventListener("input", render);