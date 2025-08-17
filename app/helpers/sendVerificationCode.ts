import { resend } from "../lib/resend";
import VerificationEmail from "@/email_templates/Verification";
import { ApiResponse } from "../types/ApiResponse";

export async function sendVerificationEmail(
    verifyCode: string,
    email: string,
    username: string
): Promise<ApiResponse> {
    try {
        await resend.emails.send({
            from: 'kzzia <onboarding@resend.dev>',
            to: email,
            subject: 'Mystery Messsage | Verification Code',
            react: VerificationEmail({ username, otp: verifyCode }),
        });
        return { success: false, message: 'verification email sent successfully' }

    } catch (error) {
        console.log('Error Sending Verification Email')
        return { success: false, message: 'verify email not send' }
    }
}