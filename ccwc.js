#!/usr/bin/env node
import fs from 'fs';

function count(text, option, fileName = "") {
    const bytes = Buffer.byteLength(text);
    const lines = text.split("\n").length - 1;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const characters = text.length;

    switch (option) {
        case "-c":
            console.log(`${bytes} ${fileName}`); break;

        case "-l":
            console.log(`${lines} ${fileName}`); break;

        case "-w":
            console.log(`${words} ${fileName}`); break;

        case "-m":
            console.log(`${characters} ${fileName}`); break;

        default:
            console.log(`${lines} ${words} ${bytes} ${fileName}`); break;

    }
}

const args = process.argv.slice(2);

let option = null;
let file = null;

if (args.length === 1) {
    if (args[0].startsWith("-")) {
        option = args[0];
    } else {
        file = args[0];
    }
} else if (args.length === 2) {
    option = args[0];
    file = args[1];
}

if (file) {
    try {
        const buffer = fs.readFileSync(file);
        count(buffer.toString(), option, file);
    } catch (err) {
        console.error(`Error reading file "${file}": ${err.message}`);
        process.exit(1);
    }
} else {
    let input = "";

    process.stdin.on("data", chunk => {
        input += chunk;
    });

    process.stdin.on("end", () => {
        count(input, option);
    });
}