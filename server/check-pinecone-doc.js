const { Pinecone } = require("@pinecone-database/pinecone");
require("dotenv").config();

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pc.index(process.env.PINECONE_INDEX);

async function checkDocument() {
    // Check a specific document
    const docId = "DOC_20260208_X6NQBQS4";
    console.log(`Checking document: ${docId}`);

    const result = await index.fetch([`document_${docId}`]);
    console.log("Pinecone fetch result:", JSON.stringify(result, null, 2));

    // Also list documents by check
    const checkId = "CHK_EDU_20260208_VH2";
    console.log(`\nSearching for documents with check_id: ${checkId}`);

    const searchResult = await index.query({
        vector: new Array(1024).fill(0.1), // dummy vector
        topK: 10,
        filter: { type: "document", check_id: checkId },
        includeMetadata: true
    });

    console.log("Search result:", JSON.stringify(searchResult.matches.map(m => ({
        id: m.id,
        file_name: m.metadata?.file_name,
        file_path: m.metadata?.file_path,
        client_id: m.metadata?.client_id,
        case_id: m.metadata?.case_id,
        check_id: m.metadata?.check_id
    })), null, 2));
}

checkDocument().catch(console.error);
