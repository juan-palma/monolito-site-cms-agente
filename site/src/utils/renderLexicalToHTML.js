// utils/renderLexicalToHTML.js

function applyFormatting(txt, node) {
  // Caso 1: node.format es string (como 'bold', 'italic', etc.)
  if (typeof node.format === 'string') {
    if (node.format.includes('bold')) txt = `<strong>${txt}</strong>`;
    if (node.format.includes('italic')) txt = `<em>${txt}</em>`;
    if (node.format.includes('underline')) txt = `<u>${txt}</u>`;
    if (node.format.includes('strikethrough')) txt = `<s>${txt}</s>`;
  }

  // Caso 2: node.format es número (bitmask textFormat)
  if (typeof node.format === 'number') {
    if (node.format & 1) txt = `<strong>${txt}</strong>`;       // bold
    if (node.format & 2) txt = `<em>${txt}</em>`;               // italic
    if (node.format & 8) txt = `<u>${txt}</u>`;                 // underline
    if (node.format & 4) txt = `<s>${txt}</s>`;                 // strikethrough
    if (node.format & 16) txt = `<code>${txt}</code>`;          // code
  }

  // Caso 3: algunos nodos traen textFormat en vez de format
  if (typeof node.textFormat === 'number') {
    if (node.textFormat & 1) txt = `<strong>${txt}</strong>`;
    if (node.textFormat & 2) txt = `<em>${txt}</em>`;
    if (node.textFormat & 8) txt = `<u>${txt}</u>`;
    if (node.textFormat & 4) txt = `<s>${txt}</s>`;
    if (node.textFormat & 16) txt = `<code>${txt}</code>`;
  }

  return txt;
}

export function renderLexicalToHTML(lexicalData) {
  if (!lexicalData || !lexicalData.root) return '';

  function renderLexicalNode(node) {
    if (!node) return '';

    let html = '';

    switch (node.type) {
      case 'root':
        html = node.children.map(renderLexicalNode).join('');
        break;

      case 'paragraph':
        html = `<p>${node.children.map(renderLexicalNode).join('')}</p>`;
        break;

      case 'heading':
        html = `<${node.tag}>${node.children.map(renderLexicalNode).join('')}</${node.tag}>`;
        break;

      case 'text':
        let txt = node.text;
        txt = applyFormatting(txt, node);
        html = txt;
        break;

      case 'list':
        if (node.listType === 'bullet') {
          html = `<ul>${node.children.map(renderLexicalNode).join('')}</ul>`;
        } else {
          html = `<ol>${node.children.map(renderLexicalNode).join('')}</ol>`;
        }
        break;

      case 'listitem':
        html = `<li>${node.children.map(renderLexicalNode).join('')}</li>`;
        break;

      case 'quote':
        html = `<blockquote>${node.children.map(renderLexicalNode).join('')}</blockquote>`;
        break;

      case 'linebreak':
        html = `<br/>`;
        break;

      default:
        if (node.children) {
          html = node.children.map(renderLexicalNode).join('');
        }
        break;
    }

    return html;
  }

  return renderLexicalNode(lexicalData.root);
}
