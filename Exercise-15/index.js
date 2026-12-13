import fs from "fs/promises";
import fsn from 'fs';
import path from 'path';

let basePath = 'D:\\sigma\\Exercises\\web-development-exercises\\Exercise-15';
let files = await fs.readdir(basePath)

for (const element of files) {
    console.log(element);
    let ext = element.split('.').at(-1)
    // console.log(ext);
    if (ext != "js" && ext != 'json' && ext != 'md' && element.split(".").length > 1) {
        let folder = path.join(basePath, ext)
        await fs.mkdir(folder, { recursive: true })
        let oldPath = path.join(basePath, element)
        let newPath = path.join(folder, element)
        await fs.rename(oldPath, newPath)
    }
}




