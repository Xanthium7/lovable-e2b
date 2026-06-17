import type Sandbox from "@e2b/code-interpreter";

export const readFile = async (sandbox: Sandbox, path: string) => {
  try {
    return await sandbox.files.read(path);
  } catch (err: any) {
    throw new Error(`Failed to read file at ${path}: ${err.message}`);
  }
};

export const writeFile = async (
  sandbox: Sandbox,
  path: string,
  fileContents: string,
) => {
  try {
    await sandbox.files.write(path, fileContents);
  } catch (err: any) {
    throw new Error(`Failed to write file at ${path}: ${err.message}`);
  }
};

export const updateFile = async (
  sandbox: Sandbox,
  path: string,
  startLine: number,
  endLine: number,
  replacementContent: string,
): Promise<void> => {
  try {
    const originalContent = await sandbox.files.read(path);
    const isCrlf = originalContent.includes("\r\n");
    const lineEnding = isCrlf ? "\r\n" : "\n";
    const lines = originalContent.split(lineEnding);
    const startIndex = startLine - 1;
    const deleteCount = endLine - startLine + 1;
    const replacementLines = replacementContent.split(/\r?\n/);
    lines.splice(startIndex, deleteCount, ...replacementLines);
    const updatedContent = lines.join(lineEnding);
    await sandbox.files.write(path, updatedContent);
  } catch (error: any) {
    throw new Error(
      `Failed to update lines ${startLine}-${endLine} in file ${path}: ${error.message}`,
    );
  }
};

export const listFiles = async (
  sandbox: Sandbox,
  path: string,
): Promise<Array<{ name: string; path: string; isDir: boolean }>> => {
  try {
    const files = await sandbox.files.list(path);
    return files.map((file) => ({
      name: file.name,
      // Replaces double slashes if any (e.g. //src -> /src)
      path: `${path}/${file.name}`.replace(/\/+/g, "/"),

      isDir: file.type === "dir",
    }));
  } catch (err: any) {
    throw new Error(`Failed to list files in ${path}: ${err.message}`);
  }
};


export const deletFile = async(sandbox: Sandbox, path: string) => {
    try{
        await sandbox.files.remove(path)
    }
    catch (err: any) {
    throw new Error(`Failed to delete file in ${path}: ${err.message}`);
  }
}