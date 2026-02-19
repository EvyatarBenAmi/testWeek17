import { loadToCSV, readFromDbJson, writeToDbJson } from "../dal/fsDal.js"


export const loadTeroeDB = async (req, res) => {
    try {
        const data = await loadToCSV()
        const nweData = data.slice(0, 50)
        return res.send(nweData)
    } catch (error) {
        console.log(error);
    }
};

export const saveResolt = async (req, res) => {
    try {
        const { score } = req.body
        const data = {
            score,
            date: new Date(Date.now())
        }
        const oldData = await readFromDbJson()
        oldData.push(data)
        await writeToDbJson(oldData)
        res.send("send successful")
    } catch (error) {
        console.log(error);
    }
};

