// // eslint-disable-next-line @next/next/no-document-import-in-page
// import Document, { Html, Head, Main, NextScript } from 'next/document';
//
// class notification extends Document {
//     static async getInitialProps(ctx) {
//         const initialProps = await Document.getInitialProps(ctx);
//         return { ...initialProps };
//     }
//
//     render() {
//         return (
//             <Html>
//                 <Head>
//                     <script src="OneSignalSdk.js" async></script>
//                 </Head>
//                 <body>
//                 <Main />
//                 <NextScript />
//                 </body>
//             </Html>
//         );
//     }
// }

//export default notification;

const axios = require('axios');

async function sendNotification(taskAssignee, taskDetails) {
    const oneSignalAppId = '51334d91-58e9-4aaf-a49d-be5778a9e489';
    const oneSignalRestApiKey = 'ZWRkZDJkYjUtMjZmZC00MGQxLTlmZDktZTFlNTdmYjIwMDFk';

    const message = {
        contents: [
            {
                en: `Task "${taskDetails.title}" has been assigned to you.`,
            },
        ],
        include_player_ids: [taskAssignee.oneSignalPlayerId],
        data: {
            taskDetails: JSON.stringify(taskDetails),
        },
    };

    try {
        const response = await axios.post(`https://onesignal.com/api/v1/notifications`, message, {
            headers: {
                Authorization: `Basic ${oneSignalRestApiKey}`,
                'Content-Type': 'application/json',
            },
        });
        console.log(response.data);
    } catch (error) {
        console.error('Error sending OneSignal notification:', error);
    }
}
