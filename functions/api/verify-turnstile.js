
export async function onRequestPost({ request, env }) {
    try {
        const { token } = await request.json();

        if (!token) {
            return Response.json(
                { success: false, message: "Missing token" },
                { status: 400 }
            );
        }

        const formData = new FormData();
        formData.append("secret", env.TURNSTILE_SECRET_KEY);
        formData.append("response", token);

        const verification = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await verification.json();

        return Response.json({
            success: result.success
        });

    } catch (error) {
        return Response.json(
            { success: false, message: "Verification failed" },
            { status: 500 }
        );
    }
}
