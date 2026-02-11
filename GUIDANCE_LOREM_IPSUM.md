# Lorem Ipsum Generator
Welcome to the Lorem Ipsum Generator app!

This awesome app is supposed to do just one thing - generate the "Lorem ipsum" text letter by letter.

However, it's broken! Your task is to fix the bugs described below.

You're only allowed to make changes in the App.tsx file. There is just 1 more file here, api.ts, which imitates an API backend call.

# Bugs

Please fix the bugs in order - from 1 to 3.

1. Nothing happens when I press the button.

   Expected: letters are displayed

2. Rapidly pressing the "Get next letter" button multiple times makes the letters get replaced. Sometimes only a single letter is added to the string. Each button press should add a letter, even when clicked in quick succession (note: order doesn't matter for now).

3. The letters are in an incorrect order.

    Interaction: Press the button quickly 5 times
    
    What's displayed: the string is something like "oLmer"
    
    Expected: the string should be: "Lorem"
