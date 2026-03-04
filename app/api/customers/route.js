const { Client } = require('@notionhq/client');

const notion = new Client({ auth: process.env.NOTION_API_KEY });
console.log("Notion client keys:", Object.keys(notion));
console.log("Type of notion.databases:", typeof notion.databases);
if (notion.databases) {
  console.log("Keys of notion.databases:", Object.keys(notion.databases));
  console.log("Type of notion.databases.query:", typeof notion.databases.query);
}

const databaseId = '314965fa946480a298b2ec9845ef7dd1'; // <-- your DB ID

export async function GET() {
  try {
    console.log("Fetching from Notion with DB ID:", databaseId);
    // Double-check inside the function
    console.log("Inside GET - type of notion.databases.query:", typeof notion.databases?.query);
    const response = await notion.databases.query({
      database_id: databaseId,
    });
    return new Response(JSON.stringify(response.results), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Notion API Error Details:", {
      message: error.message,
      code: error.code,
      status: error.status,
    });
    return new Response(JSON.stringify({ 
      error: 'Failed to fetch customers',
      details: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}