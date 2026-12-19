class FastFetch {
  getInfo() {
    return {
      id: 'fastfetch',
      name: 'Fast Fetch',
      blocks: [
        {
          opcode: 'getText',
          blockType: Scratch.BlockType.REPORTER,
          text: 'fast get [URL]',
          arguments: {
            URL: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: 'https://githubusercontent.com'
            }
          }
        }
      ]
    };
  }

  async getText(args) {
    const res = await fetch(args.URL, { cache: 'no-store' });
    return await res.text();
  }
}
Scratch.extensions.register(new FastFetch());
