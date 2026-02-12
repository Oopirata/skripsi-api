import db from "../../../infrastructure/database/db";

export async function validateUser(email: string) {
    try {
        // Query the database to find the user with the given pengajuanId and set
        const user = await db.user.findFirst({
            where: {
                email: email,
            }
        })

        // If no user is found, throw an error
        if (!user) {
            throw new Error('User not found');
        }

        return user;
    } catch (err: any) {
        // Log the error for debugging purposes
        console.error('Error validating user:', err.message || err);

        // Rethrow the error to be handled by the calling function
        throw new Error('Failed to validate user');
    }
}