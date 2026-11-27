import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

interface DataFileRequirement {
    lastId: number,
    lastCreateTimeStamp: number
}
interface ResultMsg<C = any> {
    code: number,
    message: string,
    data?: C
}

interface OptionData {
    [key: string]: any
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class DataHandler {
    private static instance: DataHandler | null = null;
    private static readonly dataDirPath = path.resolve(__dirname, "..", "..", "data");
    private dataDirPath: string;

    private constructor() {
        this.dataDirPath = DataHandler.dataDirPath;
    }

    public static async connect(): Promise<DataHandler> {
        try {
            await fs.access(this.dataDirPath);
        } catch {
            await fs.mkdir(this.dataDirPath, { recursive: true });
        }

        if (!DataHandler.instance) {
            DataHandler.instance = new DataHandler();
        }

        return DataHandler.instance;
    }

    public async getData<T = any>(dirName: string | string[], id: number | undefined = undefined): Promise<ResultMsg<T>> {
        await this.selfCheck(dirName);

        const thisDirName = this.spliceDirName(dirName);

        try {
            await fs.access(thisDirName);
        } catch {
            return {
                code: 404,
                message: "目录不存在"
            } as ResultMsg;
        }

        if (id) {
            const dataFilePath = path.resolve(this.dataDirPath, thisDirName, `${id}.json`);
            try {
                await fs.access(dataFilePath);
            } catch {
                return {
                    code: 404,
                    message: "数据不存在"
                } as ResultMsg;
            }

            return {
                code: 200,
                message: "success",
                data: JSON.parse(await fs.readFile(dataFilePath, "utf-8"))
            };
        } else {
            const dataFiles = await fs.readdir(path.resolve(this.dataDirPath, thisDirName));

            const results = await Promise.allSettled(
                dataFiles.map(async (item) => {
                    if (!item.endsWith(".json") || item === ".requirement.json") {
                        return null;
                    }

                    const filePath = path.resolve(this.dataDirPath, thisDirName, item);
                    const data = await fs.readFile(filePath, "utf-8");
                    return JSON.parse(data);
                })
            );

            const successfulResults = results
                .filter((result): result is { status: "fulfilled"; value: any } => result.status === "fulfilled")
                .map(result => result.value)
                .filter(value => value !== null);

            return {
                code: 200,
                message: "success",
                data: successfulResults as T
            };
        }
    }

    public async upData(dirName: string | string[], id: number, data: OptionData): Promise<boolean> {
        await this.selfCheck(dirName);

        const thisDirName = this.spliceDirName(dirName);

        try {
            await fs.access(thisDirName);

            const thisFileData = await fs.readFile(path.resolve(thisDirName, `${id}.json`), "utf-8");
            const thisFileDataJson = JSON.parse(thisFileData);

            const newData = Object.assign(thisFileDataJson, data);

            try {
                await fs.writeFile(path.resolve(thisDirName, `${id}.json`), JSON.stringify(newData));
                return true;
            } catch {
                return false;
            }
        } catch {
            return false;
        }
    }

    public async addData(dirName: string | string[], data: OptionData): Promise<boolean> {
        await this.selfCheck(dirName);

        const thisDirName = this.spliceDirName(dirName);

        try {
            await fs.access(thisDirName);

            const dataFileRequirement = await this.getRequirement(thisDirName);
            const nowId = dataFileRequirement.lastId + 1;
            const nowCreateTimeStamp = Date.now();

            try {
                await fs.writeFile(path.resolve(thisDirName, `${nowId}.json`), JSON.stringify({
                    id: nowId,
                    ...data,
                    timestamp: nowCreateTimeStamp
                }));

                await this.saveRequirement(thisDirName, {
                    lastId: nowId,
                    lastCreateTimeStamp: nowCreateTimeStamp
                });

                return true;
            } catch {
                return false;
            }
        } catch {
            return false;
        }
    }

    private spliceDirName(dirName: string | string[]): string {
        let thisDirName: string | undefined;
        if (typeof dirName === "string") {
            thisDirName = path.resolve(this.dataDirPath, dirName) as string;
        } else if (typeof dirName === "object") {
            thisDirName = path.resolve(this.dataDirPath, ...dirName) as string;
        } else {
            throw new Error("dirName must be string or array");
        }

        return thisDirName;
    }

    private async selfCheck(dirName: string | string[]): Promise<void> {
        const thisDirName = this.spliceDirName(dirName);

        try {
            await fs.access(thisDirName);

            try {
                await fs.access(path.resolve(thisDirName, ".requirement.json"));
            } catch {
                const thisDirFiles = await fs.readdir(thisDirName);
                let lastCreateTimeStamp = Date.now();
                const lastId = thisDirFiles.length;

                if (thisDirFiles.length > 0) {
                    const lastFile = thisDirFiles[thisDirFiles.length - 1];
                    const lastFileCreateTimeStamp = await fs.stat(path.resolve(thisDirName, lastFile)).then(stat => stat.birthtime.getTime());
                    lastCreateTimeStamp = lastFileCreateTimeStamp;
                }

                const dataFileRequirement: DataFileRequirement = {
                    lastId,
                    lastCreateTimeStamp
                }

                await this.saveRequirement(thisDirName, dataFileRequirement);
            }
        } catch {
            throw new Error("dir is not exist");
        }
    }

    private async getRequirement(dirName: string): Promise<DataFileRequirement> {
        return JSON.parse(await fs.readFile(path.resolve(dirName, ".requirement.json"), "utf-8"));
    }

    private async saveRequirement(dirName: string, dataFileRequirement: DataFileRequirement): Promise<void> {
        await fs.writeFile(path.resolve(dirName, ".requirement.json"), JSON.stringify(dataFileRequirement));
    }
}