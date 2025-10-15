import { Request, Response } from 'express';

class SupportController {
    // Method to handle user support requests
    async contactSupport(req: Request, res: Response) {
        const { userId, message } = req.body;

        // Validate input
        if (!userId || !message) {
            return res.status(400).json({ error: 'User ID and message are required.' });
        }

        // Here you would typically save the support request to a database
        // For demonstration, we'll just log it
        console.log(`Support request from User ID: ${userId}, Message: ${message}`);

        // Respond to the user
        return res.status(200).json({ success: 'Your message has been sent to support.' });
    }

    // Method to retrieve support requests (admin only)
    async getSupportRequests(req: Request, res: Response) {
        // Here you would typically fetch support requests from a database
        // For demonstration, we'll return a mock response
        const mockRequests = [
            { userId: '1', message: 'I need help with my account.', status: 'open' },
            { userId: '2', message: 'How do I deposit funds?', status: 'closed' },
        ];

        return res.status(200).json(mockRequests);
    }
}

export default new SupportController();