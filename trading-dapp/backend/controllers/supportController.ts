export class SupportController {
    contactAdmin(req, res) {
        const { userId, message } = req.body;

        // Here you would typically handle the logic to send the message to the admin
        // For example, saving it to a database or sending an email

        // Simulating a successful response
        res.status(200).json({
            success: true,
            message: 'Your message has been sent to the admin successfully.',
        });
    }
}