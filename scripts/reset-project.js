#!/usr/bin/env node // Indica que o arquivo deve rodar com Node.js

/**
 * This script is used to reset the project to a blank state.
 * It deletes or moves the /app, /components, /hooks, /scripts, and /constants directories to /app-example based on user input and creates a new /app directory with an index.tsx and _layout.tsx file.
 * You can remove the `reset-project` script from package.json and safely delete this file after running it.
 */

const fs = require("fs"); // Manipula arquivos e pastas
const path = require("path"); // Monta caminhos de arquivos
const readline = require("readline"); // Lê respostas digitadas no terminal

const root = process.cwd(); // Pega a pasta raiz do projeto
const oldDirs = ["app", "components", "hooks", "constants", "scripts"]; // Pastas antigas que serão movidas ou apagadas
const exampleDir = "app-example"; // Pasta usada para guardar backup
const newAppDir = "app"; // Nome da nova pasta principal
const exampleDirPath = path.join(root, exampleDir); // Caminho completo da pasta app-example

const indexContent = `import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
`; // Conteúdo que será criado no novo index.tsx

const layoutContent = `import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack />;
}
`; // Conteúdo que será criado no novo _layout.tsx

const rl = readline.createInterface({ // Cria interface para perguntar no terminal
  input: process.stdin,
  output: process.stdout,
});

const moveDirectories = async (userInput) => { // Move ou apaga pastas antigas
  try {
    if (userInput === "y") {
      // Create the app-example directory
      await fs.promises.mkdir(exampleDirPath, { recursive: true }); // Cria a pasta app-example
      console.log(`📁 /${exampleDir} directory created.`);
    }

    // Move old directories to new app-example directory or delete them
    for (const dir of oldDirs) { // Percorre cada pasta antiga
      const oldDirPath = path.join(root, dir); // Caminho da pasta antiga
      if (fs.existsSync(oldDirPath)) { // Verifica se a pasta existe
        if (userInput === "y") {
          const newDirPath = path.join(root, exampleDir, dir); // Novo caminho dentro de app-example
          await fs.promises.rename(oldDirPath, newDirPath); // Move a pasta
          console.log(`➡️ /${dir} moved to /${exampleDir}/${dir}.`);
        } else {
          await fs.promises.rm(oldDirPath, { recursive: true, force: true }); // Apaga a pasta
          console.log(`❌ /${dir} deleted.`);
        }
      } else {
        console.log(`➡️ /${dir} does not exist, skipping.`); // Ignora se não existir
      }
    }

    // Create new /app directory
    const newAppDirPath = path.join(root, newAppDir); // Caminho da nova pasta app
    await fs.promises.mkdir(newAppDirPath, { recursive: true }); // Cria a nova pasta app
    console.log("\n📁 New /app directory created.");

    // Create index.tsx
    const indexPath = path.join(newAppDirPath, "index.tsx"); // Caminho do arquivo index.tsx
    await fs.promises.writeFile(indexPath, indexContent); // Cria o arquivo index.tsx
    console.log("📄 app/index.tsx created.");

    // Create _layout.tsx
    const layoutPath = path.join(newAppDirPath, "_layout.tsx"); // Caminho do arquivo _layout.tsx
    await fs.promises.writeFile(layoutPath, layoutContent); // Cria o arquivo _layout.tsx
    console.log("📄 app/_layout.tsx created.");

    console.log("\n✅ Project reset complete. Next steps:");
    console.log(
      `1. Run \`npx expo start\` to start a development server.\n2. Edit app/index.tsx to edit the main screen.${
        userInput === "y"
          ? `\n3. Delete the /${exampleDir} directory when you're done referencing it.`
          : ""
      }`
    ); // Mostra os próximos passos no terminal
  } catch (error) {
    console.error(`❌ Error during script execution: ${error.message}`); // Mostra erro se algo falhar
  }
};

rl.question(
  "Do you want to move existing files to /app-example instead of deleting them? (Y/n): ", // Pergunta ao usuário
  (answer) => {
    const userInput = answer.trim().toLowerCase() || "y"; // Trata a resposta digitada
    if (userInput === "y" || userInput === "n") { // Aceita apenas y ou n
      moveDirectories(userInput).finally(() => rl.close()); // Executa e fecha o terminal
    } else {
      console.log("❌ Invalid input. Please enter 'Y' or 'N'."); // Resposta inválida
      rl.close();
    }
  }
);