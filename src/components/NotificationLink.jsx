// // app/components/NotificationLink.jsx (Server Component)
// 'use server';

// import Link from "next/link";
// import { markNotificationAsReadAction } from "@/action/notificationAction";

// export default async function NotificationLink({
//   notificationId,
//   href,
//   children,
//   className
// }) {
//   await markNotificationAsReadAction(notificationId); 

//   return (
//     <Link href={href} className={className}>
//       {children}
//     </Link>
//   );
// }
