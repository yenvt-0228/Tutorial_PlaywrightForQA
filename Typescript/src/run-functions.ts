// run-functions.ts - File riêng để chạy demo functions

import { runFunctionsDemo } from './demo-functions';

async function main() {
    console.log("🎉 Chạy Demo Functions TypeScript!");
    await runFunctionsDemo();
    console.log("\n✅ Demo Functions hoàn thành!");
}

main().catch(console.error);
