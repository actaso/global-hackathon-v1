import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyCdRyeJ8ITcGdIRGtabfoROcjI2o9oiTSw");

async function listAvailableModels() {
  try {
    console.log("Fetching available models...\n");
    
    const models = await genAI.listModels();
    
    console.log("✅ AVAILABLE MODELS:\n");
    
    for await (const model of models) {
      console.log(`Model: ${model.name}`);
      console.log(`  Display Name: ${model.displayName}`);
      console.log(`  Supported Methods: ${model.supportedGenerationMethods.join(", ")}`);
      console.log(`  Input Token Limit: ${model.inputTokenLimit}`);
      console.log(`  Output Token Limit: ${model.outputTokenLimit}`);
      console.log("");
    }
  } catch (error) {
    console.error("❌ Error listing models:", error.message);
  }
}

async function testModel(modelName) {
  try {
    console.log(`\n🧪 Testing model: ${modelName}`);
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("Say hello");
    console.log(`✅ ${modelName} works!`);
    console.log(`Response: ${result.response.text()}\n`);
    return true;
  } catch (error) {
    console.log(`❌ ${modelName} failed: ${error.message}\n`);
    return false;
  }
}

async function findWorkingModels() {
  const modelsToTest = [
    "gemini-pro",
    "gemini-1.5-pro",
    "gemini-1.5-pro-latest",
    "gemini-1.5-flash",
    "gemini-1.5-flash-latest",
    "gemini-1.5-flash-8b",
    "gemini-1.5-flash-8b-latest",
    "gemini-2.0-flash-exp",
    "gemini-exp-1206",
  ];
  
  console.log("\n🔍 Testing common model names...\n");
  
  const workingModels = [];
  
  for (const modelName of modelsToTest) {
    const works = await testModel(modelName);
    if (works) {
      workingModels.push(modelName);
    }
    // Small delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log("\n" + "=".repeat(50));
  console.log("📋 SUMMARY - WORKING MODELS:");
  console.log("=".repeat(50));
  workingModels.forEach(model => console.log(`✅ ${model}`));
  console.log("=".repeat(50) + "\n");
}

// Run both tests
(async () => {
  await listAvailableModels();
  await findWorkingModels();
})();