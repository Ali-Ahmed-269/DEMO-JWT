module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/login/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
// Import the NextResponse utility from Next.js server module to handle HTTP responses.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
async function POST(request) {
    // Begin a try block to handle any runtime exceptions or parsing errors gracefully.
    try {
        // Parse the request body as JSON asynchronously and store the result in the 'body' constant.
        const body = await request.json();
        // Destructure the 'email' and 'password' fields from the parsed request body.
        const { email, password } = body;
        // Await a new Promise that resolves after a 3000ms delay to simulate network latency.
        await new Promise((resolve)=>setTimeout(resolve, 3000));
        // Evaluate whether the email matches 'admin@example.com' and the password matches 'password123'.
        if (email === "admin@example.com" && password === "password123") {
            // If the credentials match, return a JSON response with status 200 indicating success.
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(// The first argument is the payload containing success flag, mock token, and user details.
            {
                // A boolean flag indicating that the authentication was successful.
                success: true,
                // A mock JWT token returned to the client for subsequent authorized requests.
                token: "mock-jwt-token",
                // An object containing the authenticated user's id, name, and email.
                user: {
                    // The unique identifier for the user.
                    id: 1,
                    // The display name of the user.
                    name: "Admin",
                    // The email address of the authenticated user.
                    email: "admin@example.com"
                }
            }, // The second argument specifies the options, setting the HTTP status code to 200.
            {
                status: 200
            });
        } else {
            // If the credentials do not match, return a JSON response with status 401.
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(// The first argument is the payload containing success flag and failure message.
            {
                // A boolean flag indicating that the authentication failed.
                success: false,
                // The error message to be displayed to the user explaining the failure.
                message: "Invalid email or password"
            }, // The second argument specifies the options, setting the HTTP status code to 401.
            {
                status: 401
            });
        }
    } catch (error) {
        // If an error is caught (e.g. invalid JSON body), return a JSON response with status 500.
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(// The payload returned to the client upon catching an unexpected exception.
        {
            // A boolean flag indicating that the operation failed.
            success: false,
            // The generic error message sent to the client.
            message: "Invalid email or password"
        }, // The options setting the HTTP status code to 500 for an internal server error.
        {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__17725-5._.js.map