class FastFetch {
  getInfo() {
    return {
      id: 'fastfetch',
      name: 'Fast Fetch',
      blocks: [
        {
          opcode: 'fetchToList',
          blockType: Scratch.BlockType.COMMAND,
          text: 'load [URL] into list [LIST]',
          arguments: {
            URL: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: 'https://githubusercontent.com'
            },
            LIST: {
              type: Scratch.ArgumentType.STRING,
              menu: 'listMenu'
            }
          }
        }
      ],
      menus: {
        listMenu: {
          acceptReporters: true,
          items: '_getLists'
        }
      }
    };
  }

  _getLists() {
    const lists = [];
    const targets = Scratch.vm.runtime.targets;
    for (const target of targets) {
      for (const varId in target.variables) {
        const variable = target.variables[varId];
        if (variable.type === 'list') {
          lists.push({ text: variable.name, value: variable.id });
        }
      }
    }
    return lists.length ? lists : [{ text: 'my list', value: 'my list' }];
  }

  async fetchToList(args, util) {
    const res = await fetch(args.URL, { cache: 'no-store' });
    const text = await res.text();
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const list = util.target.lookupVariableById(args.LIST) || util.target.lookupVariableByNameAndType(args.LIST, 'list');
    if (list) {
      list.value = lines;
    }
  }
}
Scratch.extensions.register(new FastFetch());
