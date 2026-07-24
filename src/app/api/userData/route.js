import {getToken} from "@/app/api/auth/GetToken";
import {google} from "googleapis";

export default async (req, res) => {
    const token = await getToken();

    if (!token) {
        return res.status(401).json({ error: "Not authenticated" });
    }

    const oauth2Client = new google.auth.OAuth2();
    oauth2Client.setCredentials({
        access_token: token,
    });

    const service = google.people({ version: 'v1', auth: oauth2Client });

    try {
        const { data } = await service.people.get({
            resourceName: 'people/me',
            personFields: 'genders,birthdays'
        });
        res.status(200).json(data);
    } catch (error) {
        console.error('Error fetching user data:', error);
        res.status(500).json({ error: 'Failed to fetch user data' });
    }
};