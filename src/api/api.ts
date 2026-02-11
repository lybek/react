let isLonger = false;
function getNextResponseTime() {
  const add = isLonger ? 1500 : 1;
  isLonger = !isLonger;
  return Math.floor(Math.random() * (1100 - 150 + add)) + 150;
}

const LOREM_IPSUM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum';
let index = 0;

function getNextLetterOfLoremIpsum() {
  const nextLetter = LOREM_IPSUM[index];
  index = ++index % LOREM_IPSUM.length;
  return nextLetter;
}

export async function fetchNextLetter(): Promise<string> {
  const nextLetter: string = getNextLetterOfLoremIpsum();
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(nextLetter);
    }, getNextResponseTime());
  })
}