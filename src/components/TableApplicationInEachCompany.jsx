import React from "react";
import Link from "next/link";

const TableApplicationInEachCompany = ({ application, searchTerm }) => {
  const formatDate = (dateTimeStr) => {
    const date = new Date(dateTimeStr);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const year = date.getUTCFullYear();
    return `${day}/${month}/${year}`;
  };
  console.log("filtereapplicationdApps", application);

  const normalizeStatus = (status) =>
    String(status || "")
      .trim()
      .replace(/[_\s-]+/g, " ")
      .toUpperCase();

  const getStatusBadgeClass = (status) => {
    const normalizedStatus = normalizeStatus(status);

    if (
      normalizedStatus.includes("PENDING") &&
      normalizedStatus.includes("OWNER")
    ) {
      return "bg-orange-100 text-orange-700";
    }
    if (normalizedStatus.includes("PENDING")) {
      return "bg-yellow-100 text-yellow-700";
    }
    if (
      normalizedStatus.includes("ACCEPT") ||
      normalizedStatus.includes("APPROVE")
    ) {
      return "bg-green-100 text-green-700";
    }
    if (
      normalizedStatus.includes("REJECT") ||
      normalizedStatus.includes("DECLINE")
    ) {
      return "bg-red-100 text-red-700";
    }
    return "bg-gray-100 text-gray-700";
  };

  const applications = Array.isArray(application)
    ? application
    : application?.payload || [];

  const filteredApps = applications.filter((app) =>
    `${app.firstName || ""} ${app.lastName || ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="overflow-x-auto rounded-[28px] border border-slate-200 bg-white shadow-sm">
      {filteredApps.length > 0 ? (
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-[0.16em] text-slate-500"
              >
                ID
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-[0.16em] text-slate-500"
              >
                Title
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-[0.16em] text-slate-500"
              >
                Company
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-[0.16em] text-slate-500"
              >
                Applicant
              </th>
              <th
                scope="col"
                className="px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-slate-500"
              >
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {filteredApps.map((app, index) => (
              <tr
                key={app.applyId}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-slate-700">
                  <Link
                    href={`/application/${app.applyId}`}
                    className="font-medium text-slate-900 hover:text-primary"
                  >
                    {index + 1}
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  <Link
                    href={`/application/${app.applyId}`}
                    className="hover:text-primary"
                  >
                    {app.title?.length > 20
                      ? `${app.title.slice(0, 20)}...`
                      : app.title}
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  <Link
                    href={`/application/${app.applyId}`}
                    className="hover:text-primary"
                  >
                    {app.companyName?.length > 20
                      ? `${app.companyName.slice(0, 20)}...`
                      : app.companyName}
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  <Link
                    href={`/application/${app.applyId}`}
                    className="hover:text-primary"
                  >
                    {app.firstName} {app.lastName}
                  </Link>
                </td>
                <td className="px-6 py-4 text-center text-sm text-slate-700">
                  <Link
                    href={`/application/${app.applyId}`}
                    className="hover:text-primary"
                  >
                    {formatDate(app.createdAt)}
                  </Link>
                </td>
                <td className="px-6 py-4 text-center text-sm text-slate-700">
                  <Link
                    href={`/application/${app.applyId}`}
                    className="hover:text-primary"
                  ></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="p-10 text-center text-sm text-slate-500">
          No applications found.
        </div>
      )}
    </div>
  );
};

export default TableApplicationInEachCompany;
