# Exercise 15 - File Organizer using Node.js

## Description
This exercise demonstrates how to organize files inside a directory using Node.js.

The program reads all the files from a specified directory, identifies their file extensions, creates separate folders based on those extensions, and moves the files into their respective folders.

## Concepts Used
- Node.js
- File System Module (`fs/promises`)
- Path Module (`path`)
- Asynchronous Programming (`async/await`)
- Directory Creation (`mkdir`)
- File Renaming and Moving (`rename`)
- Loops and Conditional Statements

## How It Works
1. Read all files from the specified directory using `readdir()`.
2. Extract the file extension using `split()` and `at()`.
3. Skip JavaScript files, JSON files, and files without extensions.
4. Create folders based on the file extensions using `mkdir()`.
5. Move files into their respective folders using `rename()`.

## Example

**Before Execution:**
```text
Exercise-15/
├── sample1.zip
├── sample2.zip
├── sample1.pdf
├── sample-empty.pdf
├── file_example_PNG_400kB.png
└── sample-2s.wav
```

**After Execution:**
```text
Exercise-15/
├── pdf/
│   ├── sample1.pdf
│   └── sample-empty.pdf
├── png/
│   └── file_example_PNG_400kB.png
└── wav/
    └── sample-2s.wav
```

## How to Run

1. Make sure Node.js is installed.
2. Update the `basePath` in `index.js` with your directory path.
3. Open the terminal in the Exercise-15 folder.
4. Run the following command:

```bash
node index.js
```

## Author
Shreedhara MG