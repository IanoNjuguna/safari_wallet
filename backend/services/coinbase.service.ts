import { Coinbase } from "@coinbase/coinbase-sdk";

let coinbaseInstance: Coinbase | null = null;

export const setupFaucet = async () => {
    try {
        // Initialize Coinbase SDK
        coinbaseInstance = new Coinbase({
            apiKeyName: process.env.CDP_API_KEY_NAME || "",
            privateKey: process.env.CDP_PRIVATE_KEY || "",
        });

        console.log("✅ Coinbase SDK initialized");
    } catch (error) {
        console.error("❌ Coinbase SDK initialization error:", error);
        throw error;
    }
};

export const getCoinbaseInstance = () => {
    if (!coinbaseInstance) {
        throw new Error("Coinbase SDK not initialized");
    }
    return coinbaseInstance;
};
