# Fast-Structures

A Penguinmod extension giving flexible tools for data management. It includes Objects (in which you can store custom fields) and enums (creating new keys, enums, etc), while being extremely easy to use.

Every function is very self explanatory, so I won't go into full depth for each of them. But here's how they work and what they are:

## Objects

Objects are just collections of custom data. Store fields in them, retrieve and modify them too! :3

For example, you could have a custom object with the fields of x, y, health, and damage, compressed into one object so that you don't need to store messy separate variables for each field. Since data is stored separately, you can easily create custom data for specific purposes without thinking about other data.

## Enums

Enums are values (stored as integers) that can be retrieved using a key. Their key purpose is to really just be used to track states and use in if statements.

For example, you could create a new key to an enum called 'walking', then store it into a variable. Then, instead of checking if he variable is equal to a value, you can check if the variable is equal to a certain key in the enum. It avoids string comparisons to keep it fast by storing keys as plain numbers. You can also check if a key exists inside an enum to make sure the right value is being used!

## Using it in your project

In your project, go to the extensions in the bottom left corner. Then, click `load a custom extension`, and then copy paste the code or download and then drag and drop the file 'main.js'. It'll create a new block category called 'Fast Structures' that you can then use in your project!

> Make sure to tick 'run as unsandboxed' or else it might not run!
