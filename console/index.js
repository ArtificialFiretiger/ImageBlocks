
import readline from 'readline';
import { loadData, addBlock, deleteBlock } from './storage.js';
import { generateMarvelBatch, generateNatureBatch } from './engines.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const clear = () => process.stdout.write('\x1Bc');

const mainMenu = () => {
  clear();
  console.log('\x1b[36m%s\x1b[0m', '=== PROMPTFORGE CLI ===');
  console.log('1. List All Blocks');
  console.log('2. Add New Block');
  console.log('3. Delete a Block');
  console.log('4. Run Marvel Engine (Batch)');
  console.log('5. Run Nature Engine (Batch)');
  console.log('q. Quit');
  console.log('-----------------------');
  
  rl.question('Select an option: ', (choice) => {
    switch (choice.toLowerCase()) {
      case '1': listBlocks(); break;
      case '2': promptAddBlock(); break;
      case '3': promptDeleteBlock(); break;
      case '4': runEngine('marvel'); break;
      case '5': runEngine('nature'); break;
      case 'q': process.exit();
      default: mainMenu();
    }
  });
};

const listBlocks = () => {
  const { blocks } = loadData();
  clear();
  console.log('\x1b[33m%s\x1b[0m', '--- PROMPT BLOCKS ---');
  if (blocks.length === 0) {
    console.log('Library is empty.');
  } else {
    blocks.forEach((b, i) => {
      console.log(`${i + 1}. [${b.tag}${b.subTag ? '/' + b.subTag : ''}] ${b.title}`);
      console.log(`   "${b.content}"`);
      console.log(`   ID: ${b.id}\n`);
    });
  }
  rl.question('Press Enter to return...', () => mainMenu());
};

const promptAddBlock = () => {
  clear();
  console.log('--- ADD NEW BLOCK ---');
  rl.question('Title: ', (title) => {
    rl.question('Tag: ', (tag) => {
      rl.question('Sub Tag (Optional): ', (subTag) => {
        rl.question('Content: ', (content) => {
          if (title && tag && content) {
            addBlock({ title, tag, subTag, content });
            console.log('\x1b[32m%s\x1b[0m', 'Block saved!');
          } else {
            console.log('\x1b[31m%s\x1b[0m', 'Missing required fields.');
          }
          setTimeout(mainMenu, 1000);
        });
      });
    });
  });
};

const promptDeleteBlock = () => {
  const { blocks } = loadData();
  clear();
  console.log('--- DELETE BLOCK ---');
  blocks.forEach((b, i) => console.log(`${i + 1}. ${b.title} (${b.id})`));
  rl.question('Select number to delete (or c to cancel): ', (num) => {
    const idx = parseInt(num) - 1;
    if (blocks[idx]) {
      deleteBlock(blocks[idx].id);
      console.log('\x1b[31m%s\x1b[0m', 'Block deleted.');
    }
    mainMenu();
  });
};

const runEngine = (type) => {
  clear();
  console.log(`--- ${type.toUpperCase()} ENGINE ---`);
  rl.question('How many prompts to generate? (default 20): ', (countStr) => {
    const count = parseInt(countStr) || 20;
    const result = type === 'marvel' ? generateMarvelBatch(count) : generateNatureBatch(count);
    clear();
    console.log('\x1b[35m%s\x1b[0m', `GENERATED ${count} PROMPTS:`);
    console.log('---------------------------------');
    console.log(result);
    console.log('---------------------------------');
    console.log('1. Save to library as a new block');
    console.log('2. Return to menu');
    rl.question('Select: ', (opt) => {
      if (opt === '1') {
        addBlock({
          title: `${type.charAt(0).toUpperCase() + type.slice(1)} Batch ${Date.now()}`,
          tag: 'Batch',
          subTag: type,
          content: result
        });
        console.log('\x1b[32m%s\x1b[0m', 'Batch saved to library.');
        setTimeout(mainMenu, 1000);
      } else {
        mainMenu();
      }
    });
  });
};

mainMenu();
