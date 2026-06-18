const axios = require("axios");


// Paste your token here
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzAzYTUxMGk3QHNydS5lZHUuaW4iLCJleHAiOjE3ODE3Njk1MzQsImlhdCI6MTc4MTc2ODYzNCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjAwOGM3YTkyLWQ0MGQtNDQwZC1iZTg1LTFmNzE2NDBjMjZlMyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFsbGkgaGFyaWthIiwic3ViIjoiMzA2MjcwN2MtZTRjYi00YmE1LTlhZTEtNmRhZmQwNWMyNThmIn0sImVtYWlsIjoiMjMwM2E1MTBpN0BzcnUuZWR1LmluIiwibmFtZSI6ImFsbGkgaGFyaWthIiwicm9sbE5vIjoiMjMwM2E1MTBpNyIsImFjY2Vzc0NvZGUiOiJiRHJlQXEiLCJjbGllbnRJRCI6IjMwNjI3MDdjLWU0Y2ItNGJhNS05YWUxLTZkYWZkMDVjMjU4ZiIsImNsaWVudFNlY3JldCI6IlRteUd1enBUbmtXZ2JYbk4ifQ.6S-nWGVwzjJktQ3YMB8ecCw9pPkQ7JIHlcRjnnjcQUM".trim();


async function Log(
    stack,
    level,
    packageName,
    message
) {

    const validStacks = [
        "backend",
        "frontend"
    ];

    const validLevels = [
        "debug",
        "info",
        "warn",
        "error",
        "fatal"
    ];


    if (!validStacks.includes(stack)) {
        throw new Error("Invalid stack");
    }


    if (!validLevels.includes(level)) {
        throw new Error("Invalid level");
    }


    try {

        const response = await axios.post(

            "http://4.224.186.213/evaluation-service/logs",

            {
                stack: stack,
                level: level,
                package: packageName,
                message: message
            },

            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                    "Content-Type": "application/json"
                }
            }

        );


        return response.data;


    } catch(error) {

    console.log("FULL ERROR");

    console.log(error.response?.data);

    console.log(error.message);


    throw error;


    }

}


module.exports = Log;