// A CSS selector for an element a check finds itself, built the same way by every check that reports such elements.

// Runs in the page: the element's unique id, or tag:nth-of-type steps up to the nearest ancestor with a unique id.
export function cssSelectorFor(element) {
  const steps = [];
  for (let node = element; node && node.nodeType === 1 && node !== document.documentElement; node = node.parentElement) {
    if (node.id && document.querySelectorAll(`#${CSS.escape(node.id)}`).length === 1) {
      steps.unshift(`#${CSS.escape(node.id)}`);
      break;
    }
    const tag = node.tagName.toLowerCase();
    const sameTag = [...(node.parentElement?.children ?? [])].filter((sibling) => sibling.tagName === node.tagName);
    steps.unshift(sameTag.length > 1 ? `${tag}:nth-of-type(${sameTag.indexOf(node) + 1})` : tag);
  }
  return steps.join(' > ');
}

// Calls pageFunction(selectorFor, argument) in the page. Both functions go as source text, as page.evaluate sends one,
// so nothing is added to the page and its content security policy does not apply.
export function evaluateWithSelector(page, pageFunction, argument) {
  return page.evaluate(`(${pageFunction})(${cssSelectorFor}, ${JSON.stringify(argument)})`);
}
