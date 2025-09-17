import CarouselOrientation from "./_components/bulletin";


export default async function Page() {

  const bulletin = await fetch("http://localhost:3000/api/bulletin");
  const data = await bulletin.json();
  const propsData = data as {
        Title: string;
        Status: string;
        Body: string;
        DatePosted: string;
        Id: number;
    }[]
  return (
    <CarouselOrientation bulletinData={propsData}/>
  )
}

// export default function Home() {
//   const data = [
//     {
//       "Title": "System Update",
//       "Status": "Published",
//       "Body": "We have rolled out a new update to improve performance and security.",
//       "DatePosted": "2025-07-30T09:00:00Z"
//     },
//     {
//       "Title": "Maintenance Notice",
//       "Status": "Scheduled",
//       "Body": "Scheduled maintenance will occur on August 2 from 1:00 AM to 3:00 AM.",
//       "DatePosted": "2025-07-28T14:30:00Z"
//     },
//     {
//       "Title": "Bug Fixes Deployed",
//       "Status": "Published",
//       "Body": "Resolved several issues reported by users in the previous version.",
//       "DatePosted": "2025-07-25T16:45:00Z"
//     },
//     {
//       "Title": "New Feature: Dark Mode",
//       "Status": "Published",
//       "Body": "You can now enable dark mode from the settings page.",
//       "DatePosted": "2025-07-22T10:15:00Z"
//     },
//     {
//       "Title": "Feedback Requested",
//       "Status": "Draft",
//       "Body": "We are gathering user feedback on the latest UI changes.",
//       "DatePosted": "2025-07-20T08:00:00Z"
//     },
//     {
//       "Title": "Policy Update",
//       "Status": "Published",
//       "Body": "Please review the updated privacy policy effective August 1.",
//       "DatePosted": "2025-07-18T12:30:00Z"
//     },
//     {
//       "Title": "Account Security Tips",
//       "Status": "Published",
//       "Body": "Follow these tips to keep your account safe.",
//       "DatePosted": "2025-07-15T09:00:00Z"
//     },
//     {
//       "Title": "User Survey Results",
//       "Status": "Published",
//       "Body": "Thanks for participating! Here's a summary of your feedback.",
//       "DatePosted": "2025-07-10T15:20:00Z"
//     },
//     {
//       "Title": "Downtime Incident Report",
//       "Status": "Published",
//       "Body": "An outage occurred on July 5 due to unexpected load.",
//       "DatePosted": "2025-07-06T13:45:00Z"
//     },
//     {
//       "Title": "Welcome New Users",
//       "Status": "Published",
//       "Body": "We are excited to welcome over 5,000 new users this month!",
//       "DatePosted": "2025-07-01T11:00:00Z"
//     }
//   ]

//   const duplicatedData = [...data, ...data];

//   return (
//     <div className="vertical-marquee-container">
//       <div className="vertical-marquee-track">
//         {duplicatedData.map((item, index) => (
//           <div
//             key={`${item.Title}-${index}`}
//             className="flex flex-col w-full min-h-96 p-4 m-3 border-1 border-t-4 border-gray-500/40 border-t-[#dc3938] rounded-xl backdrop-blur-2xl shadow-2xl"
//           >
//             <div className="font-bold text-3xl text-white">{item.Title}</div>
//             <div className="line-clamp-8 text-gray-200 text-xl">
//               {item.Body}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
