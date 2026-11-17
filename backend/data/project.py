projects = [
    {
        "id": "shopdarret-voice-agent",
        "title": "Shopdarret Voice Agent",
        "description": (

            "A real-time voice customer support system for a store. An AI agent "
            "answers customer calls from a web widget and hands the call to a human agent when needed. "
            "Solves the problem of customers being stuck with a bot that cannot decide refunds or "
            "exceptions, and the problem of human agents joining a call with no context. Pipeline: the "
            "customer joins a LiveKit room, where the voice agent (speech-to-text, LLM and text-to-speech "
            "through LiveKit Inference) answers only from the store's knowledge files. When the customer "
            "needs a person, the agent sends a call summary to a FastAPI backend, which alerts every "
            "online agent dashboard over WebSockets. The first agent to accept wins through an atomic "
            "Redis script, receives a signed room pass and joins the same call, while the AI says one "
            "handover line and goes silent. The dashboard shows the handoff summary, a call transcript "
            "saved as one log per call in Redis, and an AI helper that searches the knowledge files with "
            "Groq (gpt-oss-20b). A human refresh or network issues they get a time limit to join the call back"
            "RAGAS is also implemented to check the AI answers"
        ),

        "tech": [
            "Python", "LiveKit Agents", "LiveKit Cloud", "FastAPI", "Redis (Upstash)",
            "WebSockets", "JWT", "Groq API", "AssemblyAI", "Fish Audio",
            "JavaScript", "Vercel", "Render"

        ],
        "github": "https://github.com/Aremuoluwatobi/voice-agent",
        "customer website": "https://shopdarret.vercel.app",
        "human agent website": "https://shopdarret.vercel.app/agent",
        "highlight": "Deployed Voice Customer Agent · AI to human handoff on LiveKit, FastAPI and Redis",
    },

    {
        "id": "fabrikam-taxi-recommender",
        "title": "Fabrikam Mobility Taxi Recommender",
        "description": (

            "A cloud-native taxi recommender built for the MMAUG AI & DevOps Bootcamp capstone. "
            "A rider signs in, enters a pickup and a destination, and gets quotes from three simulated "
            "providers (Bolt, Uber, eCabs) ranked by clear rules, with a plain-language explanation of why "
            "the top option was chosen. Pipeline: the rider signs in with Microsoft Entra ID (MSAL.js) on "
            "a static frontend, and the containerised FastAPI backend validates the token on the server "
            "(signature, issuer, audience and tenant) before doing anything. Each provider sits behind an "
            "adapter, and quotes are fetched in parallel with timeouts and circuit breakers so one slow or "
            "failing provider cannot break the request. Ranking is rule-based, and AI is used only to write the explanation: a Microsoft "
            "Foundry resource, project and agent write it using verified facts, a validator blocks any "
            "invented price or provider name, and a template takes over if the model fails. Foundry is "
            "reached keylessly through managed identity and Azure RBAC. Bookings are idempotent, so a "
            "repeated request cannot create a double booking. Trip history is stored in Azure Cosmos DB "
            "(NoSQL), partitioned per user with a 90-day automatic expiry, user IDs are HMAC-hashed, and "
            "each user can only see their own data. Delivery is fully automated with GitHub Actions: it "
            "builds and pushes the Docker image to GitHub Container Registry, signs in to Azure without "
            "passwords using OIDC and a managed identity, deploys by path, runs a container start-up test "
            "before deploying, and finishes with an automatic health check. The backend runs on Azure App "
            "Service and the frontend on Azure Static Web Apps."
        ),

        "tech": [
            "Python", "FastAPI", "Docker", "Azure App Service", "Azure Static Web Apps",
            "Azure Cosmos DB", "Microsoft Foundry", "Managed Identity", "Azure RBAC",
            "Microsoft Entra ID", "MSAL.js", "GitHub Actions", "GitHub Container Registry",
            "OIDC", "JavaScript"

        ],
        "github": "https://github.com/Fabrikam-comp/mmaug_Fabrikam_Mobility_Taxi_Recommender",
        "website": "https://yellow-hill-0648c4e03.6.azurestaticapps.net",
        "highlight": "Deployed cloud-native taxi recommender on Azure · Foundry-written explanations, Entra ID security, OIDC CI/CD",
    },
]
