export class RegexParser {
  constructor(input) {
    this.input = input;
    this.pos = 0;
  }

  peek() {
    return this.input[this.pos];
  }

  consume() {
    return this.input[this.pos++];
  }

  parse() {
    try {
      return this.parseAlternative();
    } catch {
      return null;
    }
  }

  parseAlternative() {
    const nodes = [this.parseTerm()];
    while (this.pos < this.input.length && this.peek() === '|') {
      this.consume();
      nodes.push(this.parseTerm());
    }
    return nodes.length === 1 ? nodes[0] : { type: 'Alternative', body: nodes };
  }

  parseTerm() {
    const nodes = [];
    // CRITICAL FIX 1: ensure standard !== (not full-width lookalike)
    while (this.pos < this.input.length && this.peek() !== '|' && this.peek() !== ')') {
      nodes.push(this.parseFactor());
    }
    return nodes.length === 1 ? nodes[0] : { type: 'Term', body: nodes };
  }

  parseFactor() {
    const base = this.parseAtom();
    if (this.pos < this.input.length && ['*', '+', '?', '{'].includes(this.peek())) {
      return this.parseQuantifier(base);
    }
    return base;
  }

  parseQuantifier(base) {
    const char = this.consume();
    const type = char === '*' || char === '+' ? 'Infinite' : 'Finite';
    return { type: 'Quantifier', symbol: char, body: base, infinite: type === 'Infinite' };
  }

  parseAtom() {
    const char = this.peek();
    if (char === '(') {
      this.consume();
      if (this.peek() === '?') {
        this.consume();
        if (this.peek() === ':') this.consume();
      }
      const body = this.parseAlternative();
      if (this.peek() === ')') this.consume();
      return { type: 'Group', body };
    }
    if (char === '.') {
      this.consume();
      return { type: 'Dot', value: '.' };
    }
    if (char === '\\') {
      this.consume();
      const esc = this.consume();
      return { type: 'Escaped', value: esc };
    }
    if (!char) return { type: 'End' };
    return { type: 'Char', value: this.consume() };
  }
}

export const analyzeAST = (ast) => {
  if (!ast) return false;
  let isDangerous = false;

  const walk = (node, insideQuantifier = false) => {
    if (!node || isDangerous) return;

    if (node.type === 'Alternative') {
      let qCount = 0;
      node.body.forEach((child) => {
        if (child.type === 'Quantifier' && child.infinite) qCount++;
        walk(child, insideQuantifier);
      });
      if (qCount >= 2) isDangerous = true;
      return;
    }

    if (node.type === 'Quantifier' && node.infinite) {
      if (insideQuantifier) {
        isDangerous = true;
        return;
      }
      walk(node.body, true);
      return;
    }

    if (node.type === 'Group' || node.type === 'Term') {
      if (Array.isArray(node.body)) node.body.forEach((c) => walk(c, insideQuantifier));
      else walk(node.body, insideQuantifier);
    }
  };

  walk(ast);
  return isDangerous;
};

export const checkVulnerability = (regexStr) => {
  if (!regexStr) return 'idle';
  const parser = new RegexParser(regexStr);
  const ast = parser.parse();
  if (analyzeAST(ast)) return 'danger';
  if (/(\.[\*\+]).*(\.[\*\+])/.test(regexStr)) return 'danger';
  if (/[\*\+][^|]*\|[^|]*[\*\+]/.test(regexStr)) return 'danger';
  return 'safe';
};

export const getEvilChar = (regex) => {
  // CRITICAL FIX 2
  if (!regex) return 'x';

  if (regex.includes('\\s')) return ' ';
  if (regex.includes('\\d')) return '1';
  if (regex.includes('a')) return 'a';
  if (regex.includes('b')) return 'b';
  const match = regex.match(/[a-zA-Z0-9]/);
  return match ? match[0] : 'x';
};
