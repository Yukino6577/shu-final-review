import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import katex from 'katex';

const dataDir = path.resolve('src/data');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.ts')) files.push(full);
  }
}
walk(dataDir);

let totalExpr = 0;
const errors = [];

function checkExpr(expr, file, prop, displayMode) {
  totalExpr++;
  try {
    katex.renderToString(expr, {
      displayMode,
      throwOnError: true,
      strict: false,
      trust: false,
    });
  } catch (err) {
    errors.push({ file: path.relative(process.cwd(), file), prop, expr, message: err.message });
  }
}

function scanText(text, file, prop) {
  let i = 0;
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 2;
      continue;
    }
    if (text[i] === '$' && text[i + 1] === '$') {
      const end = text.indexOf('$$', i + 2);
      if (end === -1) {
        errors.push({ file: path.relative(process.cwd(), file), prop, expr: text.slice(i, i + 40), message: 'Unclosed $$' });
        break;
      }
      checkExpr(text.slice(i + 2, end).trim(), file, prop, true);
      i = end + 2;
      continue;
    }
    if (text[i] === '$') {
      let end = i + 1;
      while (end < text.length) {
        if (text[end] === '\\') {
          end += 2;
          continue;
        }
        if (text[end] === '$') break;
        end++;
      }
      if (end >= text.length) {
        errors.push({ file: path.relative(process.cwd(), file), prop, expr: text.slice(i, i + 40), message: 'Unclosed $' });
        break;
      }
      checkExpr(text.slice(i + 1, end).trim(), file, prop, false);
      i = end + 1;
      continue;
    }
    i++;
  }
  // Check for control chars caused by unescaped \f, \t, \r, \b, \v inside TS string literals
  if (/[\x08\x0c\x0b]/.test(text)) {
    errors.push({
      file: path.relative(process.cwd(), file),
      prop,
      expr: text.replace(/\n/g, ' ').slice(0, 80),
      message: 'Control char detected (likely single-escaped \\frac / \\vec / \\theta / \\beta!)',
    });
  }
}

for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  function visit(node) {
    if (ts.isPropertyAssignment(node) && ts.isStringLiteral(node.initializer)) {
      const propName = node.name.getText(sf);
      const val = node.initializer.text;
      if (propName === 'latex') {
        checkExpr(val, file, propName, true);
        if (/[\x08\x0c\x0b]/.test(val)) {
          errors.push({ file: path.relative(process.cwd(), file), prop: propName, expr: val, message: 'Control char in latex' });
        }
      } else if (['prompt', 'analysis', 'answer', 'text', 'content', 'summary', 'note', 'keyTakeaway', 'warning'].includes(propName)) {
        scanText(val, file, propName);
      }
    } else if (ts.isStringLiteral(node) && node.parent && ts.isArrayLiteralExpression(node.parent)) {
      const grandParent = node.parent.parent;
      if (grandParent && ts.isPropertyAssignment(grandParent)) {
        const gpName = grandParent.name.getText(sf);
        if (['highlights', 'pitfalls'].includes(gpName)) {
          scanText(node.text, file, gpName);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
}

console.log(`Scanned ${files.length} data files, ${totalExpr} KaTeX expressions.`);
if (errors.length === 0) {
  console.log('ALL MATH EXPRESSIONS PASSED!');
} else {
  console.log(`FOUND ${errors.length} ISSUES:`);
  for (const e of errors) {
    console.log(`- [${e.file}] (${e.prop}): ${e.message}`);
    console.log(`  expr: ${e.expr}`);
  }
  process.exit(1);
}
