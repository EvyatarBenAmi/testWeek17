import csv from "async-csv"
import fs, { readFile } from "fs/promises"

export async function loadToCSV() {
    try {
        const csvString = await fs.readFile("src/db/terrorData.csv", "utf-8")
        const rows = await csv.parse(csvString)
        return rows
    } catch (error) {
        console.log(error)
    }
};

export async function readFromDbJson() {
    try {
        const read = await readFile("src/db/resolt.json", "utf-8")
        const data = JSON.parse(read)
        return data
    } catch (error) {
        return `Error: ${error}`
    }
};

export async function writeToDbJson(data) {
    try {
        await fs.writeFile("src/db/resolt.json", JSON.stringify(data), "utf-8")
    } catch (error) {
        console.log(error);
        return `Error: ${error}`
    }
};